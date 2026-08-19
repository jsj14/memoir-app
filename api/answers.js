const { sql } = require('@vercel/postgres');

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const { rows } = await sql`SELECT chapter_id, q_index, question_text, answer_text, audio_url, updated_at FROM answers`;
      res.status(200).json({ answers: rows });
      return;
    }

    if (req.method === 'POST') {
      const body = req.body && typeof req.body === 'object' ? req.body : JSON.parse(req.body || '{}');
      const { chapterId, qIndex, questionText, answerText, audioUrl } = body;

      if (chapterId === undefined || qIndex === undefined) {
        res.status(400).json({ error: 'chapterId and qIndex are required' });
        return;
      }

      await sql`
        INSERT INTO answers (chapter_id, q_index, question_text, answer_text, audio_url, updated_at)
        VALUES (${chapterId}, ${qIndex}, ${questionText || null}, ${answerText || null}, ${audioUrl || null}, now())
        ON CONFLICT (chapter_id, q_index)
        DO UPDATE SET
          question_text = EXCLUDED.question_text,
          answer_text = EXCLUDED.answer_text,
          audio_url = COALESCE(EXCLUDED.audio_url, answers.audio_url),
          updated_at = now()
      `;
      res.status(200).json({ ok: true });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error', detail: String(err && err.message || err) });
  }
};
