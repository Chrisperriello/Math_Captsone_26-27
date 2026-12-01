import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { equations } from './notation.mjs';
import { studyText } from './study-text.mjs';

const site = dirname(fileURLToPath(import.meta.url));
const repo = join(site, '..');
const out = join(site, 'dist');
const read = path => readFile(join(repo, path), 'utf8');
const files = (await readdir(join(repo, 'notes/knowledge'))).filter(name => /^K\d\d-.*\.md$/.test(name)).sort();
const index = await read('notes/concept-index.md');
const questionLog = await read('notes/question-log.md');
const plan = await read('notes/plan.md');
const timeline = await read('notes/timeline.md');
const guides = JSON.parse(await read('study-site/guides.json'));
const entries = await Promise.all(files.map(async name => {
  const id = name.slice(0, 3);
  const path = 'notes/knowledge/' + name;
  const markdown = studyText(id, await read(path));
  const notation = equations[id] ?? [];
  const labels = [...markdown.matchAll(/^\((\d+)\) /gm)].map(match => Number(match[1]));
  if (labels.length !== notation.length || labels.some((label, i) => label !== i + 1)) {
    throw Error('Numbered equations do not match the source in ' + id);
  }
  const title = markdown.split('\n')[0].replace(/^# K\d\d\. /, '');
  const topics = index.split('\n').filter(line => line.startsWith('| ') && line.includes('[' + id + ']'));
  const related = questionLog.split(/(?=^\*\*\d+\.\d+)/m)
    .filter(entry => /^\*\*\d/.test(entry) && entry.includes('[' + id + ']'))
    .map(entry => entry.split('\n')[0].replace(/^\*\*|\*\*$/g, ''));
  if (!guides[id]) throw Error('Missing study guide for ' + id);
  return {id, title, path, markdown, notation, topics, related, ...guides[id]};
}));
if (entries.length !== 19) throw Error('Expected 19 knowledge files');
for (const entry of entries) {
  for (const item of entry.resources ?? []) await readFile(join(repo, item[1]));
  if (entry.figure) await readFile(join(repo, entry.figure[0]));
}
await mkdir(out, {recursive: true});
for (const file of ['index.html', 'app.js', 'styles.css']) await cp(join(site, file), join(out, file));
await writeFile(join(out, 'data.js'), 'window.STUDY_DATA = ' + JSON.stringify({ entries, plan, timeline }) + ';\n');
console.log('Built 19 concepts in study-site/dist/index.html');
