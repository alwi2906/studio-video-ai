export const providerDefaults = {
  openai: { name: 'OpenAI', model: 'gpt-4o-mini', key: 'OPENAI_API_KEY', base: 'https://api.openai.com/v1' },
  gemini: { name: 'Google Gemini', model: 'gemini-2.0-flash', key: 'GEMINI_API_KEY', base: 'https://generativelanguage.googleapis.com/v1beta' },
  anthropic: { name: 'Anthropic Claude', model: 'claude-3-5-haiku-latest', key: 'ANTHROPIC_API_KEY', base: 'https://api.anthropic.com/v1' },
  openrouter: { name: 'OpenRouter', model: 'openai/gpt-4o-mini', key: 'OPENROUTER_API_KEY', base: 'https://openrouter.ai/api/v1' },
  groq: { name: 'Groq', model: 'llama-3.3-70b-versatile', key: 'GROQ_API_KEY', base: 'https://api.groq.com/openai/v1' },
  deepseek: { name: 'DeepSeek', model: 'deepseek-chat', key: 'DEEPSEEK_API_KEY', base: 'https://api.deepseek.com/v1' },
  mistral: { name: 'Mistral', model: 'mistral-small-latest', key: 'MISTRAL_API_KEY', base: 'https://api.mistral.ai/v1' },
  custom: { name: 'Custom OpenAI-compatible', model: '', key: 'CUSTOM_AI_API_KEY', baseEnv: 'CUSTOM_AI_BASE_URL' }
};

async function readJson(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error?.message || data.message || `AI API error (${response.status})`);
  return data;
}

export async function generateAI({ provider = 'openai', model, prompt, temperature = 0.7 }) {
  const preset = providerDefaults[provider];
  if (!preset) throw new Error('Provider tidak didukung');
  if (typeof prompt !== 'string' || !prompt.trim()) throw new Error('Prompt tidak boleh kosong');

  const selectedModel = model?.trim() || preset.model;
  const base = provider === 'custom' ? process.env[preset.baseEnv] : preset.base;
  const key = process.env[preset.key];
  if (!key) throw new Error(`Environment variable ${preset.key} belum disetel untuk ${preset.name}`);
  if (!base) throw new Error('Base URL AI belum disetel');

  if (provider === 'gemini') {
    const url = `${base.replace(/\/$/, '')}/models/${encodeURIComponent(selectedModel)}:generateContent?key=${encodeURIComponent(key)}`;
    const data = await readJson(await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }]}], generationConfig: { temperature } }) }));
    return data.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('\n') || '';
  }

  if (provider === 'anthropic') {
    const data = await readJson(await fetch(`${base.replace(/\/$/, '')}/messages`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' }, body: JSON.stringify({ model: selectedModel, max_tokens: 2000, messages: [{ role: 'user', content: prompt }] }) }));
    return data.content?.map(part => part.text || '').join('\n') || '';
  }

  const data = await readJson(await fetch(`${base.replace(/\/$/, '')}/chat/completions`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, 'HTTP-Referer': process.env.APP_URL || '', 'X-Title': 'Studio AI Content Lab' }, body: JSON.stringify({ model: selectedModel, temperature, messages: [{ role: 'system', content: 'Kamu adalah produser konten video berbahasa Indonesia. Gunakan fakta yang dapat diverifikasi dan tandai klaim yang memerlukan verifikasi.' }, { role: 'user', content: prompt }] }) }));
  return data.choices?.[0]?.message?.content || '';
}

export async function generateHandler(req, res) {
  try {
    const text = await generateAI(req.body || {});
    res.json({ text });
  } catch (error) {
    res.status(400).json({ error: error.message || 'Gagal menghasilkan konten' });
  }
}
