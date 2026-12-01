// Builds /huong-dan/cong-thuc-cfa-cap-3/ (Vietnamese) and its en/ page from formulas.md and text.js,
// then puts the page's card on /cfa/ and in the CFA section of both homepages. Safe to re-run.
// usage (from the repository root): node tools/cfa-formulas/build.js      (needs the npm package `katex`)
const fs = require('fs');
const path = require('path');
const katex = require('katex');
const { T, FIGS, FLOWS, MAP, SLUG, DATE } = require('./text.js');
const game = require('./game.js');
let rowId = 0;

const ROOT = path.resolve(__dirname, '..', '..');
const OUT = path.join(ROOT, 'huong-dan', SLUG);
const cap = s => s[0].toUpperCase() + s.slice(1);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const math = (tex, display) => katex.renderToString(tex, { displayMode: !!display, throwOnError: true, output: 'html', strict: 'error' });

// ---------- read formulas.md ----------
function cells(line) {
  const res = []; let cur = '', m = false;
  const s = line.trim().slice(1, -1);
  for (let j = 0; j < s.length; j++) {
    const ch = s[j];
    if (ch === '\\' && s[j + 1] === '|') { cur += '|'; j++; continue; }
    if (ch === '$') m = !m;
    if (ch === '|' && !m) { res.push(cur.trim()); cur = ''; } else cur += ch;
  }
  res.push(cur.trim());
  return res;
}
const books = [];
let book = null, chap = null, table = null;
for (const raw of fs.readFileSync(path.join(__dirname, 'formulas.md'), 'utf8').split('\n')) {
  const line = raw.trim();
  let m;
  if ((m = line.match(/^# Book (\d+) — (.+)$/))) { book = { n: +m[1], title: m[2], id: 'b' + m[1], chapters: [], blocks: [] }; books.push(book); chap = null; table = null; }
  else if ((m = line.match(/^## Chapter (\d+) · (.+)$/))) { chap = { n: +m[1], title: m[2], id: book.id + 'c' + m[1], blocks: [] }; book.chapters.push(chap); table = null; }
  else if ((m = line.match(/^@note (\S+)$/))) { (chap || book).blocks.push({ note: m[1] }); table = null; }
  else if (line.startsWith('|')) {
    const c = cells(line);
    if (!table) { table = { head: c, rows: [] }; (chap || book).blocks.push({ table }); }
    else if (!c.every(x => /^-+$/.test(x))) { if (c.length !== table.head.length) throw new Error('ragged row: ' + line); table.rows.push(c); }
  } else if (!line) table = null;
  else throw new Error('unexpected line in formulas.md: ' + line);
}
// one sentence per formula (why.md), keyed by chapter and formula name
const WHY = new Map(); const used = new Set();
{ let sec = null;
  for (const raw of fs.readFileSync(path.join(__dirname, 'why.md'), 'utf8').split('\n')) {
    const line = raw.trim(); let m;
    if ((m = line.match(/^## (\S+)$/))) sec = m[1];
    else if (sec && (m = line.match(/^(.+?) :: (.+)$/))) {
      const k = sec + '|' + m[1]; if (WHY.has(k)) throw new Error('why.md repeats ' + k);
      if (!/[.]$/.test(m[2])) throw new Error('why.md: not a full sentence: ' + k);
      WHY.set(k, m[2]);
    }
  }
}
// what each symbol stands for (sym.md), same keys; '-' = the expression is already in words
const SYM = new Map(); const usedSym = new Set();
{ let sec = null;
  for (const raw of fs.readFileSync(path.join(__dirname, 'sym.md'), 'utf8').split('\n')) {
    const line = raw.trim(); let m;
    if ((m = line.match(/^## (\S+)$/))) sec = m[1];
    else if (sec && (m = line.match(/^(.+?) :: (.+)$/))) {
      const k = sec + '|' + m[1]; if (SYM.has(k)) throw new Error('sym.md repeats ' + k);
      if (m[2].includes('|')) throw new Error('sym.md: no pipe characters: ' + k);
      SYM.set(k, m[2]);
    }
  }
}
function sym(secId, name, expr) {
  const k = secId + '|' + name.replace(/\$/g, '');
  if (!SYM.has(k)) { if (expr.includes('$')) throw new Error('no symbols in sym.md for ' + k); return ''; }
  usedSym.add(k); return SYM.get(k) === '-' ? '' : SYM.get(k);
}
function why(secId, t, name) {
  const k = secId + '|' + name.replace(/\$/g, '') + (t.head[0] === 'Position' ? ' (Greeks)' : '');
  if (!WHY.has(k)) throw new Error('no sentence in why.md for ' + k);
  used.add(k); return WHY.get(k);
}
for (const f of FLOWS) {
  const svg = fs.readFileSync(path.join(OUT, 'so-do', `flow-${f.id}.svg`), 'utf8').match(/viewBox="0 0 (\d+) (\d+)"/);
  f.w = +svg[1]; f.h = +svg[2];
}
const nRows = books.reduce((a, b) => a + [b, ...b.chapters].reduce((x, s) => x + s.blocks.reduce((y, k) => y + (k.table && k.table.head[0] === 'Formula' ? k.table.rows.length : 0), 0), 0), 0);
for (const f of FIGS) if (!books.some(b => b.id === f.at || b.chapters.some(c => c.id === f.at))) throw new Error('diagram has no home: ' + f.id);

// ---------- pieces ----------
function cell(s) {            // text with $inline math$
  return s.split('$').map((part, i) => (i % 2 ? math(part) : esc(part))).join('');
}
function plain(s) { return s.replace(/\$/g, '').replace(/\\[a-zA-Z]+|[{}^_\\]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(); }
function tableHtml(t, L, ctx, secId) {
  const formulas = t.head[0] === 'Formula';
  const th = t.head.map(h => `<th>${esc(L.th[h] || h)}</th>`).join('') + `<th>${formulas ? L.why : L.use}</th>`;
  const legend = r => { const s = formulas ? sym(secId, r[0], r[1]) : ''; return s ? `<div class="sym"><b>${L.where}:</b> ${cell(s)}</div>` : ''; };
  const rows = t.rows.map(r => `<tr${formulas ? ` id="f${++rowId}"` : ''} data-k="${esc(plain(r[0]) + ' ' + ctx)}">` + r.map((x, i) => `<td${i ? ' class="x"' : ''}>${cell(x)}${i === 1 ? legend(r) : ''}</td>`).join('') + `<td class="y">${esc(why(secId, t, r[0]))}</td></tr>`).join('\n');
  let note = '';
  if (!formulas) { const k = secId + '|@' + t.head[0]; if (!SYM.has(k)) throw new Error('no table note in sym.md for ' + k); usedSym.add(k); note = `<p class="sym tnote"><b>${L.where}:</b> ${cell(SYM.get(k))}</p>`; }
  return `<div class="tablewrap"><table class="fm${formulas ? ' two' : ''}"><thead><tr>${th}</tr></thead><tbody>\n${rows}\n</tbody></table>${note}</div>`;
}
function figHtml(f, L, up) {
  const tex = f.tex.map(x => `<div class="fx-f">${math(x, true)}</div>`).join('');
  return `<figure class="fx" id="fig-${f.id}" data-k="${esc(f.keys)}"><p class="fx-t">${esc(f.title[L.lang])}</p>${tex}` +
    `<div class="scroll"><a href="${up}so-do/${f.id}.svg"><img src="${up}so-do/${f.id}.svg" width="${f.w}" height="${f.h}" alt="${esc(f.title[L.lang])}"></a></div>` +
    `<figcaption><b>${L.readH}:</b> ${f.read[L.lang]}</figcaption></figure>`;
}
function flowHtml(f, L, up) {
  return `<figure class="fx flow" id="flow-${f.id}"><p class="fx-t"><span class="fx-k">${L.flowH}</span>${esc(f.title[L.lang])}</p>` +
    `<div class="scroll"><a href="${up}so-do/flow-${f.id}.svg"><img src="${up}so-do/flow-${f.id}.svg" width="${f.w}" height="${f.h}" alt="${esc(f.title[L.lang])}"></a></div>` +
    `<figcaption><b>${L.readH}:</b> ${esc(f.read[L.lang])}</figcaption></figure>`;
}
function sectionBody(s, L, up, ctx) {
  let h = FLOWS.filter(f => f.at === s.id).map(f => flowHtml(f, L, up)).join('\n');
  h += s.blocks.map(b => (b.table ? tableHtml(b.table, L, ctx, s.id) : `<p class="note">${L.notes[b.note]}</p>`)).join('\n');
  for (const f of FIGS) if (f.at === s.id) h += '\n' + figHtml(f, L, up);
  return h;
}

const CSS = `
.find{position:sticky;top:0;z-index:3;background:var(--page);padding:10px 0 8px;margin:22px 0 0;border-bottom:1px solid var(--grid)}
.find label{display:block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text-muted);margin-bottom:4px}
.find input{width:100%;max-width:560px;font:inherit;font-size:16px;padding:9px 12px;border:1px solid var(--baseline);border-radius:10px;background:var(--surface-1);color:var(--text-primary)}
.find input:focus{outline:2px solid var(--series-1);outline-offset:1px}
.find .qn{font-size:13px;color:var(--text-muted);margin:5px 0 0;min-height:18px}
.toc{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;margin:18px 0 0}
.toc div{border:1px solid var(--border);border-radius:12px;background:var(--surface-1);padding:12px 16px}
.toc b a{color:var(--text-primary)}
.toc ol{margin:6px 0 0;padding-left:20px;font-size:13.5px;line-height:1.45}.toc li{margin:3px 0}
h2 .gloss{display:block;font-size:15px;font-weight:400;color:var(--text-muted);letter-spacing:0;margin-top:2px}
section.bk>h2,section.ch>h3,table.fm tr[id],#flashcards{scroll-margin-top:110px}
table.fm tr:target td{background:color-mix(in srgb,var(--series-1) 9%,transparent)}
table.fm td:first-child{width:19%}
table.fm.two td.x{width:36%}
.sym{font-size:12.5px;line-height:1.5;color:var(--text-muted);margin-top:6px;max-width:none}
.sym b{font-weight:600;color:var(--text-secondary)}
.sym .katex{font-size:1.05em!important;color:var(--text-secondary)}
.sym.tnote{margin:0;padding:9px 14px 11px;border-top:1px solid var(--grid)}
table.fm td.y{font-size:13.5px;line-height:1.5;color:var(--text-secondary);min-width:220px}
figure.fx.flow{max-width:880px}
figure.fx.flow img{padding:10px 14px 4px}
figure.fx .fx-k{display:block;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#52514e;margin-bottom:2px}
table.fm td.x{color:var(--text-primary)}
table.fm .katex{font-size:1.1em}
[hidden]{display:none!important}
.note{color:var(--text-secondary);font-size:15px}
figure.fx{margin:22px 0 30px;max-width:780px;border:1px solid var(--border);border-radius:12px;overflow:hidden;background:#fff;color:#191919}
figure.fx .fx-t{margin:0;padding:12px 18px 0;font-size:15px;font-weight:700;max-width:none}
figure.fx .fx-f{padding:4px 14px 0;overflow-x:auto;overflow-y:hidden;font-size:15.5px}
figure.fx .fx-f .katex-display{margin:.6em 0}
figure.fx img{width:100%;border:0;border-radius:0;margin:6px 0 0;background:#fff}
figure.fx figcaption{padding:10px 18px 12px;font-size:14px;line-height:1.55;color:var(--text-secondary);background:var(--surface-1);border-top:1px solid var(--border)}
figure.fx figcaption b{color:var(--text-primary)}
figure.fx.map{max-width:none}
figure.fx .scroll{overflow-x:auto}
figure.fx.map img{min-width:900px}
body.filtering figure.fx,body.filtering .note,body.filtering .toc,body.filtering .after{display:none}
@media (max-width:640px){
  figure.fx:not(.map) img{min-width:540px}
  figure.fx.flow img{min-width:720px}
  table.fm.two td.y{margin-top:5px;min-width:0}
  table.fm.two thead{display:none}
  table.fm.two tr{display:block;padding:9px 14px;border-bottom:1px solid var(--grid)}
  table.fm.two tr:last-child{border-bottom:0}
  table.fm.two td{display:block;padding:0;border:0;width:auto!important}
  table.fm.two td.x{margin-top:4px;overflow-x:auto;overflow-y:hidden;padding-bottom:2px}
}
@media (max-width:820px){.find{position:static}}
@media print{.find{position:static}}
`;

const JS = L => `
(function(){var q=document.getElementById('q'),out=document.getElementById('qn');if(!q)return;
var rows=[].slice.call(document.querySelectorAll('table.fm tbody tr'));
var wraps=[].slice.call(document.querySelectorAll('section.bk .tablewrap'));
var secs=[].slice.call(document.querySelectorAll('section.ch,section.bk'));
function run(){var w=q.value.toLowerCase().trim().split(/\\s+/).filter(Boolean),n=0,on=w.length>0;
rows.forEach(function(r){var k=r.getAttribute('data-k'),ok=w.every(function(x){return k.indexOf(x)>=0});r.hidden=on&&!ok;if(ok)n++;});
document.body.classList.toggle('filtering',on);
wraps.forEach(function(t){t.hidden=on&&!t.querySelector('tbody tr:not([hidden])');});
secs.forEach(function(s){s.hidden=on&&!s.querySelector('tbody tr:not([hidden])');});
out.textContent=!on?'':n?n+' '+(n===1?${JSON.stringify(L.found[0])}:${JSON.stringify(L.found[1])}):${JSON.stringify(L.none)};}
function fit(){[].forEach.call(document.querySelectorAll('.fx-f'),function(e){e.style.fontSize='';var s=15.5;while(e.scrollWidth>e.clientWidth+1&&s>9){s-=0.5;e.style.fontSize=s+'px';}});}
fit();addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
q.addEventListener('input',run);q.addEventListener('keydown',function(e){if(e.key==='Escape'){q.value='';run();}});})();
`;

const ICON = '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" style="vertical-align:-2px"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg>';

function page(lang) {
  rowId = 0;
  const L = T[lang], vi = lang === 'vi';
  const root = vi ? '../../' : '../../../';       // to the site root
  const up = vi ? '' : '../';                      // to the page folder (so-do/, katex/)
  const home = vi ? root : root + 'en/';
  const n = { rows: nRows, figsWord: cap(L.num[FIGS.length + 1]), flowsWord: cap(L.num[FLOWS.length]) };
  const navHref = vi ? [root + 'vi-mo/', root + 'nganh/', root + 'ket-qua-kinh-doanh/', root + 'cfa/']
                     : [home + '#vi-mo', home + '#nganh', home + '#ket-qua-kinh-doanh', home + '#cfa'];
  const nav = L.nav.map((t, i) => `<a href="${navHref[i]}"${i === 3 ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const bookTitle = b => `${b.n} · ${esc(b.title)}`;
  const toc = books.map(b => `<div><b><a href="#${b.id}">${L.book} ${bookTitle(b)}</a></b>` +
    (b.chapters.length ? '<ol>' + b.chapters.map(c => `<li><a href="#${c.id}">${esc(c.title)}</a></li>`).join('') + '</ol>' : '') + '</div>').join('\n');
  const body = books.map(b => {
    const gloss = L.gloss ? `<span class="gloss">${L.gloss[b.n - 1]}</span>` : '';
    const ctx = plain(b.title);
    return `<section class="bk" id="${b.id}" data-t="${L.book} ${b.n} · ${esc(b.title)}"><h2>${bookTitle(b)}${gloss}</h2>\n${sectionBody(b, L, up, ctx)}\n` +
      b.chapters.map(c => `<section class="ch" id="${c.id}" data-t="${esc(b.title)} · ${L.chapter} ${c.n}"><h3>${L.chapter} ${c.n} · ${esc(c.title)}</h3>\n${sectionBody(c, L, up, plain(c.title) + ' ' + ctx)}\n</section>`).join('\n') + '\n</section>';
  }).join('\n');
  const map = `<figure class="fx map" id="fig-${MAP.id}"><p class="fx-t">${esc(MAP.title[lang])}</p><div class="scroll"><img src="${up}so-do/${MAP.id}.svg" width="${MAP.w}" height="${MAP.h}" alt="${esc(MAP.title[lang])}"></div>` +
    `<figcaption><b>${L.readH}:</b> ${MAP.read[lang]} <a href="${up}so-do/${MAP.id}.svg">${L.full}</a></figcaption></figure>`;
  const title = `${L.title} · ${L.site}`;
  const desc = esc(L.dek(n));
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${desc}">
<link rel="stylesheet" href="${root}assets/site.css"><link rel="stylesheet" href="${up}katex/katex.min.css"><script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}</script><script src="${root}assets/site.js" defer></script><style>${CSS}${game.css}</style></head>
<body><header class="topbar"><div class="inner"><a class="brand" href="${home}">${L.site}</a><nav>${nav}</nav><span class="right"><a href="${vi ? 'en/' : '../'}" hreflang="${vi ? 'en' : 'vi'}">${L.other}</a><button class="theme" type="button" aria-label="${L.themeLabel}" title="${L.themeLabel}">${ICON}</button></span></div></header>
<main class="wrap">
<p class="kicker">${L.kicker}</p><h1>${esc(L.title)}</h1><p class="dek">${desc}</p>
<p class="byline">${L.byline}</p>
<div class="points"><h2>${L.pointsH}</h2><ul>${L.points.map(p => `<li>${p}</li>`).join('')}</ul></div>
<p>${L.lead}</p>
<p><a class="playlink" href="#flashcards">${game.strings[lang].kicker}: ${game.strings[lang].h.toLowerCase()} ↓</a></p>
<div class="books">
<div class="find"><label for="q">${L.findLabel}</label><input id="q" type="search" placeholder="${esc(L.findPh)}" autocomplete="off"><p class="qn" id="qn" aria-live="polite"></p></div>
<nav class="toc" aria-label="${L.tocH}">
${toc}
</nav>
${body}
</div>
<div class="after">
<h2 id="map">${books.length + 1} · ${L.mapH}</h2>
${map}
<h2 id="flashcards">${books.length + 2} · ${game.strings[lang].h}</h2>
${game.html(lang, books, L.book)}
<h2>${L.methodH}</h2>
<ul class="srcs">${L.method.map(x => `<li>${x}</li>`).join('')}</ul>
<p class="disclaimer">${L.disclaimer}</p>
</div>
</main>
<footer class="foot"><div class="inner"><p><a href="${home}">${L.site}</a> · ${L.foot}</p></div></footer>
<script>${JS(L)}</script>
<script>${game.js(lang)}</script>
</body></html>
`;
}

fs.mkdirSync(path.join(OUT, 'en'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), page('vi'));
fs.writeFileSync(path.join(OUT, 'en', 'index.html'), page('en'));

// ---------- cards on /cfa/ and both homepages ----------
function card(lang, href) {
  const L = T[lang], n = { rows: nRows, figsWord: cap(L.num[FIGS.length + 1]), flowsWord: cap(L.num[FLOWS.length]) };
  return `<a class="card" href="${href}"><p class="label">${L.kicker}</p><h3>${esc(L.title)}</h3><p class="sum">${esc(L.card(n))}</p><p class="meta">${L.dateShort}</p></a>`;
}
function putCard(file, lang, href, anchor) {
  const p = path.join(ROOT, file);
  let s = fs.readFileSync(p, 'utf8');
  const mine = new RegExp('<a class="card" href="' + href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '">.*?</a>\\n?');
  s = s.replace(mine, '');
  const i = s.indexOf(anchor);
  if (i < 0) throw new Error(file + ': the CFA card list was not found; add the card by hand');
  const j = s.indexOf('<div class="cards">', i);
  if (j < 0 || j - i > 600) throw new Error(file + ': no card list after the CFA heading');
  const k = j + '<div class="cards">'.length;
  s = s.slice(0, k) + '\n' + card(lang, href) + s.slice(k).replace(/^\n?/, '\n');
  fs.writeFileSync(p, s);
}
putCard('index.html', 'vi', `huong-dan/${SLUG}/`, 'id="cfa"');
putCard('en/index.html', 'en', `../huong-dan/${SLUG}/en/`, 'id="cfa"');
putCard('cfa/index.html', 'vi', `../huong-dan/${SLUG}/`, '<h1>CFA</h1>');
{ // the CFA tab says what it holds and counts its guides
  const p = path.join(ROOT, 'cfa/index.html');
  let s = fs.readFileSync(p, 'utf8');
  const intro = 'Ghi chép ôn thi CFA: bảng công thức cấp III theo từng chương, và cơ chế phái sinh bằng hình động, mỗi đoạn kèm câu hỏi, công thức, đáp án và ý nghĩa. Số liệu minh họa.';
  s = s.replace(/(<meta name="description" content=")[^"]*(")/, `$1${intro}$2`).replace(/(<p class="intro">)[^<]*(<\/p>)/, `$1${intro}$2`);
  const count = (s.match(/<a class="card"/g) || []).length;
  const [y, mo, d] = DATE.split('-');
  s = s.replace(/<p>\d+ bài · cập nhật [^<]*<\/p>/, `<p>${count} bài · cập nhật ${d}/${mo}/${y}</p>`);
  fs.writeFileSync(p, s);
}
for (const k of SYM.keys()) if (!usedSym.has(k)) throw new Error('sym.md has an entry for no formula: ' + k);
for (const k of WHY.keys()) if (!used.has(k)) throw new Error('why.md has a sentence for no formula: ' + k);
console.log(`built ${SLUG}: ${nRows} formula rows, ${FLOWS.length} flow charts, ${FIGS.length + 1} diagrams, ${books.length} books`);
