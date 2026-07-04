const express = require('express');
const router = express.Router();

// ── Health ──
router.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), mode: 'reference' });
});

// ── Ping ──
router.get('/ping', (req, res) => {
  const ms = (Date.now() - req._startTime || 0);
  res.json({ pong: true, message: `Pong! ${ms}ms to respond!`, ms });
});

// ── Teapot (RFC 2324) ──
router.post('/teapot/tea', (req, res) => {
  res.status(201).json({ tea: '☕', temp: 'hot', message: 'I am a teapot, short and stout.' });
});
router.all('/teapot/*', (req, res) => {
  res.status(418).json({ error: "I'm a teapot" });
});

// ── Auth (stubs — implement your own) ──
router.post('/accounts/register', (req, res) => {
  res.status(501).json({ error: 'Not implemented — bring your own auth' });
});
router.post('/accounts/login', (req, res) => {
  res.status(501).json({ error: 'Not implemented — bring your own auth' });
});
router.post('/accounts/logout', (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
});
router.get('/session', (req, res) => {
  res.json({});
});

// ── Projects (stubs) ──
router.get('/projects', (req, res) => {
  res.json([]);
});
router.get('/projects/:id', (req, res) => {
  res.status(404).json({ error: 'Not found — implement your own project storage' });
});
router.post('/projects', (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
});
router.put('/projects/:id', (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
});
router.delete('/projects/:id', (req, res) => {
  res.status(501).json({ error: 'Not implemented' });
});

// ── Studios (stubs) ──
router.get('/studios', (req, res) => res.json([]));
router.get('/studios/:id', (req, res) => res.status(404).json({ error: 'Not found' }));

// ── Forum (stubs) ──
router.get('/forum', (req, res) => {
  res.json({ categories: [] });
});
router.get('/forum/topics/:id', (req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// ── Admin (stubs — always forbidden in reference) ──
router.get('/admin/users', (req, res) => {
  res.status(403).json({ error: 'Forbidden — admin endpoints are not exposed in this reference' });
});
router.post('/admin/rank', (req, res) => {
  res.status(403).json({ error: 'Forbidden' });
});

// ── Custom (stubs) ──
router.get('/bl0ck3rs/:username', (req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// ── Errors / Bugs (stubs) ──
router.post('/errors', (req, res) => res.json({ ok: true }));
router.post('/bugs', (req, res) => res.status(501).json({ error: 'Not implemented' }));

module.exports = router;
