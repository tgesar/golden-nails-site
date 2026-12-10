// pages/api/chat.js
// The site's chat assistant. By default it answers from built-in rules over the
// site's own hours, prices and FAQ, which costs nothing and needs no account.
//
// Optional: to add an AI model later, set all three of these in Vercel. Any
// provider with an OpenAI-style chat endpoint works. If one is missing, or the
// AI is slow, failing or out of quota, the built-in answers are used instead.
//   CHAT_API_URL   full chat-completions address of the provider
//   CHAT_API_KEY   the key from that provider
//   CHAT_MODEL     the model name
// The visitor never sees an error.
import { systemPrompt, localAnswer } from '@/utils/chatKnowledge';

const API_URL = process.env.CHAT_API_URL;
const MODEL = process.env.CHAT_MODEL;

// Limits that keep usage tiny, so a free allowance is hard to exhaust.
const MAX_CHARS = 400;      // per message
const MAX_TURNS = 8;        // most recent messages sent to the AI
const MAX_PER_MINUTE = 8;   // per visitor
const TIMEOUT_MS = 8000;

const recent = new Map(); // visitor -> timestamps (best effort; resets when the server sleeps)
function tooMany(ip) {
  const now = Date.now();
  const list = (recent.get(ip) || []).filter((t) => now - t < 60000);
  list.push(now);
  recent.set(ip, list);
  if (recent.size > 500) recent.clear();
  return list.length > MAX_PER_MINUTE;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { messages } = req.body || {};
  if (!Array.isArray(messages)) return res.status(400).json({ error: 'Invalid payload' });

  // Keep only real user/assistant text, trimmed to size.
  const clean = messages
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .slice(-MAX_TURNS);
  const question = [...clean].reverse().find((m) => m.role === 'user')?.content;
  if (!question) return res.status(400).json({ error: 'Invalid payload' });

  const fallback = () => res.status(200).json({ reply: localAnswer(question), source: 'built-in' });

  const key = process.env.CHAT_API_KEY;
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (!key || !API_URL || !MODEL || tooMany(ip)) return fallback();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'system', content: systemPrompt() }, ...clean],
        temperature: 0.1,
        max_tokens: 250,
      }),
    });
    if (!response.ok) {
      // 429 = free quota used up for now. Any failure falls back quietly.
      console.error('Chat AI unavailable:', response.status);
      return fallback();
    }
    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) return fallback();
    return res.status(200).json({ reply: reply.slice(0, 1200), source: 'ai' });
  } catch (e) {
    console.error('Chat AI error:', e?.name || e);
    return fallback();
  } finally {
    clearTimeout(timer);
  }
}
