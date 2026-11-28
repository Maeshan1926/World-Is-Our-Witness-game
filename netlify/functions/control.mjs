// Optional AI game master for open-ended interrogation questions.
// The API key stays server-side in the Netlify env var ANTHROPIC_API_KEY.
// The client never sees it. If the key is missing, the function returns 501
// and the game falls back to its built-in scripted replies.
import Anthropic from '@anthropic-ai/sdk';

const MAX_Q = 300;

export default async (req) => {
  if (req.method === 'GET') {
    return Response.json({ enabled: !!process.env.ANTHROPIC_API_KEY });
  }
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  if (!process.env.ANTHROPIC_API_KEY) return Response.json({ error: 'AI game master not configured' }, { status: 501 });

  let body;
  try { body = await req.json(); } catch { return Response.json({ error: 'bad json' }, { status: 400 }); }
  const { character, role, facts = [], question = '' } = body || {};
  if (!character || !question) return Response.json({ error: 'missing fields' }, { status: 400 });

  const system = [
    `You are ${String(character).slice(0, 80)}, ${String(role || '').slice(0, 120)}, a witness in a family-friendly detective audio game played by a parent and a 13-year-old in a car.`,
    'Answer the detectives in character, in one or two short spoken sentences. No stage directions, no lists, no emoji.',
    'You may only state facts from the list below. Never invent new clues, names, places, or solutions. If the question is not covered, deflect in character and nudge them back toward the case.',
    'Facts you know:',
    ...facts.slice(0, 20).map(f => `- ${String(f).slice(0, 400)}`),
  ].join('\n');

  const client = new Anthropic();
  try {
    const response = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 1000,
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system,
      messages: [{ role: 'user', content: String(question).slice(0, MAX_Q) }],
    });
    if (response.stop_reason === 'refusal') return Response.json({ reply: null });
    const reply = response.content.filter(b => b.type === 'text').map(b => b.text).join(' ').trim();
    return Response.json({ reply: reply || null });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) return Response.json({ error: 'rate limited' }, { status: 429 });
    if (err instanceof Anthropic.APIError) return Response.json({ error: 'upstream error' }, { status: 502 });
    return Response.json({ error: 'failed' }, { status: 500 });
  }
};

export const config = { path: '/api/control' };
