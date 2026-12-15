// Writes the variable mind map (mind-maps/variables.js) into cfa-level-3-formulas-by-chapter.md as its own
// section, between the markers below, and renders the radial map to diagrams/variable-map.png.
// Re-run after editing variables.js. usage: NODE_PATH=<katex node_modules> node mind-maps/variables-to-sheet.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const D = require('./variables.js');
const ROOT = path.resolve(__dirname, '..');
const MD = path.join(ROOT, 'cfa-level-3-formulas-by-chapter.md');
const START = '<!-- variable-map:start -->', END = '<!-- variable-map:end -->';
const cell = t => t.replace(/\|/g, '\\|').replace(/\n/g, ' ');
const out = [START, '', '<div class="pagebreak"></div>', '', '# Variable map — what each letter means',
  '', '> The variables behind the formulas, in seven families. For each one: **why** it is defined that way, the',
  '> exam-wording **trap**, and how to rebuild it **if you blank**. Each family ends with the principle that',
  '> makes its formulas work, how they connect across the curriculum, and three drills. The same map, laid out',
  '> as a landscape mind map, is CFA-Level-III-Variable-Mind-Map.pdf.', '',
  '![The variables behind the formulas: seven families](diagrams/variable-map.png)', ''];
D.FAMILIES.forEach((f, k) => {
  const b = D.BIG[k];
  out.push(`## ${k + 1} · ${f.name}`, '', `*${D.CORE[k]}* · Where it lives: ${b.mods}.`, '',
    '| Variable | Why it is defined this way | Exam-wording trap | If you blank |', '| --- | ------ | ------ | ----- |');
  f.vars.forEach(v => out.push(`| ${cell(v[0])}<br>**${cell(v[1])}** | ${cell(v[2])} | ${cell(v[3])} | ${cell(v[4])} |`));
  out.push('', `<div class="vbig">`, '', `**Why the formulas work.** ${b.idea}`, '',
    `**How it connects:** ${b.chain.join(' → ')}`, '', '**Drills:**', '', ...b.drill.map((d, i) => `${i + 1}. ${d}`), '', '</div>', '');
});
out.push('## Same letter, different meaning', '', '| Letter | Most common meaning | Also means |', '| --- | ----- | ------ |',
  ...D.COLLISIONS.map(r => `| ${cell(r[0])} | ${cell(r[1])} | ${cell(r[2])} |`), '',
  '## Exam wording → the variable it means', '', '| When the stem says | It means | Watch out |', '| ------ | --- | ----- |',
  ...D.PHRASES.map(r => `| ${cell(r[0])} | ${cell(r[1])} | ${cell(r[2])} |`), '',
  '## If you blank out completely', '', ...D.RESCUE.map(r => `- **${r[0]}.** ${r[1]} *Example:* ${r[2]}`), '',
  'In a constructed-response answer, write the general shape and show every step even if you are unsure of one input: graders give method marks.', '',
  '## Active assimilation', '', ...D.ASSIM.map((a, i) => `${i + 1}. **${a[0]}** (${a[2]}). ${a[1]}`), '',
  '**A 20-minute session:** blank-page recall of one family (5) → read its cards, asking "why is this here?" (5) → teach the big picture aloud (3) → do its three drills (5) → one line in the trap journal (2).', '', END);
let s = fs.readFileSync(MD, 'utf8');
const block = out.join('\n');
if (s.includes(START)) s = s.slice(0, s.indexOf(START)) + block + s.slice(s.indexOf(END) + END.length);
else { const a = '<div class="pagebreak"></div>\n\n# Vignette practice'; if (!s.includes(a)) throw new Error('anchor not found'); s = s.replace(a, block + '\n\n' + a); }
fs.writeFileSync(MD, s);
// the radial map: page 1 of the landscape PDF, as an image
const pdf = path.join(ROOT, 'CFA-Level-III-Variable-Mind-Map.pdf'), png = path.join(ROOT, 'diagrams', 'variable-map');
execFileSync('pdftoppm', ['-f', '1', '-l', '1', '-r', '170', '-png', '-singlefile', pdf, png]);
console.log('variable map written into the sheet;', D.FAMILIES.length, 'families');
