// Local test server: the game plus the account API, with a pretend database in memory (wiped when it stops).
//   node scripts/dev-server.mjs [port]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const PORT = +(process.argv[2] || 8766), ROOT = fileURLToPath(new URL('..', import.meta.url)), db = new Map();
process.env.KV_REST_API_URL = 'http://127.0.0.1:' + PORT + '/__redis'; process.env.KV_REST_API_TOKEN = 'local-test-only';
const { default:account } = await import('../api/account.mjs');
const live = k => { const e = db.get(k); if (e && e.until < Date.now()) { db.delete(k); return; } return e; };
const cmds = {
  GET:k => live(k)?.v ?? null, DEL:k => +db.delete(k),
  SET:(k, v, mode) => (mode === 'NX' && live(k)) || (mode === 'XX' && !live(k)) ? null : (db.set(k, { v, until:Infinity }), 'OK'),
  INCR:k => { const e = live(k) || { v:'0', until:Infinity }; e.v = String(+e.v + 1); db.set(k, e); return +e.v; },
  EXPIRE:(k, s) => { const e = live(k); if (e) e.until = Date.now() + s * 1000; return +!!e; } };
const TYPES = { '.html':'text/html; charset=utf-8', '.png':'image/png', '.md':'text/plain; charset=utf-8' };
createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let text = ''; for await (const c of req) text += c;
  if (path === '/__redis') { const [c, ...a] = JSON.parse(text); return res.end(JSON.stringify({ result:cmds[c](...a) })); }
  if (path === '/api/account') { Object.defineProperty(req, 'body', { get(){ return text ? JSON.parse(text) : undefined; } }); return account(req, res); }
  const file = normalize(join(ROOT, path === '/' ? 'index.html' : path));
  if (!file.startsWith(normalize(ROOT)) || file.slice(ROOT.length).split(sep).some(p => p.startsWith('.'))) { res.statusCode = 404; return res.end(); }
  try { const data = await readFile(file); res.setHeader('Content-Type', TYPES[extname(file)] || 'application/octet-stream'); res.end(data); } catch { res.statusCode = 404; res.end(); }
}).listen(PORT, () => console.log('http://localhost:' + PORT));
