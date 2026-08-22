require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3000;
const anthropic = new Anthropic();
const SYSTEM_PROMPT = fs.readFileSync(path.join(__dirname, '../prompts/system-prompt.md'), 'utf-8');

app.use(express.static(path.join(__dirname, '../frontend')));
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  const { message, conversationHistory } = req.body || {};

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'message is required' });
  }

  const history = Array.isArray(conversationHistory) ? conversationHistory : [];

  try {
    const response = await anthropic.messages.create({
      model: 'claude-opus-5',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [...history, { role: 'user', content: message }],
    });

    const textBlock = response.content.find((block) => block.type === 'text');

    res.json({
      reply: textBlock ? textBlock.text : '',
      conversationHistory: [...history, { role: 'user', content: message }, { role: 'assistant', content: response.content }],
    });
  } catch (error) {
    console.error('Anthropic API error:', error);
    res.json({
      reply: "Sorry, I'm having trouble connecting right now. Please try again in a moment.",
      conversationHistory: history,
    });
  }
});

app.listen(PORT, () => {
  console.log(`CafeBot server running on http://localhost:${PORT}`);
});
