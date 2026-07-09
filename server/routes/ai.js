const express = require('express');

const router = express.Router();

router.post('/generate', async (req, res) => {
  try {
    const { prompt, systemPrompt, temperature = 0.85, maxOutputTokens = 300 } = req.body || {};

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ message: 'Prompt is required.' });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ message: 'Gemini API key is not configured on the server.' });
    }

    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${systemPrompt ? `${systemPrompt}\n\n` : ''}User request:\n${prompt}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature,
          topP: 0.9,
          maxOutputTokens,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMessage = data?.error?.message || 'Gemini request failed.';
      return res.status(response.status).json({ message: errorMessage });
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';

    if (!text) {
      return res.status(502).json({ message: 'Gemini returned an empty response.' });
    }

    return res.json({ text });
  } catch (error) {
    console.error('Gemini route error:', error);
    return res.status(500).json({ message: 'Gemini generation failed.' });
  }
});

module.exports = router;
