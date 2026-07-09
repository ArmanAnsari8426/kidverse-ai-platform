const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private getToken(): string | null {
    return window.localStorage.getItem('kidverse-ai:auth-token');
  }

  private setToken(token: string) {
    window.localStorage.setItem('kidverse-ai:auth-token', token);
  }

  private clearToken() {
    window.localStorage.removeItem('kidverse-ai:auth-token');
    window.localStorage.removeItem('kidverse-ai:auth-user');
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      this.clearToken();
      window.location.reload();
      throw new Error('Session expired. Please login again.');
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `API Error: ${response.status}`);
    }

    return data as T;
  }

  setAuthToken(token: string) {
    this.setToken(token);
  }

  clearAuth() {
    this.clearToken();
  }

  get<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  post<T>(endpoint: string, body?: unknown) {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  put<T>(endpoint: string, body?: unknown) {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  delete<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  async generateAI(prompt: string, systemPrompt?: string) {
    const response = await this.post<{ text: string }>('/ai/generate', {
      prompt,
      systemPrompt,
    });

    return response.text;
  }
}

export const api = new ApiClient(API_BASE_URL);
