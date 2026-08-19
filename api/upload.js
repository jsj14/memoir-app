const { put } = require('@vercel/blob');

// Vercel needs the raw body for binary uploads, so the default JSON/body parser is disabled.
module.exports.config = { api: { bodyParser: false } };

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  try {
    const { chapterId, qIndex } = req.query;
    if (chapterId === undefined || qIndex === undefined) {
      res.status(400).json({ error: 'chapterId and qIndex query params are required' });
      return;
    }
    const buffer = await readRawBody(req);
    const filename = `answers/chapter-${chapterId}/question-${qIndex}-${Date.now()}.webm`;

    const blob = await put(filename, buffer, {
      access: 'public',
      contentType: 'audio/webm',
    });

    res.status(200).json({ url: blob.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Upload failed', detail: String(err && err.message || err) });
  }
};
