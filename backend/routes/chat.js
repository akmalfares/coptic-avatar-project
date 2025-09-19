const express = require('express');
const router = express.Router();
const { OpenAI } = require('openai');

if (!process.env.OPENAI_API_KEY) {
  console.warn('OPENAI_API_KEY not set — chat endpoint will fail until set');
}
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// POST /api/chat
// body: { sceneId: string, avatarUrl: string, history: [{role,content}], userMessage: string }
router.post('/', async (req,res) => {
  try {
    const { sceneId, avatarUrl, history = [], userMessage = '' } = req.body;

    const systemPrompt = `You are a historical participant in the scene "${sceneId}". Respond in Arabic (MSA) politely and concisely. The user's avatar is at: ${avatarUrl}`;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...history,
      { role: 'user', content: userMessage || `Start a short remark for the scene ${sceneId}` }
    ];

    const resp = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 250,
      temperature: 0.8
    });

    const assistantText = resp.choices?.[0]?.message?.content || '';
    return res.json({ text: assistantText });

  } catch (err) {
    console.error('Chat error', err);
    return res.status(500).json({ error: err.message || 'server error' });
  }
});

module.exports = router;
