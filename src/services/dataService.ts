import { api } from './api';
import type { Story, BlogPost } from '../data/mockContent';

interface StoriesResponse {
  stories: Story[];
}

interface StoryResponse {
  story: Story;
}

interface BlogsResponse {
  blogs: BlogPost[];
}

interface BlogResponse {
  blog: BlogPost;
}

interface MetricsResponse {
  metrics: {
    storiesCreated: number;
    gamesPlayed: number;
    codingRuns: number;
    artworksSaved: number;
    blogsPublished: number;
    totalProfiles: number;
    rewardsUnlocked: number;
    totalXPEarned: number;
    screenTimeMinutes: number;
    lastUpdated: string;
  };
}

interface ActivityEvent {
  id: string;
  type: string;
  title: string;
  description: string;
  area: string;
  xp: number;
  profileId: string;
  timeLabel: string;
  timestamp: number;
}

interface ActivitiesResponse {
  activities: ActivityEvent[];
}

interface NotificationItem {
  _id: string;
  title: string;
  body: string;
  target: string;
  createdAt: string;
}

interface NotificationsResponse {
  notifications: NotificationItem[];
}

interface UsersResponse {
  users: Array<{
    _id: string;
    name: string;
    email: string;
    role: string;
    avatar: string;
    country: string;
    childProfiles: Array<{ name: string; xp: number; age: number }>;
    createdAt: string;
  }>;
  totalUsers: number;
}

export const dataService = {
  async getStories(search?: string, theme?: string) {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (theme) params.set('theme', theme);
    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await api.get<StoriesResponse>(`/stories${query}`);
    return res.stories;
  },

  async getStory(id: string) {
    const res = await api.get<StoryResponse>(`/stories/${id}`);
    return res.story;
  },

  async createStory(data: {
    title: string;
    theme: string;
    character: string;
    adventureType: string;
    content: string[];
    hindiContent?: string[];
    image?: string;
  }) {
    const res = await api.post<StoryResponse>('/stories', data);
    return res.story;
  },

  async deleteStory(id: string) {
    return api.delete<{ message: string }>(`/stories/${id}`);
  },

  async getBlogs(category?: string, search?: string) {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.set('category', category);
    if (search) params.set('search', search);
    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await api.get<BlogsResponse>(`/blogs${query}`);
    return res.blogs;
  },

  async getBlog(slug: string) {
    const res = await api.get<BlogResponse>(`/blogs/${slug}`);
    return res.blog;
  },

  async createBlog(data: {
    title: string;
    category: string;
    author: string;
    excerpt: string;
    content: string;
    image?: string;
    keywords: string[];
    readTime?: string;
  }) {
    const res = await api.post<BlogResponse>('/blogs', data);
    return res.blog;
  },

  async deleteBlog(id: string) {
    return api.delete<{ message: string }>(`/blogs/${id}`);
  },

  async getMetrics() {
    const res = await api.get<MetricsResponse>('/dashboard/metrics');
    return res.metrics;
  },

  async getActivities(limit = 20) {
    const res = await api.get<ActivitiesResponse>(`/dashboard/activity?limit=${limit}`);
    return res.activities;
  },

  async recordActivity(data: {
    type: string;
    title: string;
    description?: string;
    area: string;
    xp?: number;
  }) {
    return api.post('/dashboard/activity', data);
  },

  async getNotifications() {
    const res = await api.get<NotificationsResponse>('/dashboard/notifications');
    return res.notifications;
  },

  async createNotification(title: string, body: string, target: string) {
    return api.post('/dashboard/notifications', { title, body, target });
  },

  async getAdminUsers() {
    const res = await api.get<UsersResponse>('/dashboard/admin/users');
    return res;
  },
};
