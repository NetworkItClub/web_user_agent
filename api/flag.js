// api/flag.js
export default function handler(req, res) {
  const FLAG = process.env.FLAG || 'L4F{user-agent_mastery_L4F}';

  const uaHeader = (req.headers['user-agent'] || '');
  const uaQuery = (req.query && req.query.ua) ? String(req.query.ua) : '';
  const uaX = (req.headers['x-client-ua'] || '');

  const uaCombined = [uaHeader, uaQuery, uaX].filter(Boolean).join(' ');

  if (uaCombined.includes('L4F')) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(`<!doctype html>
      <html><head><meta charset="utf-8"><title>Flag</title></head>
      <body style="font-family:system-ui,Arial; padding:24px;">
        <h1>Congrats!</h1>
        <p>Flag: <code>${FLAG}</code></p>
      </body></html>`);
  } else {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(`<!doctype html>
      <html><head><meta charset="utf-8"><title>No Flag</title></head>
      <body style="font-family:system-ui,Arial; padding:24px;">
        <h1>Tidak ada flag di sini</h1>
      </body></html>`);
  }
}
