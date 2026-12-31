// Player accounts: a player name + a secret code. No email, no password, nothing personal.
// Runs as a Vercel function and keeps the saves in an Upstash Redis database (see README, "Player accounts").
//   GET                                     → { ok } when a database is connected
//   POST { action:'create', name, save }    → { name, code, save }
//   POST { action:'sync', name, code, save }→ { name, save }      (logging in is just the first sync)
//   POST { action:'delete', name, code }    → { ok }
// A save only ever grows, so merging two devices is safe in any order and repeating a request changes nothing:
//   earned: rubies ever earned per device · unlocks: tower names · vip · best: best wave per map_difficulty
import { randomBytes, randomInt, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const PRICES = { herobrine:10, witherstorm:25 };      // same ruby prices as TOWER_DEFS[..].unlock in index.html
const RUBIES_PER_HOUR = 60;                           // more than this in an hour is not accepted (stops the easy cheats)
const MAX_DEVICES = 200, MAX_RUBIES = 1e6;
const WORDS = ('TIGER MOON RIVER STONE PIZZA ROBOT CLOUD MANGO PANDA LASER OCEAN MAPLE COMET EAGLE BREAD CANDY DRAGON FOREST GUITAR HONEY ISLAND JUNGLE KOALA LEMON MARBLE NINJA ORANGE PIRATE ROCKET SILVER TURTLE VIOLET ' +
  'WIZARD YELLOW ZEBRA ANCHOR BANANA CASTLE DESERT ENGINE FALCON GARDEN HAMMER INSECT JACKET KETTLE LADDER MAGNET NEEDLE OYSTER PENCIL RABBIT SADDLE TEMPLE TUNNEL VALLEY WALNUT WINTER SUMMER COPPER BUTTON CACTUS DONKEY FLOWER').split(' ');

const hashCode = promisify(scrypt);
class Fail extends Error { constructor(status, error){ super(error); this.status = status; } }

async function redis(...cmd){
  const r = await fetch(URL_, { method:'POST', headers:{ Authorization:'Bearer ' + TOKEN, 'Content-Type':'application/json' }, body:JSON.stringify(cmd.map(String)), signal:AbortSignal.timeout(5000) });
  const d = await r.json(); if (!r.ok || d.error) throw new Error('database: ' + (d.error || r.status)); return d.result;
}
async function count(key, seconds){ const n = await redis('INCR', key); if (n === 1) await redis('EXPIRE', key, seconds); return n; }

const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
const whole = (n, max) => Number.isFinite(n) && n > 0 ? Math.min(max, Math.floor(n)) : 0;
const sum = o => Object.values(o).reduce((a, b) => a + b, 0);

// add what a browser sent (never trusted) to the stored save
function merge(acct, sent, now){
  const s = acct.save; if (!isObj(sent)) return;
  if (now - acct.hour > 3600e3) { acct.hour = now; acct.got = 0; }
  if (isObj(sent.earned)) for (const id of Object.keys(sent.earned).slice(0, MAX_DEVICES)) {
    if (!/^d[a-z0-9]{8,20}$/.test(id) || (!Object.hasOwn(s.earned, id) && Object.keys(s.earned).length >= MAX_DEVICES)) continue;
    const have = s.earned[id] || 0, more = Math.min(whole(sent.earned[id], MAX_RUBIES) - have, RUBIES_PER_HOUR - acct.got);
    if (more > 0) { s.earned[id] = have + more; acct.got += more; }
  }
  if (isObj(sent.best)) for (const k of Object.keys(sent.best).slice(0, 200)) if (/^\d{1,2}_(easy|normal|medium|hard|nightmare)$/.test(k)) { const w = whole(sent.best[k], 100000); if (w > (s.best[k] || 0)) s.best[k] = w; }
  if (sent.vip === true) s.vip = true;
  if (Array.isArray(sent.unlocks)) for (const k of Object.keys(PRICES)) if (sent.unlocks.includes(k) && !s.unlocks.includes(k)) {
    const spent = s.unlocks.reduce((a, u) => a + PRICES[u], 0); if (sum(s.earned) - spent >= PRICES[k]) s.unlocks.push(k); }
}

const cleanName = n => { n = typeof n === 'string' ? n.trim().replace(/\s+/g, ' ') : ''; if (!/^[A-Za-z0-9_\- ]{3,16}$/.test(n)) throw new Fail(400, 'bad_name'); return n; };
const cleanCode = c => typeof c === 'string' ? c.slice(0, 60).toUpperCase().split(/[^A-Z0-9]+/).filter(Boolean).join('-') : '';
const keyOf = name => 'acct:' + name.toLowerCase();

async function open(name, code, ip){   // → the account, or a Fail. Wrong tries are counted so codes can't be guessed.
  const ipKey = 'bad:' + ip, nameKey = 'badname:' + name.toLowerCase();
  if (+(await redis('GET', ipKey)) >= 15 || +(await redis('GET', nameKey)) >= 100) throw new Fail(429, 'slow');
  const raw = await redis('GET', keyOf(name)), acct = raw && JSON.parse(raw);
  const ok = acct && timingSafeEqual(await hashCode(cleanCode(code), acct.salt, 32), Buffer.from(acct.hash, 'hex'));
  if (!ok) { await count(ipKey, 900); await count(nameKey, 3600); throw new Fail(403, 'wrong'); }
  return acct;
}

export default async function handler(req, res){
  res.setHeader('Cache-Control', 'no-store');
  const send = (status, body) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)); };
  if (!URL_ || !TOKEN) return send(503, { error:'off' });
  if (req.method === 'GET') return send(200, { ok:true });
  if (req.method !== 'POST' || !/^application\/json/.test(req.headers['content-type'] || '')) return send(405, { error:'bad_request' });
  try {
    let b; try { b = req.body; } catch { throw new Fail(400, 'bad_request'); }
    if (!isObj(b) || JSON.stringify(b).length > 20000) throw new Fail(400, 'bad_request');
    const now = Date.now(), name = cleanName(b.name);
    const ip = createHash('sha256').update(TOKEN + (req.headers['x-real-ip'] || req.socket?.remoteAddress || '')).digest('hex').slice(0, 24);   // never store the address itself
    if (await count('req:' + ip, 600) > 300) throw new Fail(429, 'slow');
    if (b.action === 'create') {
      if (await count('new:' + ip, 3600) > 20) throw new Fail(429, 'slow');
      const pick = () => WORDS[randomInt(WORDS.length)], code = pick() + '-' + randomInt(100000, 1000000) + '-' + pick(), salt = randomBytes(16).toString('hex');
      const acct = { name, salt, hash:(await hashCode(code, salt, 32)).toString('hex'), made:now, seen:now, hour:now, got:0, save:{ earned:{}, unlocks:[], vip:false, best:{} } };
      merge(acct, b.save, now);
      if (await redis('SET', keyOf(name), JSON.stringify(acct), 'NX') !== 'OK') throw new Fail(409, 'taken');
      return send(200, { name, code, save:acct.save });
    }
    const acct = await open(name, b.code, ip);
    if (b.action === 'delete') { await redis('DEL', keyOf(name)); return send(200, { ok:true }); }
    if (b.action !== 'sync') throw new Fail(400, 'bad_request');
    merge(acct, b.save, now); acct.seen = now;
    if (await redis('SET', keyOf(name), JSON.stringify(acct), 'XX') !== 'OK') throw new Fail(403, 'wrong');   // deleted a moment ago
    return send(200, { name:acct.name, save:acct.save });
  } catch (e) {
    if (e instanceof Fail) return send(e.status, { error:e.message });
    console.error(e.message); return send(500, { error:'server' });
  }
}
