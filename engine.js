'use strict';
/* Mini Linux : système de fichiers + shell + commandes (simulation pédagogique) */
(function (G) {
const HOME = '/home/etudiant';
const SYS_VARS = ['HOME','USER','PATH','SHELL','PWD','OLDPWD','LOGNAME','HOSTNAME'];
class ExitSignal { constructor(c) { this.code = c; } }

const dirN = (o, g, m) => ({ t: 'd', m: m === undefined ? 0o755 : m, o, g, c: {} });
const fileN = (d, o, g, m) => ({ t: 'f', m: m === undefined ? 0o644 : m, o, g, d });

function baseFS() {
  const root = dirN('root', 'root');
  const fs = { root };
  const sh = new Shell(fs, true);
  const mk = (p, o, g, m) => { sh.mkp(p, o, g, m); };
  ['/bin','/dev','/etc','/home','/srv','/usr','/usr/bin','/var','/var/log','/opt','/mnt'].forEach(p => mk(p, 'root', 'root'));
  mk('/root', 'root', 'root', 0o700); mk('/tmp', 'root', 'root', 0o1777);
  mk('/home/etudiant', 'etudiant', 'etudiant'); mk('/home/alice', 'alice', 'alice'); mk('/home/bob', 'bob', 'bob');
  const put = (p, d, o, g, m) => { const a = sh.parentOf(p); a.dir.c[a.name] = fileN(d, o || 'root', g || 'root', m); };
  put('/dev/null', '', 'root', 'root', 0o666); root.c.dev.c.null.s = 'null';
  put('/etc/passwd', 'root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\netudiant:x:1000:1000:Etudiant:/home/etudiant:/bin/bash\nalice:x:1001:1001::/home/alice:/bin/bash\nbob:x:1002:1002::/home/bob:/bin/bash\n');
  put('/etc/group', 'root:x:0:\ndaemon:x:1:\nstaff:x:50:bob\nsudo:x:27:etudiant\nwww-data:x:33:\nshadow:x:42:\netudiant:x:1000:\nalice:x:1001:\nbob:x:1002:\ndevs:x:2000:alice\ncompta:x:2001:\n');
  put('/etc/shadow', 'root:$6$k3j$abcdef:19700:0:99999:7:::\netudiant:$6$x9$ghijkl:19700:0:99999:7:::\n', 'root', 'shadow', 0o640);
  put('/etc/hostname', 'linux-lab\n');
  put('/var/log/syslog', ['Dec 20 08:01:12 linux-lab systemd[1]: Started Session 1.','Dec 20 08:03:40 linux-lab sshd[812]: Accepted password for etudiant','Dec 20 08:15:02 linux-lab cron[455]: (root) CMD (run-parts /etc/cron.hourly)','Dec 20 08:30:19 linux-lab kernel: eth0: link up','Dec 20 09:02:51 linux-lab sudo: etudiant : TTY=pts/0 ; COMMAND=/bin/ls','Dec 20 09:10:33 linux-lab systemd[1]: Started Daily apt download.','Dec 20 09:44:07 linux-lab sshd[933]: Failed password for invalid user admin','Dec 20 10:00:00 linux-lab CRON[1201]: pam_unix(cron:session): session opened'].join('\n') + '\n', 'root', 'root', 0o640);
  return fs;
}

/* ---------- utilitaires ---------- */
function lines(s) { if (s === '') return []; const a = s.split('\n'); if (a[a.length - 1] === '') a.pop(); return a; }
function parseOpts(args, argFlags) {
  const f = {}, rest = []; let end = false;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (end || a === '-' || a[0] !== '-') { rest.push(a); continue; }
    if (a === '--') { end = true; continue; }
    if (a.startsWith('--')) { const [k, v] = a.slice(2).split('='); f[k] = v === undefined ? true : v; continue; }
    if (/^-\d+$/.test(a)) { f.num = parseInt(a.slice(1)); continue; }
    for (let j = 1; j < a.length; j++) {
      const ch = a[j];
      if (argFlags.includes(ch)) { const v = a.slice(j + 1) || args[++i]; f[ch] = v; break; }
      f[ch] = true;
    }
  }
  return { f, rest };
}
function permStr(n) {
  const m = n.m; let s = n.t === 'd' ? 'd' : '-';
  const tri = (b, sp, ch) => (b & 4 ? 'r' : '-') + (b & 2 ? 'w' : '-') + (sp ? (b & 1 ? ch : ch.toUpperCase()) : (b & 1 ? 'x' : '-'));
  return s + tri((m >> 6) & 7, m & 0o4000, 's') + tri((m >> 3) & 7, m & 0o2000, 's') + tri(m & 7, m & 0o1000, 't');
}
function human(n) {
  if (n < 1024) return String(n);
  const u = ['K', 'M', 'G']; let v = n / 1024, i = 0;
  while (v >= 1024 && i < 2) { v /= 1024; i++; }
  return (v < 10 ? Math.ceil(v * 10) / 10 : Math.ceil(v)) + u[i];
}
function matchParen(s, i) { let d = 0; for (let j = i; j < s.length; j++) { const c = s[j]; if (c === "'") { j = s.indexOf("'", j + 1); if (j < 0) break; } else if (c === '\\') j++; else if (c === '(') d++; else if (c === ')') { d--; if (d === 0) return j; } } throw new Error("unexpected EOF while looking for matching `)'"); }
function arith(expr) {
  const t = expr.match(/\d+|<=|>=|==|!=|&&|\|\||[-+*\/%()<>!]/g) || []; let p = 0;
  const pk = () => t[p];
  function prim() { const x = t[p++]; if (x === '(') { const v = or(); p++; return v; } if (x === '-') return -prim(); if (x === '+') return prim(); if (x === '!') return prim() ? 0 : 1; if (x === undefined) throw new Error('syntax error: operand expected'); return parseInt(x, 10); }
  function mul() { let v = prim(); while (['*', '/', '%'].includes(pk())) { const o = t[p++], r = prim(); if (o !== '*' && r === 0) throw new Error('division by 0 (error token is "0")'); v = o === '*' ? v * r : o === '/' ? Math.trunc(v / r) : v % r; } return v; }
  function add() { let v = mul(); while (['+', '-'].includes(pk())) { const o = t[p++], r = mul(); v = o === '+' ? v + r : v - r; } return v; }
  function cmp() { let v = add(); while (['<', '>', '<=', '>='].includes(pk())) { const o = t[p++], r = add(); v = (o === '<' ? v < r : o === '>' ? v > r : o === '<=' ? v <= r : v >= r) ? 1 : 0; } return v; }
  function eq() { let v = cmp(); while (['==', '!='].includes(pk())) { const o = t[p++], r = cmp(); v = (o === '==' ? v === r : v !== r) ? 1 : 0; } return v; }
  function and() { let v = eq(); while (pk() === '&&') { p++; const r = eq(); v = v && r ? 1 : 0; } return v; }
  function or() { let v = and(); while (pk() === '||') { p++; const r = and(); v = v || r ? 1 : 0; } return v; }
  return or();
}
function braceExpand(w) {
  const m = /^(.*?)\{([^{}]*)\}(.*)$/.exec(w); if (!m) return [w];
  const [, pre, body, post] = m; let items;
  const r = /^(-?\d+)\.\.(-?\d+)$/.exec(body);
  if (r) { const a = +r[1], b = +r[2]; items = []; for (let i = a; a <= b ? i <= b : i >= b; i += a <= b ? 1 : -1) items.push(String(i)); }
  else if (body.includes(',')) items = body.split(','); else return [w];
  return items.flatMap(it => braceExpand(pre + it + post));
}
function globToRe(pat) { // pat = [{c,lit}]
  let r = '^';
  for (let i = 0; i < pat.length; i++) {
    const { c, lit } = pat[i];
    if (!lit && c === '*') r += '[^/]*'; else if (!lit && c === '?') r += '[^/]';
    else if (!lit && c === '[') { const j = pat.findIndex((x, k) => k > i && x.c === ']' && !x.lit); if (j < 0) r += '\\['; else { let cls = pat.slice(i + 1, j).map(x => x.c).join(''); if (cls[0] === '!') cls = '^' + cls.slice(1); r += '[' + cls.replace(/\\/g, '\\\\') + ']'; i = j; } }
    else r += c.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
  }
  return new RegExp(r + '$');
}

/* ---------- lexer / parser ---------- */
const OPS = ['2>&1', '1>&2', '2>>', '1>>', '>&2', '&>', '&&', '||', '>>', '2>', '1>', '|', '>', '<', ';', '&'];
function lex(src) {
  const toks = []; let i = 0, cur = '', has = false; const n = src.length;
  const push = () => { if (has) { toks.push({ k: 'w', v: cur }); cur = ''; has = false; } };
  while (i < n) {
    const c = src[i];
    if (c === "'") { const j = src.indexOf("'", i + 1); if (j < 0) throw new Error("unexpected EOF while looking for matching `''"); cur += src.slice(i, j + 1); has = true; i = j + 1; continue; }
    if (c === '"') { let j = i + 1; while (j < n && src[j] !== '"') { if (src[j] === '\\') j++; else if (src[j] === '$' && src[j + 1] === '(') j = matchParen(src, j + 1); j++; } if (j >= n) throw new Error('unexpected EOF while looking for matching `"\''); cur += src.slice(i, j + 1); has = true; i = j + 1; continue; }
    if (c === '\\') { if (src[i + 1] === '\n') { i += 2; continue; } if (i + 1 < n) { cur += src.slice(i, i + 2); has = true; i += 2; } else i++; continue; }
    if (c === '$' && src[i + 1] === '(') { const j = matchParen(src, i + 1); cur += src.slice(i, j + 1); has = true; i = j + 1; continue; }
    if (c === '`') { const j = src.indexOf('`', i + 1); if (j < 0) throw new Error('unexpected EOF while looking for matching ``\''); cur += src.slice(i, j + 1); has = true; i = j + 1; continue; }
    if (c === ' ' || c === '\t' || c === '\r') { push(); i++; continue; }
    if (c === '#' && !has) { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '\n') { push(); toks.push({ k: 'op', v: '\n' }); i++; continue; }
    let op = null;
    for (const o of OPS) { if (src.startsWith(o, i)) { if (/^\d/.test(o) && has) continue; op = o; break; } }
    if (op) { push(); toks.push({ k: 'op', v: op === '1>' ? '>' : op === '1>>' ? '>>' : op === '1>&2' ? '>&2' : op }); i += op.length; continue; }
    cur += c; has = true; i++;
  }
  push(); return toks;
}
const REDIR = ['>', '>>', '<', '2>', '2>>', '&>'], REDIR0 = ['2>&1', '>&2'];
function parse(toks) {
  let p = 0;
  const err = t => { throw new Error(t ? `syntax error near unexpected token \`${t.v}'` : 'syntax error: unexpected end of file'); };
  const isOp = (v) => toks[p] && toks[p].k === 'op' && toks[p].v === v;
  const skipSeps = () => { while (toks[p] && toks[p].k === 'op' && (toks[p].v === '\n' || toks[p].v === ';')) p++; };
  const skipNl = () => { while (isOp('\n')) p++; };
  const expect = w => { skipSeps(); if (!(toks[p] && toks[p].k === 'w' && toks[p].v === w)) err(toks[p]); p++; };
  function parseList(stops) {
    const items = []; skipSeps();
    while (p < toks.length && !(toks[p].k === 'w' && stops.includes(toks[p].v))) {
      const ao = parseAndOr(); let bg = false;
      if (isOp('&')) { bg = true; p++; } else if (isOp(';') || isOp('\n')) p++;
      else if (p < toks.length && !(toks[p].k === 'w' && stops.includes(toks[p].v))) err(toks[p]);
      items.push({ ao, bg }); skipSeps();
    }
    return items;
  }
  function parseAndOr() {
    const parts = [{ c: parsePipe() }];
    while (isOp('&&') || isOp('||')) { const op = toks[p++].v; skipNl(); parts.push({ op, c: parsePipe() }); }
    return parts;
  }
  function parsePipe() {
    let neg = false; if (toks[p] && toks[p].k === 'w' && toks[p].v === '!') { neg = true; p++; }
    const cmds = [parseCmd()];
    while (isOp('|')) { p++; skipNl(); cmds.push(parseCmd()); }
    return { cmds, neg };
  }
  function parseCmd() {
    const t = toks[p]; if (!t) err();
    if (t.k === 'w') {
      if (t.v === 'if') return parseIf();
      if (t.v === 'for') return parseFor();
      if (t.v === 'while' || t.v === 'until') return parseWhile();
    }
    return parseSimple();
  }
  function parseIf() {
    p++; const clauses = []; let cond = parseList(['then']); expect('then'); let body = parseList(['elif', 'else', 'fi']); clauses.push({ cond, body }); let els = null;
    for (;;) {
      skipSeps(); const t = toks[p]; if (!t) err();
      if (t.v === 'elif') { p++; cond = parseList(['then']); expect('then'); body = parseList(['elif', 'else', 'fi']); clauses.push({ cond, body }); }
      else if (t.v === 'else') { p++; els = parseList(['fi']); }
      else break;
    }
    expect('fi'); return { type: 'if', clauses, els };
  }
  function parseFor() {
    p++; const v = toks[p++]; if (!v || v.k !== 'w') err(v); skipSeps(); let items = null;
    if (toks[p] && toks[p].v === 'in') { p++; items = []; while (toks[p] && toks[p].k === 'w') items.push(toks[p++].v); }
    expect('do'); const body = parseList(['done']); expect('done'); return { type: 'for', v: v.v, items, body };
  }
  function parseWhile() {
    const until = toks[p++].v === 'until'; const cond = parseList(['do']); expect('do'); const body = parseList(['done']); expect('done'); return { type: 'while', until, cond, body };
  }
  function parseSimple() {
    const words = [], redirs = [];
    while (toks[p]) {
      const t = toks[p];
      if (t.k === 'w') { words.push(t.v); p++; }
      else if (REDIR0.includes(t.v)) { redirs.push({ op: t.v }); p++; }
      else if (REDIR.includes(t.v)) { p++; const tg = toks[p]; if (!tg || tg.k !== 'w') err(tg); redirs.push({ op: t.v, target: tg.v }); p++; }
      else break;
    }
    if (!words.length && !redirs.length) err(toks[p]);
    return { type: 'simple', words, redirs };
  }
  const list = parseList([]); if (p < toks.length) err(toks[p]); return list;
}

/* ---------- Shell ---------- */
class Shell {
  constructor(fs, bare) {
    this.fs = fs; this.user = 'etudiant'; this.cwd = HOME; this.umask = 0o022;
    this.vars = { HOME, USER: 'etudiant', LOGNAME: 'etudiant', PATH: '/usr/local/bin:/usr/bin:/bin', SHELL: '/bin/bash', PWD: HOME, HOSTNAME: 'linux-lab' };
    this.pos = []; this.last = 0; this.hist = []; this.steps = 0; this.ustack = [];
    this.procs = bare ? [] : [{ pid: 1, user: 'root', cmd: '/sbin/init' }, { pid: 1000, user: 'etudiant', cmd: '-bash' }];
    this.jobs = []; this.nextPid = 4100; this.editor = null; this.clear = false;
  }
  clone() {
    const s = new Shell(JSON.parse(JSON.stringify(this.fs)));
    s.user = this.user; s.cwd = this.cwd; s.umask = this.umask; s.vars = { ...this.vars }; s.pos = [...this.pos];
    s.procs = this.procs.map(p => ({ ...p })); s.jobs = this.jobs.map(j => ({ ...j })); s.nextPid = this.nextPid; s.hist = [...this.hist]; s.ustack = [...this.ustack];
    return s;
  }
  snapshot() {
    const v = {}; Object.keys(this.vars).filter(k => !SYS_VARS.includes(k)).sort().forEach(k => v[k] = this.vars[k]);
    return JSON.stringify({ fs: this.fs.root, umask: this.umask, procs: this.procs, vars: v, cwd: this.cwd, user: this.user });
  }
  /* --- fichiers --- */
  abs(p) {
    const parts = (p.startsWith('/') ? p : this.cwd + '/' + p).split('/'), st = [];
    for (const s of parts) { if (s === '' || s === '.') continue; if (s === '..') { st.pop(); continue; } st.push(s); }
    return '/' + st.join('/');
  }
  node(p) {
    const a = this.abs(p); let n = this.fs.root; if (a === '/') return n;
    for (const s of a.slice(1).split('/')) { if (!n || n.t !== 'd') return null; n = n.c[s]; if (!n) return null; }
    return n;
  }
  parentOf(p) {
    const a = this.abs(p), i = a.lastIndexOf('/'); const dp = i === 0 ? '/' : a.slice(0, i);
    return { dir: this.node(dp), name: a.slice(i + 1), dpath: dp, abs: a };
  }
  mkp(p, o, g, m) { // mkdir -p brut
    let n = this.fs.root; for (const s of this.abs(p).slice(1).split('/')) { if (!s) continue; if (!n.c[s]) n.c[s] = dirN(o, g, m); n = n.c[s]; }
    n.o = o; n.g = g; if (m !== undefined) n.m = m; return n;
  }
  users() { return lines(this.fs.root.c.etc.c.passwd.d).map(l => { const f = l.split(':'); return { name: f[0], uid: +f[2], gid: +f[3], home: f[5], shell: f[6] }; }); }
  groupsList() { return lines(this.fs.root.c.etc.c.group.d).map(l => { const f = l.split(':'); return { name: f[0], gid: +f[2], members: f[3] ? f[3].split(',') : [] }; }); }
  userInfo(n) { return this.users().find(u => u.name === n); }
  groupOfUser(u) { const info = this.userInfo(u); if (!info) return u; const g = this.groupsList().find(g => g.gid === info.gid); return g ? g.name : String(info.gid); }
  userGroups(u) { const s = new Set([this.groupOfUser(u)]); this.groupsList().forEach(g => { if (g.members.includes(u)) s.add(g.name); }); return s; }
  can(n, bit, user) {
    user = user || this.user; if (user === 'root') return true;
    if (n.o === user) return !!((n.m >> 6) & bit);
    if (this.userGroups(user).has(n.g)) return !!((n.m >> 3) & bit);
    return !!(n.m & bit);
  }
  readF(p, cmd, io) {
    const n = this.node(p);
    if (!n) { io.err(`${cmd}: ${p}: No such file or directory\n`); return null; }
    if (n.t === 'd') { io.err(`${cmd}: ${p}: Is a directory\n`); return null; }
    if (!this.can(n, 4)) { io.err(`${cmd}: ${p}: Permission denied\n`); return null; }
    return n.s === 'null' ? '' : n.d;
  }
  writeF(p, data, append, io, label) {
    const a = this.abs(p); if (a === '/dev/null') return true;
    const n = this.node(a); const e = m => { io && io.err(`${label || 'bash'}: ${p}: ${m}\n`); return false; };
    if (n) { if (n.t === 'd') return e('Is a directory'); if (!this.can(n, 2)) return e('Permission denied'); n.d = append ? n.d + data : data; return true; }
    const { dir, name } = this.parentOf(a);
    if (!dir || dir.t !== 'd') return e('No such file or directory');
    if (!this.can(dir, 2)) return e('Permission denied');
    dir.c[name] = fileN(data, this.user, this.groupOfUser(this.user), 0o666 & ~this.umask); return true;
  }
  saveEdit(path, text) { const io = { err: s => { this._eerr = s; } }; this._eerr = ''; const ok = this.writeF(path, text, false, io, 'nano'); return ok ? '' : this._eerr; }

  /* --- exécution --- */
  run(line) {
    this.hist.push(line); this.clear = false; let buf = '';
    const io = { stdin: '', out: s => { buf += s; }, err: s => { buf += s; } };
    let code = 0;
    try { code = this.runString(line, io); }
    catch (e) {
      if (e instanceof ExitSignal) { if (this.ustack.length) { const u = this.ustack.pop(); this.user = u.user; this.cwd = u.cwd; this.vars.USER = u.user; buf += 'exit\n'; } else buf += 'logout\n'; code = e.code; }
      else { buf += 'bash: ' + (e.message || e) + '\n'; code = 2; }
    }
    this.last = code; return { out: buf, code };
  }
  runString(src, io) { const tree = parse(lex(src)); return this.runList(tree, io); }
  runList(items, io) {
    let code = 0;
    for (const it of items) { code = it.bg ? this.runBg(it.ao, io) : this.runAndOr(it.ao, io); this.last = code; }
    return code;
  }
  runAndOr(parts, io) {
    let code = this.runPipe(parts[0].c, io);
    for (let k = 1; k < parts.length; k++) {
      const op = parts[k].op;
      if (op === '&&' && code !== 0) continue; if (op === '||' && code === 0) continue;
      code = this.runPipe(parts[k].c, io);
    }
    return code;
  }
  runPipe(pl, io) {
    let code;
    if (pl.cmds.length === 1) code = this.runCmd(pl.cmds[0], io);
    else {
      let input = io.stdin;
      for (let i = 0; i < pl.cmds.length; i++) {
        if (i === pl.cmds.length - 1) code = this.runCmd(pl.cmds[i], { ...io, stdin: input });
        else { let b = ''; this.runCmd(pl.cmds[i], { stdin: input, out: s => { b += s; }, err: io.err }); input = b; }
      }
    }
    this.last = code; return pl.neg ? (code === 0 ? 1 : 0) : code;
  }
  runBg(parts, io) {
    const first = parts[0].c.cmds[0]; const n = this.jobs.length + 1; const pid = this.nextPid++;
    let text = first.type === 'simple' ? first.words.join(' ') : 'job';
    const w = first.type === 'simple' ? first.words.map(x => this.expand(x)[0]) : [];
    if (w[0] === 'sleep' && parts.length === 1 && parts[0].c.cmds.length === 1) {
      this.procs.push({ pid, user: this.user, cmd: 'sleep ' + (w[1] || '') }); this.jobs.push({ n, pid, text: text + ' &' });
      io.out(`[${n}] ${pid}\n`); return 0;
    }
    io.out(`[${n}] ${pid}\n`); return this.runAndOr(parts, io);
  }
  tick() { if (++this.steps > 20000) throw new Error('limite d\'exécution atteinte (boucle infinie ?)'); }
  runCmd(cmd, io) {
    this.tick();
    if (cmd.type === 'if') {
      for (const c of cmd.clauses) { if (this.runList(c.cond, io) === 0) return this.runList(c.body, io); }
      return cmd.els ? this.runList(cmd.els, io) : 0;
    }
    if (cmd.type === 'for') {
      const items = cmd.items ? cmd.items.flatMap(w => this.expand(w)) : [...this.pos]; let code = 0;
      for (const it of items) { this.vars[cmd.v] = it; code = this.runList(cmd.body, io); }
      return code;
    }
    if (cmd.type === 'while') {
      let code = 0;
      for (;;) { this.tick(); const c = this.runList(cmd.cond, io); if ((c === 0) === cmd.until) break; code = this.runList(cmd.body, io); }
      return code;
    }
    return this.runSimple(cmd, io);
  }
  runSimple(cmd, io) {
    let out = io.out, err = io.err, stdin = io.stdin; const targets = [];
    for (const r of cmd.redirs) {
      if (r.op === '2>&1') { err = out; continue; } if (r.op === '>&2') { out = err; continue; }
      const tg = this.expand(r.target)[0] || '';
      if (r.op === '<') { const d = this.readF(tg, 'bash', { err: s => io.err(s) }); if (d === null) return 1; stdin = d; continue; }
      const T = { path: tg, append: r.op.endsWith('>>'), buf: '' }; targets.push(T);
      const w = s => { T.buf += s; };
      if (r.op === '>' || r.op === '>>') out = w; else if (r.op === '2>' || r.op === '2>>') err = w; else { out = w; err = w; }
    }
    for (const T of targets) { if (!this.writeF(T.path, '', true, { err: s => io.err(s) })) return 1; }
    const flush = () => { for (const T of targets) this.writeF(T.path, T.buf, T.append, { err: s => io.err(s) }); };
    let words = [], assigns = [];
    let k = 0; while (k < cmd.words.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(cmd.words[k])) assigns.push(cmd.words[k++]);
    for (; k < cmd.words.length; k++) words.push(...this.expand(cmd.words[k]));
    for (const a of assigns) { const i = a.indexOf('='); const val = this.expand(a.slice(i + 1), true).join(' '); this.vars[a.slice(0, i)] = val; }
    let code = 0;
    if (words.length) {
      try { code = this.runBuiltin(words[0], words.slice(1), { stdin, out, err }, words); }
      finally { flush(); }
    } else flush();
    return code;
  }
  runBuiltin(name, args, io) {
    this.tick();
    if (name.includes('/')) return this.runFile(name, args, io);
    const f = CMDS[name]; if (!f) { io.err(`bash: ${name}: command not found\n`); return 127; }
    return f(this, args, io) || 0;
  }
  runFile(name, args, io) {
    const n = this.node(name);
    if (!n) { io.err(`bash: ${name}: No such file or directory\n`); return 127; }
    if (n.t === 'd') { io.err(`bash: ${name}: Is a directory\n`); return 126; }
    if (!this.can(n, 1) || !this.can(n, 4)) { io.err(`bash: ${name}: Permission denied\n`); return 126; }
    return this.runScript(n.d, [name, ...args], io);
  }
  sub(fn) { const sv = { ...this.vars }, cw = this.cwd, ps = this.pos; try { return fn(); } finally { this.vars = sv; this.cwd = cw; this.pos = ps; } }
  runScript(content, argv, io) {
    return this.sub(() => { this.pos = argv.slice(1); this.vars['0'] = argv[0]; try { return this.runString(content, io); } catch (e) { if (e instanceof ExitSignal) return e.code; throw e; } });
  }
  cmdSub(src) {
    let b = ''; const io = { stdin: '', out: s => { b += s; }, err: s => { b += s; } };
    this.sub(() => { try { this.runString(src, io); } catch (e) { if (!(e instanceof ExitSignal)) throw e; } });
    return b.replace(/\n+$/, '');
  }

  /* --- expansion --- */
  expand(raw, noSplit) {
    const noQuote = !/['"\\$`]/.test(raw);
    const vs = noQuote ? braceExpand(raw) : [raw];
    return vs.flatMap(v => this.expandOne(v, noSplit));
  }
  expandOne(raw, noSplit) {
    const fields = []; let cur = []; let has = false;
    const endField = () => { if (has) { fields.push(cur); } cur = []; has = false; };
    const addQ = s => { for (const ch of s) cur.push({ c: ch, lit: true }); has = true; };
    const addU = s => { for (const ch of s) { if (!noSplit && /\s/.test(ch)) endField(); else { cur.push({ c: ch, lit: noSplit }); has = true; } } };
    let i = 0; const n = raw.length;
    if (raw[0] === '~' && (n === 1 || raw[1] === '/')) { addQ(this.vars.HOME); i = 1; }
    while (i < n) {
      const c = raw[i];
      if (c === "'") { const j = raw.indexOf("'", i + 1); addQ(raw.slice(i + 1, j)); has = true; i = j + 1; continue; }
      if (c === '"') {
        has = true; i++;
        while (i < n && raw[i] !== '"') {
          if (raw[i] === '\\' && '$"\\`'.includes(raw[i + 1])) { addQ(raw[i + 1]); i += 2; }
          else if (raw[i] === '$') { const r = this.dollar(raw, i); addQ(r.v); i = r.next; }
          else if (raw[i] === '`') { const j = raw.indexOf('`', i + 1); addQ(this.cmdSub(raw.slice(i + 1, j))); i = j + 1; }
          else { addQ(raw[i]); i++; }
        }
        i++; continue;
      }
      if (c === '\\') { addQ(raw[i + 1] || ''); i += 2; continue; }
      if (c === '$') { const r = this.dollar(raw, i); addU(r.v); i = r.next; continue; }
      if (c === '`') { const j = raw.indexOf('`', i + 1); addU(this.cmdSub(raw.slice(i + 1, j))); i = j + 1; continue; }
      cur.push({ c, lit: false }); has = true; i++;
    }
    endField();
    const res = [];
    for (const f of fields) {
      const hasGlob = f.some(x => !x.lit && '*?['.includes(x.c));
      if (hasGlob) { const m = this.glob(f); if (m.length) { res.push(...m); continue; } }
      res.push(f.map(x => x.c).join(''));
    }
    return res;
  }
  glob(pat) {
    const segs = [[]]; pat.forEach(x => { if (x.c === '/' && !x.lit) segs.push([]); else segs[segs.length - 1].push(x); });
    const absolute = segs[0].length === 0 && segs.length > 1; if (absolute) segs.shift();
    let paths = [absolute ? '/' : ''];
    for (let si = 0; si < segs.length; si++) {
      const seg = segs[si]; const next = [];
      const isGlob = seg.some(x => !x.lit && '*?['.includes(x.c));
      for (const base of paths) {
        if (!isGlob) { const lit = seg.map(x => x.c).join(''); const p = base + (base && !base.endsWith('/') ? '/' : '') + lit; if (si === segs.length - 1 ? this.node(p || '.') : true) next.push(p); continue; }
        const d = this.node(base || '.'); if (!d || d.t !== 'd') continue;
        const re = globToRe(seg); const dot = seg[0] && seg[0].c === '.';
        Object.keys(d.c).sort(cmpName).forEach(nm => { if (nm[0] === '.' && !dot) return; if (re.test(nm)) next.push(base + (base && !base.endsWith('/') ? '/' : '') + nm); });
      }
      paths = next;
    }
    return paths.filter(p => this.node(p));
  }
  dollar(raw, i) {
    const c = raw[i + 1];
    if (c === '(' && raw[i + 2] === '(') { const j = matchParen(raw, i + 1); const inner = raw.slice(i + 3, j - 1); return { v: String(this.evalArith(inner)), next: j + 1 }; }
    if (c === '(') { const j = matchParen(raw, i + 1); return { v: this.cmdSub(raw.slice(i + 2, j)), next: j + 1 }; }
    if (c === '{') {
      const j = raw.indexOf('}', i); const body = raw.slice(i + 2, j); let v;
      if (body[0] === '#') v = String((this.vars[body.slice(1)] || '').length);
      else { const m = /^([A-Za-z_][A-Za-z0-9_]*)(:-|:=)?(.*)$/.exec(body) || []; v = this.getVar(m[1]); if (m[2] && (v === undefined || v === '')) v = m[3]; }
      return { v: v === undefined ? '' : v, next: j + 1 };
    }
    if (c === '?') return { v: String(this.last), next: i + 2 };
    if (c === '#') return { v: String(this.pos.length), next: i + 2 };
    if (c === '@' || c === '*') return { v: this.pos.join(' '), next: i + 2 };
    if (c === '$') return { v: '1000', next: i + 2 };
    if (c !== undefined && /[0-9]/.test(c)) return { v: this.getVar(c) || '', next: i + 2 };
    const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(raw.slice(i + 1));
    if (m) return { v: this.getVar(m[0]) || '', next: i + 1 + m[0].length };
    return { v: '$', next: i + 1 };
  }
  getVar(k) { if (/^[1-9]$/.test(k)) return this.pos[+k - 1]; if (k === 'PWD') return this.cwd; return this.vars[k]; }
  evalArith(expr) {
    const e = expr.replace(/\$\{?([A-Za-z_][A-Za-z0-9_]*|[0-9])\}?/g, (_, k) => this.getVar(k) || '0').replace(/[A-Za-z_][A-Za-z0-9_]*/g, k => { const v = this.vars[k]; return v !== undefined && /^-?\d+$/.test(v) ? v : '0'; });
    return arith(e);
  }
}
const cmpName = (a, b) => a.replace(/^\./, '').toLowerCase().localeCompare(b.replace(/^\./, '').toLowerCase(), 'en') || (a < b ? -1 : 1);
const cmpStr = (a, b) => a.localeCompare(b, 'en');

/* ---------- commandes ---------- */
const CMDS = {};
const E = (io, s) => io.err(s + '\n');
CMDS.pwd = (sh, a, io) => { io.out(sh.cwd + '\n'); };
CMDS.cd = (sh, a, io) => {
  let t = a[0] === undefined ? sh.vars.HOME : a[0] === '-' ? (sh.vars.OLDPWD || sh.cwd) : a[0];
  const n = sh.node(t);
  if (!n) { E(io, `bash: cd: ${t}: No such file or directory`); return 1; }
  if (n.t !== 'd') { E(io, `bash: cd: ${t}: Not a directory`); return 1; }
  if (!sh.can(n, 1)) { E(io, `bash: cd: ${t}: Permission denied`); return 1; }
  sh.vars.OLDPWD = sh.cwd; sh.cwd = sh.abs(t);
};
CMDS.echo = (sh, a, io) => {
  let nl = true, esc = false; while (a[0] && /^-[neE]+$/.test(a[0])) { if (a[0].includes('n')) nl = false; if (a[0].includes('e')) esc = true; a = a.slice(1); }
  let s = a.join(' '); if (esc) s = s.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');
  io.out(s + (nl ? '\n' : ''));
};
CMDS.printf = (sh, a, io) => {
  if (!a.length) return; const fmt = a[0]; let args = a.slice(1), ai = 0, out = '';
  const once = () => fmt.replace(/%([sd%])|\\([nt\\])/g, (m, f, e) => f === '%' ? '%' : f === 's' ? (args[ai++] || '') : f === 'd' ? String(parseInt(args[ai++] || '0', 10) || 0) : e === 'n' ? '\n' : e === 't' ? '\t' : '\\');
  out = once(); while (ai < args.length && /%[sd]/.test(fmt)) out += once(); io.out(out);
};
CMDS.clear = (sh) => { sh.clear = true; };
CMDS.true = () => 0; CMDS[':'] = () => 0; CMDS.false = () => 1;
CMDS.sleep = () => 0;
CMDS.exit = (sh, a) => { throw new ExitSignal(a[0] ? parseInt(a[0], 10) : sh.last); };
CMDS.logout = CMDS.exit;
CMDS.whoami = (sh, a, io) => { io.out(sh.user + '\n'); };
CMDS.hostname = (sh, a, io) => { io.out('linux-lab\n'); };
CMDS.date = (sh, a, io) => { io.out('Sun Dec 20 21:47:00 UTC 2026\n'); };
CMDS.uname = (sh, a, io) => { io.out(a.includes('-a') ? 'Linux linux-lab 6.8.0-45-generic #45-Ubuntu SMP x86_64 GNU/Linux\n' : 'Linux\n'); };
CMDS.uptime = (sh, a, io) => { io.out(' 21:47:00 up 3:12,  1 user,  load average: 0.08, 0.03, 0.01\n'); };
CMDS.free = (sh, a, io) => { io.out('               total        used        free      shared  buff/cache   available\nMem:           7.7Gi       2.1Gi       3.9Gi       112Mi       1.7Gi       5.3Gi\nSwap:          2.0Gi          0B       2.0Gi\n'); };
CMDS.df = (sh, a, io) => {
  if (a.includes('-h')) io.out('Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        50G   18G   30G  38% /\ntmpfs           2.0G     0  2.0G   0% /dev/shm\n/dev/sda2       100G   42G   53G  45% /home\n');
  else io.out('Filesystem     1K-blocks     Used Available Use% Mounted on\n/dev/sda1       51474044 18874368  30011392  38% /\ntmpfs            2038400        0   2038400   0% /dev/shm\n/dev/sda2      102687672 44040192  55574528  45% /home\n');
};
CMDS.history = (sh, a, io) => { sh.hist.forEach((h, i) => io.out(String(i + 1).padStart(5) + '  ' + h + '\n')); };
CMDS.man = (sh, a, io) => { io.out(a[0] ? `Pas de page de manuel dans ce simulateur pour "${a[0]}". Essayez la commande directement ou relisez votre cours.\n` : 'Quelle page de manuel voulez-vous ?\n'); };
CMDS.which = (sh, a, io) => { let c = 0; a.forEach(x => { if (CMDS[x]) io.out('/usr/bin/' + x + '\n'); else c = 1; }); return c; };
CMDS.type = (sh, a, io) => { a.forEach(x => io.out(CMDS[x] ? x + ' is /usr/bin/' + x + '\n' : 'bash: type: ' + x + ': not found\n')); };
CMDS.umask = (sh, a, io) => { if (!a.length) io.out('0' + sh.umask.toString(8).padStart(3, '0') + '\n'); else { if (!/^[0-7]{1,4}$/.test(a[0])) { E(io, `bash: umask: ${a[0]}: octal number out of range`); return 1; } sh.umask = parseInt(a[0], 8); } };
CMDS.export = (sh, a) => { a.forEach(x => { const i = x.indexOf('='); if (i > 0) sh.vars[x.slice(0, i)] = x.slice(i + 1); }); };
CMDS.unset = (sh, a) => { a.forEach(k => delete sh.vars[k]); };
CMDS.env = (sh, a, io) => { Object.keys(sh.vars).filter(k => k !== '0').forEach(k => io.out(`${k}=${sh.vars[k]}\n`)); };
CMDS.printenv = (sh, a, io) => { if (a[0]) { if (sh.vars[a[0]] === undefined) return 1; io.out(sh.vars[a[0]] + '\n'); } else CMDS.env(sh, a, io); };
CMDS.read = (sh, a, io) => { const ls = lines(io.stdin); const l = ls[0]; if (l === undefined) { (a.filter(x => x[0] !== '-')).forEach(v => sh.vars[v] = ''); return 1; } const names = a.filter(x => x[0] !== '-'); const parts = l.split(/\s+/); names.forEach((v, i) => sh.vars[v] = i === names.length - 1 ? parts.slice(i).join(' ') : parts[i] || ''); };
CMDS.seq = (sh, a, io) => { const n = a.map(Number); let s = 1, st = 1, e; if (n.length === 1) e = n[0]; else if (n.length === 2) { s = n[0]; e = n[1]; } else { s = n[0]; st = n[1]; e = n[2]; } if (a.some(x => isNaN(Number(x)))) { E(io, `seq: invalid floating point argument: '${a.find(x => isNaN(Number(x)))}'`); return 1; } for (let i = s; st > 0 ? i <= e : i >= e; i += st) io.out(i + '\n'); };
CMDS.expr = (sh, a, io) => { try { const v = arith(a.join(' ')); io.out(v + '\n'); return v === 0 ? 1 : 0; } catch (e) { E(io, 'expr: syntax error'); return 2; } };
CMDS.basename = (sh, a, io) => { let b = (a[0] || '').replace(/\/+$/, '').split('/').pop(); if (a[1] && b.endsWith(a[1])) b = b.slice(0, -a[1].length); io.out(b + '\n'); };
CMDS.dirname = (sh, a, io) => { const p = (a[0] || '.'); const i = p.lastIndexOf('/'); io.out((i < 0 ? '.' : i === 0 ? '/' : p.slice(0, i)) + '\n'); };
const testExpr = (sh, a) => {
  let neg = false; if (a[0] === '!') { neg = true; a = a.slice(1); }
  let r;
  if (a.length === 0) r = false;
  else if (a.length === 1) r = a[0] !== '';
  else if (a.length === 2) {
    const [o, v] = a, n = sh.node(v);
    r = o === '-f' ? !!n && n.t === 'f' : o === '-d' ? !!n && n.t === 'd' : o === '-e' ? !!n : o === '-r' ? !!n && sh.can(n, 4) : o === '-w' ? !!n && sh.can(n, 2) : o === '-x' ? !!n && sh.can(n, 1) : o === '-s' ? !!n && n.t === 'f' && n.d.length > 0 : o === '-z' ? v === '' : o === '-n' ? v !== '' : false;
  } else {
    const [x, o, y] = a; const X = parseInt(x, 10), Y = parseInt(y, 10);
    r = o === '=' || o === '==' ? x === y : o === '!=' ? x !== y : o === '-eq' ? X === Y : o === '-ne' ? X !== Y : o === '-gt' ? X > Y : o === '-lt' ? X < Y : o === '-ge' ? X >= Y : o === '-le' ? X <= Y : false;
  }
  return neg ? !r : r;
};
CMDS.test = (sh, a) => testExpr(sh, a) ? 0 : 1;
CMDS['['] = (sh, a, io) => { if (a[a.length - 1] !== ']') { E(io, "bash: [: missing `]'"); return 2; } return testExpr(sh, a.slice(0, -1)) ? 0 : 1; };

CMDS.ls = (sh, args, io) => {
  const { f, rest } = parseOpts(args, ''); const targets = rest.length ? rest : ['.']; let code = 0;
  const fmt = (ents) => {
    if (f.l) {
      const rows = ents.map(e => [permStr(e.n), String(e.n.t === 'd' ? 2 : 1), e.n.o, e.n.g, e.n.t === 'd' ? (f.h ? '4.0K' : '4096') : (f.h ? human(e.n.d.length) : String(e.n.d.length)), 'Dec 20 10:00', e.name]);
      const w = [1, 2, 3, 4].map(i => Math.max(...rows.map(r => r[i].length)));
      return rows.map(r => `${r[0]} ${r[1].padStart(w[0])} ${r[2].padEnd(w[1])} ${r[3].padEnd(w[2])} ${r[4].padStart(w[3])} ${r[5]} ${r[6]}`).join('\n') + (rows.length ? '\n' : '');
    }
    if (!ents.length) return ''; return f['1'] ? ents.map(e => e.name).join('\n') + '\n' : ents.map(e => e.name).join('  ') + '\n';
  };
  const listDir = (path, d) => {
    let names = Object.keys(d.c).sort(cmpName); if (!f.a && !f.A) names = names.filter(x => x[0] !== '.');
    if (f.r) names.reverse();
    let ents = names.map(nm => ({ name: nm, n: d.c[nm] }));
    if (f.a) { const par = sh.node(sh.abs(path + '/..')); ents = [{ name: '.', n: d }, { name: '..', n: par || d }, ...ents]; }
    let o = ''; if (f.l) o += `total ${Math.max(4, ents.length * 4)}\n`; o += fmt(ents); return { o, ents };
  };
  const walk = (path, d, first, multi) => {
    if (!sh.can(d, 4)) { E(io, `ls: cannot open directory '${path}': Permission denied`); code = 2; return; }
    if (multi) io.out((first ? '' : '\n') + path + ':\n');
    const { o, ents } = listDir(path, d); io.out(o);
    if (f.R) ents.filter(e => e.n.t === 'd' && e.name !== '.' && e.name !== '..').forEach(e => walk(path.replace(/\/$/, '') + '/' + e.name, e.n, false, true));
  };
  const files = [], dirs = [];
  targets.forEach(t => { const n = sh.node(t); if (!n) { E(io, `ls: cannot access '${t}': No such file or directory`); code = 2; } else if (n.t === 'd' && !f.d) dirs.push([t, n]); else files.push({ name: t, n }); });
  if (files.length) io.out(fmt(files));
  dirs.forEach(([t, n], i) => { const multi = targets.length > 1 || f.R; if (multi && files.length && i === 0) io.out('\n'); walk(t, n, i === 0 && !files.length, multi); });
  return code;
};
CMDS.cat = (sh, args, io) => {
  const { f, rest } = parseOpts(args, ''); let code = 0, out = '';
  if (!rest.length) out = io.stdin;
  rest.forEach(p => { if (p === '-') { out += io.stdin; return; } const d = sh.readF(p, 'cat', io); if (d === null) code = 1; else out += d; });
  if (f.n) { let k = 0; out = lines(out).map(l => String(++k).padStart(6) + '\t' + l).join('\n') + (out ? '\n' : ''); }
  io.out(out); return code;
};
CMDS.less = CMDS.more = CMDS.cat;
CMDS.touch = (sh, args, io) => {
  const { rest } = parseOpts(args, ''); let code = 0;
  if (!rest.length) { E(io, 'touch: missing file operand'); return 1; }
  rest.forEach(p => { const n = sh.node(p); if (n) return; if (!sh.writeF(p, '', false, io, 'touch')) { code = 1; } });
  return code;
};
CMDS.mkdir = (sh, args, io) => {
  const { f, rest } = parseOpts(args, 'm'); let code = 0;
  if (!rest.length) { E(io, 'mkdir: missing operand'); return 1; }
  rest.forEach(p => {
    const a = sh.abs(p); if (sh.node(a)) { if (!f.p) { E(io, `mkdir: cannot create directory '${p}': File exists`); code = 1; } return; }
    const parts = a.slice(1).split('/'); let n = sh.fs.root, path = '';
    for (let i = 0; i < parts.length; i++) {
      path += '/' + parts[i]; const last = i === parts.length - 1;
      if (!n.c[parts[i]]) {
        if (!last && !f.p) { E(io, `mkdir: cannot create directory '${p}': No such file or directory`); code = 1; return; }
        if (!sh.can(n, 2)) { E(io, `mkdir: cannot create directory '${p}': Permission denied`); code = 1; return; }
        n.c[parts[i]] = dirN(sh.user, sh.groupOfUser(sh.user), 0o777 & ~sh.umask);
      }
      n = n.c[parts[i]];
    }
    if (f.m) n.m = parseInt(f.m, 8);
  });
  return code;
};
CMDS.rmdir = (sh, args, io) => {
  let code = 0; args.filter(x => x[0] !== '-').forEach(p => {
    const n = sh.node(p); const { dir, name } = sh.parentOf(p);
    if (!n) { E(io, `rmdir: failed to remove '${p}': No such file or directory`); code = 1; }
    else if (n.t !== 'd') { E(io, `rmdir: failed to remove '${p}': Not a directory`); code = 1; }
    else if (Object.keys(n.c).length) { E(io, `rmdir: failed to remove '${p}': Directory not empty`); code = 1; }
    else if (!sh.can(dir, 2)) { E(io, `rmdir: failed to remove '${p}': Permission denied`); code = 1; }
    else delete dir.c[name];
  }); return code;
};
CMDS.rm = (sh, args, io) => {
  const { f, rest } = parseOpts(args, ''); const rec = f.r || f.R; let code = 0;
  if (!rest.length && !f.f) { E(io, 'rm: missing operand'); return 1; }
  rest.forEach(p => {
    const n = sh.node(p); const { dir, name, abs } = sh.parentOf(p);
    if (abs === '/') { E(io, "rm: it is dangerous to operate recursively on '/'"); code = 1; return; }
    if (!n) { if (!f.f) { E(io, `rm: cannot remove '${p}': No such file or directory`); code = 1; } return; }
    if (n.t === 'd' && !rec) { E(io, `rm: cannot remove '${p}': Is a directory`); code = 1; return; }
    if (!sh.can(dir, 2)) { E(io, `rm: cannot remove '${p}': Permission denied`); code = 1; return; }
    delete dir.c[name];
  }); return code;
};
const copyNode = (n, sh) => { const c = JSON.parse(JSON.stringify(n)); const own = (x) => { x.o = sh.user; x.g = sh.groupOfUser(sh.user); if (x.t === 'd') Object.values(x.c).forEach(own); }; own(c); return c; };
CMDS.cp = (sh, args, io) => {
  const { f, rest } = parseOpts(args, ''); const rec = f.r || f.R || f.a; let code = 0;
  if (rest.length < 2) { E(io, rest.length ? `cp: missing destination file operand after '${rest[0]}'` : 'cp: missing file operand'); return 1; }
  const dest = rest[rest.length - 1], srcs = rest.slice(0, -1), dn = sh.node(dest);
  if (srcs.length > 1 && !(dn && dn.t === 'd')) { E(io, `cp: target '${dest}' is not a directory`); return 1; }
  srcs.forEach(s => {
    const n = sh.node(s); if (!n) { E(io, `cp: cannot stat '${s}': No such file or directory`); code = 1; return; }
    if (n.t === 'd' && !rec) { E(io, `cp: -r not specified; omitting directory '${s}'`); code = 1; return; }
    if (!sh.can(n, 4)) { E(io, `cp: cannot open '${s}' for reading: Permission denied`); code = 1; return; }
    let target = dest; if (dn && dn.t === 'd') target = dest.replace(/\/$/, '') + '/' + sh.abs(s).split('/').pop();
    const { dir, name } = sh.parentOf(target);
    if (!dir || dir.t !== 'd') { E(io, `cp: cannot create regular file '${target}': No such file or directory`); code = 1; return; }
    if (!sh.can(dir, 2)) { E(io, `cp: cannot create regular file '${target}': Permission denied`); code = 1; return; }
    const ex = dir.c[name]; const c = copyNode(n, sh);
    if (ex && ex.t === 'f' && n.t === 'f') { ex.d = c.d; return; }
    c.m = n.m & (n.t === 'f' ? 0o777 : 0o7777); if (!f.p && !f.a) c.m &= ~0o000; dir.c[name] = c;
  }); return code;
};
CMDS.mv = (sh, args, io) => {
  const { rest } = parseOpts(args, ''); let code = 0;
  if (rest.length < 2) { E(io, 'mv: missing destination file operand after ' + (rest[0] ? `'${rest[0]}'` : '')); return 1; }
  const dest = rest[rest.length - 1], srcs = rest.slice(0, -1), dn = sh.node(dest);
  if (srcs.length > 1 && !(dn && dn.t === 'd')) { E(io, `mv: target '${dest}' is not a directory`); return 1; }
  srcs.forEach(s => {
    const n = sh.node(s); if (!n) { E(io, `mv: cannot stat '${s}': No such file or directory`); code = 1; return; }
    const sp = sh.parentOf(s); let target = dest; if (dn && dn.t === 'd') target = dest.replace(/\/$/, '') + '/' + sp.name;
    const dp = sh.parentOf(target);
    if (!dp.dir || dp.dir.t !== 'd') { E(io, `mv: cannot move '${s}' to '${target}': No such file or directory`); code = 1; return; }
    if (!sh.can(dp.dir, 2) || !sh.can(sp.dir, 2)) { E(io, `mv: cannot move '${s}' to '${target}': Permission denied`); code = 1; return; }
    if (sh.abs(target) === sh.abs(s)) { E(io, `mv: '${s}' and '${target}' are the same file`); code = 1; return; }
    dp.dir.c[dp.name] = n; delete sp.dir.c[sp.name];
  }); return code;
};
const headtail = (tail) => (sh, args, io) => {
  const { f, rest } = parseOpts(args, 'nc'); let code = 0; let cnt = 10, from = false;
  if (f.num !== undefined) cnt = f.num; if (f.n !== undefined) { const m = /^\+?(\d+)$/.exec(f.n); if (!m) { E(io, `${tail ? 'tail' : 'head'}: invalid number of lines: '${f.n}'`); return 1; } cnt = +m[1]; from = f.n[0] === '+'; }
  const proc = (txt, name, multi, i) => {
    const L = lines(txt); let sel = tail ? (from ? L.slice(Math.max(0, cnt - 1)) : L.slice(Math.max(0, L.length - cnt))) : L.slice(0, cnt);
    if (multi) io.out((i ? '\n' : '') + `==> ${name} <==\n`); io.out(sel.map(l => l + '\n').join(''));
  };
  if (!rest.length) proc(io.stdin, '', false, 0);
  else rest.forEach((p, i) => { const d = sh.readF(p, tail ? 'tail' : 'head', io); if (d === null) code = 1; else proc(d, p, rest.length > 1, i); });
  return code;
};
CMDS.head = headtail(false); CMDS.tail = headtail(true);
CMDS.wc = (sh, args, io) => {
  const { f, rest } = parseOpts(args, ''); const any = f.l || f.w || f.c || f.m; let code = 0;
  const cnt = t => [lines(t).length === 0 && t.length ? 0 : (t.match(/\n/g) || []).length, (t.match(/\S+/g) || []).length, t.length];
  const rows = [];
  if (!rest.length) rows.push({ c: cnt(io.stdin), n: '' }); else rest.forEach(p => { const d = sh.readF(p, 'wc', io); if (d === null) code = 1; else rows.push({ c: cnt(d), n: p }); });
  if (rows.length > 1) rows.push({ c: [0, 1, 2].map(i => rows.reduce((s, r) => s + r.c[i], 0)), n: 'total' });
  const sel = r => any ? [f.l ? r.c[0] : null, f.w ? r.c[1] : null, (f.c || f.m) ? r.c[2] : null].filter(x => x !== null) : r.c;
  const w = (!rest.length && sel(rows[0] || { c: [0, 0, 0] }).length > 1) ? 7 : Math.max(1, ...rows.map(r => Math.max(...sel(r).map(x => String(x).length))));
  rows.forEach(r => io.out(sel(r).map(x => String(x).padStart(w)).join(' ') + (r.n ? ' ' + r.n : '') + '\n'));
  return code;
};
CMDS.sort = (sh, args, io) => {
  const { f, rest } = parseOpts(args, 'tk'); let txt = '', code = 0;
  if (!rest.length) txt = io.stdin; else rest.forEach(p => { const d = sh.readF(p, 'sort', io); if (d === null) code = 1; else txt += d; });
  const sep = f.t; const key = l => { if (!f.k) return l; const m = /^(\d+)(?:,(\d+))?/.exec(f.k); const flds = sep ? l.split(sep) : l.trim().split(/\s+/); const a = +m[1] - 1, b = m[2] ? +m[2] : flds.length; return flds.slice(a, b).join(sep || ' '); };
  const kc = (x, y) => { let a = key(x), b = key(y); if (f.n) { const A = parseFloat(a), B = parseFloat(b); return (isNaN(A) ? 0 : A) - (isNaN(B) ? 0 : B); } if (f.f) { a = a.toLowerCase(); b = b.toLowerCase(); } return cmpStr(a, b); };
  let L = lines(txt); L.sort((x, y) => { let c = kc(x, y); if (c === 0) c = f.u ? 0 : cmpStr(x, y); return f.r ? -c : c; });
  if (f.u) L = L.filter((l, i) => i === 0 || kc(L[i - 1], l) !== 0);
  io.out(L.map(l => l + '\n').join('')); return code;
};
CMDS.uniq = (sh, args, io) => {
  const { f, rest } = parseOpts(args, ''); let txt = rest.length ? (sh.readF(rest[0], 'uniq', io) || '') : io.stdin; const g = [];
  lines(txt).forEach(l => { if (g.length && g[g.length - 1].l === l) g[g.length - 1].n++; else g.push({ l, n: 1 }); });
  g.filter(x => f.d ? x.n > 1 : f.u ? x.n === 1 : true).forEach(x => io.out((f.c ? String(x.n).padStart(7) + ' ' : '') + x.l + '\n'));
};
CMDS.cut = (sh, args, io) => {
  const { f, rest } = parseOpts(args, 'dfc'); let txt = ''; let code = 0;
  if (f.f === undefined && f.c === undefined) { E(io, 'cut: you must specify a list of bytes, characters, or fields'); return 1; }
  if (!rest.length) txt = io.stdin; else rest.forEach(p => { const d = sh.readF(p, 'cut', io); if (d === null) code = 1; else txt += d; });
  const spec = String(f.f !== undefined ? f.f : f.c); const sel = n => spec.split(',').some(r => { const m = /^(\d*)-?(\d*)$/.exec(r); if (!m) return false; if (!r.includes('-')) return n === +r; const a = m[1] ? +m[1] : 1, b = m[2] ? +m[2] : Infinity; return n >= a && n <= b; });
  const d = f.d === undefined ? '\t' : f.d;
  lines(txt).forEach(l => {
    if (f.c !== undefined) io.out([...l].filter((_, i) => sel(i + 1)).join('') + '\n');
    else if (!l.includes(d)) { if (!f.s) io.out(l + '\n'); }
    else io.out(l.split(d).filter((_, i) => sel(i + 1)).join(d) + '\n');
  });
  return code;
};
const bre = (p, ere) => {
  if (ere) return p.replace(/\\</g, '\\b').replace(/\\>/g, '\\b');
  let o = ''; for (let i = 0; i < p.length; i++) { const c = p[i]; if (c === '\\') { const n = p[++i]; if ('()|+?{}'.includes(n)) o += n; else if (n === '<' || n === '>') o += '\\b'; else o += '\\' + n; } else if ('()|+?{}'.includes(c)) o += '\\' + c; else o += c; }
  return o;
};
CMDS.grep = (sh, args, io) => {
  const { f, rest } = parseOpts(args, 'eABC'); let pat = f.e !== undefined ? f.e : rest.shift();
  if (pat === undefined) { E(io, 'Usage: grep [OPTION]... PATTERNS [FILE]...'); return 2; }
  let src = f.F ? pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : bre(pat, f.E);
  if (f.w) src = '\\b(?:' + src + ')\\b';
  let re; try { re = new RegExp(src, f.i ? 'i' : ''); } catch (e) { E(io, 'grep: Invalid regular expression'); return 2; }
  const reG = new RegExp(src, f.i ? 'gi' : 'g'); let matched = false, code = 0;
  const files = []; const rec = f.r || f.R;
  const expand = (p, disp) => { const n = sh.node(p); if (!n) { E(io, `grep: ${disp}: No such file or directory`); code = 2; return; } if (n.t === 'd') { if (!rec) { E(io, `grep: ${disp}: Is a directory`); return; } Object.keys(n.c).sort().forEach(k => expand(p.replace(/\/$/, '') + '/' + k, disp.replace(/\/$/, '') + '/' + k)); } else files.push({ p, disp }); };
  if (rest.length) rest.forEach(p => expand(p, p)); else if (rec) expand('.', '.'); else files.push({ p: null, disp: '(standard input)' });
  const multi = (rest.length > 1 || (rec && (rest.length === 0 || sh.node(rest[0]).t === 'd'))) && !f.h;
  files.forEach(fl => {
    const txt = fl.p === null ? io.stdin : sh.readF(fl.p, 'grep', io); if (txt === null) { code = 2; return; }
    let c = 0; const L = lines(txt);
    L.forEach((l, i) => { const hit = re.test(l); if (hit !== !!f.v) { c++; matched = true; if (!f.c && !f.l) { const pre = (multi ? fl.disp + ':' : '') + (f.n ? (i + 1) + ':' : ''); if (f.o && !f.v) (l.match(reG) || []).forEach(m => io.out(pre + m + '\n')); else io.out(pre + l + '\n'); } } });
    if (f.c) io.out((multi ? fl.disp + ':' : '') + c + '\n'); if (f.l && c) io.out(fl.disp + '\n');
  });
  return code || (matched ? 0 : 1);
};
CMDS.egrep = (sh, a, io) => CMDS.grep(sh, ['-E', ...a], io);
CMDS.fgrep = (sh, a, io) => CMDS.grep(sh, ['-F', ...a], io);
CMDS.tr = (sh, args, io) => {
  const { f, rest } = parseOpts(args, ''); const ex = s => s.replace(/\[:upper:\]/g, 'A-Z').replace(/\[:lower:\]/g, 'a-z').replace(/\[:digit:\]/g, '0-9').replace(/\[:space:\]/g, ' \t\n').replace(/(.)-(.)/g, (m, a, b) => { let r = ''; for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++) r += String.fromCharCode(c); return r; });
  const A = ex(rest[0] || ''), B = ex(rest[1] || ''); let o = '';
  for (const ch of io.stdin) { const i = A.indexOf(ch); if (f.d) { if (i < 0) o += ch; } else if (i >= 0 && B) o += B[Math.min(i, B.length - 1)]; else o += ch; }
  io.out(o);
};
CMDS.tee = (sh, args, io) => { const { f, rest } = parseOpts(args, ''); io.out(io.stdin); rest.forEach(p => sh.writeF(p, io.stdin, !!f.a, io, 'tee')); };
CMDS.xargs = (sh, args, io) => { const toks = io.stdin.split(/\s+/).filter(Boolean); const cmd = args.length ? args : ['echo']; return sh.runBuiltin(cmd[0], [...cmd.slice(1), ...toks], io); };
CMDS.find = (sh, args, io) => {
  const paths = []; let i = 0; while (i < args.length && !/^(-|!|\()/.test(args[i])) paths.push(args[i++]); if (!paths.length) paths.push('.');
  const preds = []; let maxd = Infinity, mind = 0, doDelete = false, exec = null;
  for (; i < args.length; i++) {
    const a = args[i];
    if (a === '-name' || a === '-iname') { const re = globToRe([...args[++i]].map(c => ({ c, lit: false }))); const ic = a === '-iname'; preds.push((n, nm) => ic ? new RegExp(re.source, 'i').test(nm) : re.test(nm)); }
    else if (a === '-type') { const t = args[++i]; preds.push(n => n.t === t); }
    else if (a === '-user') { const u = args[++i]; preds.push(n => n.o === u); }
    else if (a === '-group') { const u = args[++i]; preds.push(n => n.g === u); }
    else if (a === '-perm') { const m = parseInt(args[++i], 8); preds.push(n => (n.m & 0o7777) === m); }
    else if (a === '-empty') preds.push(n => n.t === 'd' ? !Object.keys(n.c).length : n.d.length === 0);
    else if (a === '-size') { const m = /^([+-]?)(\d+)([kMc]?)$/.exec(args[++i]); if (m) { const mult = m[3] === 'k' ? 1024 : m[3] === 'M' ? 1048576 : m[3] === 'c' ? 1 : 512; preds.push(n => { if (n.t !== 'f') return false; const sz = n.d.length; const u = m[3] === 'c' ? sz : Math.ceil(sz / mult); return m[1] === '+' ? u > +m[2] : m[1] === '-' ? u < +m[2] : u === +m[2]; }); } }
    else if (a === '-maxdepth') maxd = +args[++i]; else if (a === '-mindepth') mind = +args[++i];
    else if (a === '-delete') doDelete = true; else if (a === '-print') { }
    else if (a === '-exec') { exec = []; i++; while (i < args.length && args[i] !== ';' && args[i] !== '+') exec.push(args[i++]); }
    else { E(io, `find: unknown predicate \`${a}'`); return 1; }
  }
  let code = 0; const res = [];
  const walk = (p, n, depth) => {
    const nm = p === '.' ? '.' : p.split('/').pop();
    if (depth >= mind && preds.every(fn => fn(n, nm))) res.push(p);
    if (n.t === 'd' && depth < maxd) Object.keys(n.c).sort().forEach(k => walk(p.replace(/\/$/, '') + '/' + k, n.c[k], depth + 1));
  };
  paths.forEach(p => { const n = sh.node(p); if (!n) { E(io, `find: '${p}': No such file or directory`); code = 1; } else walk(p, n, 0); });
  if (exec) res.forEach(p => sh.runBuiltin(exec[0], exec.slice(1).map(x => x === '{}' ? p : x), io));
  else if (doDelete) res.reverse().forEach(p => { const { dir, name } = sh.parentOf(p); if (dir) delete dir.c[name]; });
  else res.forEach(p => io.out(p + '\n'));
  return code;
};
CMDS.du = (sh, args, io) => {
  const { f, rest } = parseOpts(args, ''); const sz = n => n.t === 'f' ? Math.max(4096, Math.ceil(n.d.length / 4096) * 4096) : 4096 + Object.values(n.c).reduce((s, c) => s + sz(c), 0);
  const fm = b => f.h ? human(b) : String(Math.ceil(b / 1024)); const tg = rest.length ? rest : ['.']; let code = 0;
  const walk = (p, n) => { if (n.t === 'd') Object.keys(n.c).sort().forEach(k => { if (n.c[k].t === 'd') walk(p + '/' + k, n.c[k]); }); io.out(fm(sz(n)) + '\t' + p + '\n'); };
  tg.forEach(p => { const n = sh.node(p); if (!n) { E(io, `du: cannot access '${p}': No such file or directory`); code = 1; } else if (f.s || n.t === 'f') io.out(fm(sz(n)) + '\t' + p + '\n'); else walk(p, n); });
  return code;
};
CMDS.stat = (sh, a, io) => { const n = sh.node(a[0] || ''); if (!n) { E(io, `stat: cannot statx '${a[0]}': No such file or directory`); return 1; } io.out(`  File: ${a[0]}\n  Size: ${n.t === 'f' ? n.d.length : 4096}\nAccess: (${'0' + (n.m & 0o7777).toString(8)}/${permStr(n)})  Uid: ${n.o}  Gid: ${n.g}\n`); };

/* chmod / chown / chgrp */
function applyMode(n, spec, umask) {
  if (/^[0-7]{1,4}$/.test(spec)) return parseInt(spec, 8);
  let m = n.m & 0o7777; const isDir = n.t === 'd';
  for (const clause of spec.split(',')) {
    const r = /^([ugoa]*)([-+=])([rwxXst]*)$/.exec(clause); if (!r) return null;
    let who = r[1] || ''; const noWho = !who; if (!who || who.includes('a')) who = 'ugo';
    let bits = 0; for (const ch of r[3]) bits |= ch === 'r' ? 4 : ch === 'w' ? 2 : ch === 'x' ? 1 : ch === 'X' ? ((isDir || (m & 0o111)) ? 1 : 0) : 0;
    let mask = 0, spBits = 0;
    if (who.includes('u')) { mask |= bits << 6; if (r[3].includes('s')) spBits |= 0o4000; }
    if (who.includes('g')) { mask |= bits << 3; if (r[3].includes('s')) spBits |= 0o2000; }
    if (who.includes('o')) { mask |= bits; }
    if (r[3].includes('t')) spBits |= 0o1000;
    if (noWho) mask &= ~umask;
    if (r[2] === '+') m |= mask | spBits; else if (r[2] === '-') m &= ~(mask | spBits);
    else { let clr = 0; if (who.includes('u')) clr |= 0o700; if (who.includes('g')) clr |= 0o070; if (who.includes('o')) clr |= 0o007; m = (m & ~clr) | mask | spBits; }
  }
  return m;
}
CMDS.chmod = (sh, args, io) => {
  let rec = false; const rest = []; args.forEach(a => { if (/^-[Rr]+$/.test(a) || a === '--recursive') rec = true; else rest.push(a); });
  if (rest.length < 2) { E(io, rest.length ? `chmod: missing operand after '${rest[0]}'` : 'chmod: missing operand'); return 1; }
  const spec = rest[0]; let code = 0;
  const go = (p, n, top) => {
    if (sh.user !== 'root' && n.o !== sh.user) { E(io, `chmod: changing permissions of '${p}': Operation not permitted`); code = 1; return; }
    const m = applyMode(n, spec, sh.umask); if (m === null) { E(io, `chmod: invalid mode: '${spec}'`); code = 1; return; }
    n.m = m; if (rec && n.t === 'd') Object.keys(n.c).forEach(k => go(p + '/' + k, n.c[k]));
  };
  if (applyMode({ m: 0, t: 'f' }, spec, 0) === null) { E(io, `chmod: invalid mode: '${spec}'`); return 1; }
  rest.slice(1).forEach(p => { const n = sh.node(p); if (!n) { E(io, `chmod: cannot access '${p}': No such file or directory`); code = 1; } else go(p, n, true); });
  return code;
};
const chownLike = (isGrp) => (sh, args, io) => {
  const name = isGrp ? 'chgrp' : 'chown'; const { f, rest } = parseOpts(args, ''); const rec = f.R || f.r;
  if (rest.length < 2) { E(io, `${name}: missing operand`); return 1; }
  let u = null, g = null; const spec = rest[0];
  if (isGrp) g = spec; else { const i = spec.indexOf(':'); if (i < 0) u = spec; else { u = spec.slice(0, i) || null; g = spec.slice(i + 1) || null; } }
  if (u && !sh.userInfo(u)) { E(io, `${name}: invalid user: '${spec}'`); return 1; }
  if (g && !sh.groupsList().some(x => x.name === g)) { E(io, `${name}: invalid group: '${spec}'`); return 1; }
  let code = 0;
  const go = (p, n) => {
    const ok = sh.user === 'root' || (!u && n.o === sh.user && sh.userGroups(sh.user).has(g));
    if (!ok) { E(io, `${name}: changing ${isGrp ? 'group' : 'ownership'} of '${p}': Operation not permitted`); code = 1; return; }
    if (u) n.o = u; if (g) n.g = g; if (rec && n.t === 'd') Object.keys(n.c).forEach(k => go(p + '/' + k, n.c[k]));
  };
  rest.slice(1).forEach(p => { const n = sh.node(p); if (!n) { E(io, `${name}: cannot access '${p}': No such file or directory`); code = 1; } else go(p, n); });
  return code;
};
CMDS.chown = chownLike(false); CMDS.chgrp = chownLike(true);

/* utilisateurs & groupes */
const rootOnly = (sh, io, n) => { if (sh.user !== 'root') { E(io, `${n}: Permission denied.`); return false; } return true; };
const saveDb = (sh, g, p, ls) => { sh.fs.root.c.etc.c[p].d = ls.join('\n') + '\n'; };
const setGroups = (sh, groups) => { sh.fs.root.c.etc.c.group.d = groups.map(g => `${g.name}:x:${g.gid}:${g.members.join(',')}`).join('\n') + '\n'; };
CMDS.groupadd = (sh, args, io) => {
  if (!rootOnly(sh, io, 'groupadd')) return 1; const { rest } = parseOpts(args, 'g'); const n = rest[0];
  if (!n) { E(io, 'Usage: groupadd [options] GROUP'); return 2; }
  const gs = sh.groupsList(); if (gs.some(g => g.name === n)) { E(io, `groupadd: group '${n}' already exists`); return 9; }
  const gid = Math.max(999, ...gs.filter(g => g.gid < 60000).map(g => g.gid)) + 1; gs.push({ name: n, gid, members: [] }); setGroups(sh, gs);
};
CMDS.groupdel = (sh, args, io) => { if (!rootOnly(sh, io, 'groupdel')) return 1; const gs = sh.groupsList(); if (!gs.some(g => g.name === args[0])) { E(io, `groupdel: group '${args[0]}' does not exist`); return 6; } setGroups(sh, gs.filter(g => g.name !== args[0])); };
CMDS.useradd = (sh, args, io) => {
  if (!rootOnly(sh, io, 'useradd')) return 1; const { f, rest } = parseOpts(args, 'gGsdcu'); const n = rest[0];
  if (!n) { E(io, 'Usage: useradd [options] LOGIN'); return 2; }
  if (sh.userInfo(n)) { E(io, `useradd: user '${n}' already exists`); return 9; }
  const us = sh.users(), gs = sh.groupsList();
  const uid = Math.max(999, ...us.filter(u => u.uid < 60000).map(u => u.uid)) + 1; let gid;
  if (f.g) { const g = gs.find(x => x.name === f.g || String(x.gid) === f.g); if (!g) { E(io, `useradd: group '${f.g}' does not exist`); return 6; } gid = g.gid; }
  else { gid = Math.max(999, ...gs.filter(g => g.gid < 60000).map(g => g.gid)) + 1; gs.push({ name: n, gid, members: [] }); }
  if (f.G) for (const gn of f.G.split(',')) { const g = gs.find(x => x.name === gn); if (!g) { E(io, `useradd: group '${gn}' does not exist`); return 6; } g.members.push(n); }
  setGroups(sh, gs);
  const home = f.d || '/home/' + n; const pw = sh.fs.root.c.etc.c.passwd; pw.d += `${n}:x:${uid}:${gid}:${f.c || ''}:${home}:${f.s || '/bin/sh'}\n`;
  sh.fs.root.c.etc.c.shadow.d += `${n}:!:20442:0:99999:7:::\n`;
  if (f.m) { const g = gs.find(x => x.gid === gid); sh.mkp(home, n, g ? g.name : n, 0o755); }
};
CMDS.adduser = (sh, args, io) => { const n = args.filter(x => x[0] !== '-')[0]; const r = CMDS.useradd(sh, ['-m', '-s', '/bin/bash', n || ''], io); if (!r) io.out(`Adding user \`${n}' ...\nDone.\n`); return r; };
CMDS.userdel = (sh, args, io) => {
  if (!rootOnly(sh, io, 'userdel')) return 1; const { f, rest } = parseOpts(args, ''); const n = rest[0]; const u = sh.userInfo(n);
  if (!u) { E(io, `userdel: user '${n}' does not exist`); return 6; }
  saveDb(sh, 0, 'passwd', lines(sh.fs.root.c.etc.c.passwd.d).filter(l => l.split(':')[0] !== n));
  saveDb(sh, 0, 'shadow', lines(sh.fs.root.c.etc.c.shadow.d).filter(l => l.split(':')[0] !== n));
  let gs = sh.groupsList(); gs = gs.filter(g => !(g.name === n && g.gid === u.gid && !g.members.length)); gs.forEach(g => g.members = g.members.filter(m => m !== n)); setGroups(sh, gs);
  if (f.r) { const { dir, name } = sh.parentOf(u.home); if (dir && dir.c[name]) delete dir.c[name]; }
};
CMDS.usermod = (sh, args, io) => {
  if (!rootOnly(sh, io, 'usermod')) return 1; const { f, rest } = parseOpts(args, 'GgsdlLc'); const n = rest[0];
  if (!n) { E(io, 'Usage: usermod [options] LOGIN'); return 2; } if (!sh.userInfo(n)) { E(io, `usermod: user '${n}' does not exist`); return 6; }
  let gs = sh.groupsList();
  if (f.G) {
    const names = f.G.split(',').filter(Boolean); for (const gn of names) if (!gs.some(g => g.name === gn)) { E(io, `usermod: group '${gn}' does not exist`); return 6; }
    gs.forEach(g => { const has = g.members.includes(n); if (names.includes(g.name)) { if (!has) g.members.push(n); } else if (!f.a && has) g.members = g.members.filter(m => m !== n); }); setGroups(sh, gs);
  }
  const edit = fn => { sh.fs.root.c.etc.c.passwd.d = lines(sh.fs.root.c.etc.c.passwd.d).map(l => { const p = l.split(':'); if (p[0] === n) fn(p); return p.join(':'); }).join('\n') + '\n'; };
  if (f.s) edit(p => p[6] = f.s); if (f.d) edit(p => p[5] = f.d); if (f.c) edit(p => p[4] = f.c);
  if (f.g) { const g = gs.find(x => x.name === f.g); if (!g) { E(io, `usermod: group '${f.g}' does not exist`); return 6; } edit(p => p[3] = String(g.gid)); }
};
CMDS.passwd = (sh, args, io) => { const t = args[0] || sh.user; if (sh.user !== 'root' && t !== sh.user) { E(io, `passwd: You may not view or modify password information for ${t}.`); return 1; } if (!sh.userInfo(t)) { E(io, `passwd: user '${t}' does not exist`); return 1; } io.out('passwd: password updated successfully\n'); };
CMDS.id = (sh, args, io) => {
  const u = args[0] || sh.user; const i = sh.userInfo(u); if (!i) { E(io, `id: '${u}': no such user`); return 1; }
  const gs = sh.groupsList(); const mine = [...gs.filter(g => g.gid === i.gid), ...gs.filter(g => g.gid !== i.gid && g.members.includes(u))];
  io.out(`uid=${i.uid}(${u}) gid=${i.gid}(${sh.groupOfUser(u)}) groups=${mine.map(g => `${g.gid}(${g.name})`).join(',')}\n`);
};
CMDS.groups = (sh, args, io) => { const u = args[0] || sh.user; const s = sh.userGroups(u); io.out([...s].join(' ') + '\n'); };
CMDS.sudo = (sh, args, io) => {
  if (!args.length) { E(io, 'usage: sudo command'); return 1; }
  if (sh.user !== 'root' && !sh.userGroups(sh.user).has('sudo')) { E(io, `${sh.user} is not in the sudoers file.`); return 1; }
  const prev = sh.user; sh.user = 'root'; try { return sh.runBuiltin(args[0], args.slice(1), io); } finally { sh.user = prev; }
};
CMDS.su = (sh, args, io) => {
  const t = args.filter(x => x[0] !== '-')[0] || 'root'; const i = sh.userInfo(t); if (!i) { E(io, `su: user ${t} does not exist`); return 1; }
  sh.ustack.push({ user: sh.user, cwd: sh.cwd }); sh.user = t; sh.cwd = i.home; sh.vars.USER = t;
};
/* processus */
CMDS.ps = (sh, args, io) => {
  const pid = sh.nextPid++; const all = [...sh.procs, { pid, user: sh.user, cmd: 'ps ' + args.join(' ') }]; const a = args.join(' ');
  if (/aux|-ef|-e|-A|ax/.test(a)) {
    if (/-ef/.test(a)) { io.out('UID          PID    PPID  C STIME TTY          TIME CMD\n'); all.forEach(p => io.out(`${p.user.padEnd(8)}${String(p.pid).padStart(8)}${String(p.pid === 1 ? 0 : 1000).padStart(8)}  0 21:00 ?        00:00:00 ${p.cmd}\n`)); }
    else { io.out('USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\n'); all.forEach(p => io.out(`${p.user.padEnd(8)}${String(p.pid).padStart(7)}  0.0  0.1  10000  2000 ?        S    21:00   0:00 ${p.cmd}\n`)); }
  } else { io.out('    PID TTY          TIME CMD\n'); all.filter(p => p.user === sh.user && p.pid !== 1).forEach(p => io.out(`${String(p.pid).padStart(7)} pts/0    00:00:00 ${p.cmd.replace(/^-/, '')}\n`)); }
  sh.nextPid--; sh.nextPid++;
};
CMDS.jobs = (sh, a, io) => { sh.jobs.forEach((j, i) => io.out(`[${j.n}]${i === sh.jobs.length - 1 ? '+' : ' '}  Running                 ${j.text}\n`)); };
const killProc = (sh, p, io) => { if (sh.user !== 'root' && p.user !== sh.user) { E(io, `bash: kill: (${p.pid}) - Operation not permitted`); return 1; } sh.procs = sh.procs.filter(x => x.pid !== p.pid); sh.jobs = sh.jobs.filter(j => j.pid !== p.pid); };
CMDS.kill = (sh, args, io) => {
  const t = args.filter(x => !/^-\d+$|^-[A-Z]+$|^-s$/.test(x)); let code = 0; if (!t.length) { E(io, 'kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]'); return 2; }
  t.forEach(x => { let p; if (x[0] === '%') { const j = sh.jobs.find(j => j.n === +x.slice(1)); p = j && sh.procs.find(q => q.pid === j.pid); if (!p) { E(io, `bash: kill: ${x}: no such job`); code = 1; return; } } else { p = sh.procs.find(q => q.pid === +x); if (!p) { E(io, `bash: kill: (${x}) - No such process`); code = 1; return; } } if (killProc(sh, p, io)) code = 1; });
  return code;
};
CMDS.killall = CMDS.pkill = (sh, args, io) => { const n = args.filter(x => x[0] !== '-')[0]; const ps = sh.procs.filter(p => p.cmd.split(' ')[0].replace(/^-/, '') === n); if (!ps.length) { E(io, `${n}: no process found`); return 1; } ps.forEach(p => killProc(sh, p, io)); };
CMDS.pgrep = (sh, args, io) => { const n = args.filter(x => x[0] !== '-')[0]; const ps = sh.procs.filter(p => p.cmd.split(' ')[0] === n); ps.forEach(p => io.out(p.pid + '\n')); return ps.length ? 0 : 1; };
/* shells et éditeurs */
CMDS.bash = CMDS.sh = (sh, args, io) => {
  if (args[0] === '-c') return sh.sub(() => { try { return sh.runString(args[1] || '', io); } catch (e) { if (e instanceof ExitSignal) return e.code; throw e; } });
  const p = args[0]; if (!p) return 0; const n = sh.node(p);
  if (!n) { E(io, `bash: ${p}: No such file or directory`); return 127; } if (n.t === 'd') { E(io, `bash: ${p}: Is a directory`); return 126; }
  if (!sh.can(n, 4)) { E(io, `bash: ${p}: Permission denied`); return 126; }
  return sh.runScript(n.d, args, io);
};
CMDS.source = CMDS['.'] = (sh, args, io) => { const d = sh.readF(args[0] || '', 'bash', io); if (d === null) return 1; try { return sh.runString(d, io); } catch (e) { if (e instanceof ExitSignal) return e.code; throw e; } };
CMDS.nano = CMDS.vi = CMDS.vim = (sh, args, io) => {
  const p = args.filter(x => x[0] !== '-')[0]; if (!p) { E(io, 'Usage: nano fichier'); return 1; }
  const n = sh.node(p); if (n && n.t === 'd') { E(io, `nano: ${p}: Is a directory`); return 1; }
  if (n && !sh.can(n, 4)) { E(io, `nano: ${p}: Permission denied`); return 1; }
  if (sh.editor) sh.editor(sh.abs(p), n ? n.d : '', p); else E(io, 'nano: éditeur indisponible');
};

G.LinuxLab = { Shell, baseFS, HOME, lines, permStr };
})(typeof window !== 'undefined' ? window : globalThis);
