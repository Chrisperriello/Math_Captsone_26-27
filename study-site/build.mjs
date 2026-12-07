import { execFile } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { figures, labs } from './figures.mjs';
import { notebook } from './notebook.mjs';
import { equations } from './notation.mjs';
import { chapters } from './story.mjs';
import { studyText } from './study-text.mjs';

const site = dirname(fileURLToPath(import.meta.url));
const repo = join(site, '..');
const out = join(site, 'dist');
const read = path => readFile(join(repo, path), 'utf8');
const run = promisify(execFile);

async function prepareScans() {
  const suppliedPath = process.argv[2];
  const pdf = suppliedPath ? resolve(suppliedPath) : join(repo, '..', '2026-12-06 21-26.pdf');
  const destination = join(out, 'notebook');
  const marker = join(destination, 'source-stamp');
  let info;
  try {
    info = await stat(pdf);
  } catch (error) {
    if (error.code !== 'ENOENT' || suppliedPath) throw error;
    return { scanned: false, pdfHref: null };
  }
  const pdfHref = relative(out, pdf).split(sep).map(encodeURIComponent).join('/');
  const stamp = String(info.size) + ':' + info.mtimeMs;
  const filenames = Array.from({ length: notebook.pageCount },
    (_, i) => 'page-' + String(i + 1).padStart(2, '0') + '.jpg');
  const cachedStamp = await readFile(marker, 'utf8').catch(() => '');
  const cachedFiles = new Set(await readdir(destination).catch(() => []));
  if (cachedStamp === stamp && filenames.every(name => cachedFiles.has(name))) {
    return { scanned: true, pdfHref };
  }

  const scratch = await mkdtemp(join(tmpdir(), 'fourier-notebook-'));
  try {
    await run('pdftoppm', ['-jpeg', '-jpegopt', 'quality=78', '-scale-to', '1550', pdf, join(scratch, 'page')]);
    const rendered = new Set(await readdir(scratch));
    if (rendered.size !== filenames.length || filenames.some(name => !rendered.has(name))) {
      throw Error('The notebook PDF must match the indexed 99-page scan.');
    }
    await cp(scratch, destination, { recursive: true });
    await writeFile(marker, stamp);
    return { scanned: true, pdfHref };
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    console.warn('Install Poppler to render inline notebook previews. The original PDF link is available.');
    return { scanned: false, pdfHref };
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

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

const entryIds = new Set(entries.map(entry => entry.id));
const chapterIds = new Set(chapters.map(chapter => chapter.id));
const figureIds = new Set(figures.map(figure => figure.id));
const sourcePaths = new Set();
for (const { resources, figure } of entries) {
  for (const [, path] of resources) sourcePaths.add(path);
  if (figure) sourcePaths.add(figure[0]);
}
for (const figure of figures) {
  if (!chapterIds.has(figure.chapter)) throw Error('Missing chapter for figure ' + figure.id);
  sourcePaths.add('figures/out/' + figure.file);
}
for (const lab of Object.values(labs)) sourcePaths.add('figures/widgets/' + lab.file);
for (const chapter of chapters) {
  for (const [, path] of chapter.sources) {
    if (!path.startsWith('https://')) sourcePaths.add(path);
  }
  if (chapter.concepts.some(id => !entryIds.has(id)) || chapter.notebook.some(page => !notebook.pages[page])) {
    throw Error('Missing reference in ' + chapter.id);
  }
  for (const step of chapter.steps) {
    if (step.equation && !equations[step.equation[0]]?.[step.equation[1] - 1]) {
      throw Error('Missing equation in ' + chapter.id);
    }
    if (step.labs?.some(id => !labs[id])) throw Error('Missing widget in ' + chapter.id);
    if (step.figures?.some(id => !figureIds.has(id))) throw Error('Missing figure in ' + chapter.id);
  }
}
let nextPage = 1;
for (const group of notebook.groups) {
  if (group.first !== nextPage || group.last < group.first || !chapterIds.has(group.chapter)) {
    throw Error('Invalid notebook range in ' + group.title);
  }
  nextPage = group.last + 1;
}
if (nextPage !== notebook.pageCount + 1) throw Error('The notebook index must cover every page.');
await Promise.all([...sourcePaths].map(path => stat(join(repo, path))));

await mkdir(out, {recursive: true});
const scan = await prepareScans();
const data = { entries, plan, timeline, chapters, figures, labs, notebook: { ...notebook, ...scan } };
await Promise.all(['index.html', 'app.js', 'plot.js', 'styles.css'].map(file => cp(join(site, file), join(out, file))));
await writeFile(join(out, 'data.js'), 'window.STUDY_DATA = ' + JSON.stringify(data) + ';\n');
console.log('Built the research path, ' + entries.length + ' concepts, and ' +
  (scan.scanned ? notebook.pageCount + ' notebook previews' : 'the notebook index') + ' in study-site/dist/index.html');
