export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { generateAI } = await import('../server/ai-provider.js');
    const text = await generateAI(req.body || {});
    res.status(200).json({ text });
  } catch (error) {
    res.status(400).json({ error: error.message || 'Gagal menghasilkan konten' });
  }
}
