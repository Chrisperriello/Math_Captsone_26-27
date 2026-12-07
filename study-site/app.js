'use strict';

const { entries, plan, timeline, chapters, figures, labs, notebook } = window.STUDY_DATA;
const main = document.querySelector('#main-content');
const nav = document.querySelector('.site-nav');
const concepts = new Map(entries.map(entry => [entry.id, entry]));
const figuresById = new Map(figures.map(figure => [figure.id, figure]));
const chapterNumbers = new Map(chapters.map((chapter, index) => [chapter.id, index + 1]));
const categories = ['All', 'Foundations', 'Fourier', 'Filtering', 'Delay', 'Research'];
const searchState = { query: '', category: 'All' };
let disposePlot;

function element(tag, text, attributes = {}) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value);
  return el;
}

function plain(text) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|\x60/g, '').replace(/\\\|/g, '|');
}

function addInlineMath(parent, text) {
  const ns = 'http://www.w3.org/1998/Math/MathML';
  function mathNode(name, value) {
    const el = document.createElementNS(ns, name);
    if (value) el.textContent = value;
    return el;
  }
  const pattern = /([\p{L}0-9])([_^])(?:\{([^{}\n]+)\}|([\p{L}0-9]+))/gu;
  let end = 0;
  for (const match of text.matchAll(pattern)) {
    parent.append(plain(text.slice(end, match.index)));
    const formula = mathNode('math');
    const script = mathNode(match[2] === '^' ? 'msup' : 'msub');
    const argument = mathNode('mrow');
    for (const part of (match[3] ?? match[4]).match(/\d+(?:\.\d+)?|SMA|WMA|HMA|min|ap|rev|[^\s]/gu) ?? []) {
      const piece = mathNode(/^\d/.test(part) ? 'mn' : /^\p{L}/u.test(part) ? 'mi' : 'mo', part);
      if (/^(SMA|WMA|HMA|min|ap|rev)$/.test(part)) piece.setAttribute('mathvariant', 'normal');
      argument.append(piece);
    }
    script.append(mathNode(/^\d/.test(match[1]) ? 'mn' : 'mi', match[1]), argument);
    formula.append(script);
    parent.append(formula);
    end = match.index + match[0].length;
  }
  parent.append(plain(text.slice(end)));
}

function rich(tag, text, attributes = {}) {
  const el = element(tag, '', attributes);
  addInlineMath(el, text);
  return el;
}

function link(label, href, className = '') {
  return element('a', label, className ? { href, class: className } : { href });
}

const repoPath = path => '../../' + path.split('/').map(encodeURIComponent).join('/');
const chapterHref = id => '#chapter/' + id;
const pageHref = page => '#notebook/' + page;
const scanHref = page => 'notebook/page-' + String(page).padStart(2, '0') + '.jpg';
const pageRange = group => 'Pages ' + group.first + '–' + group.last;

function titleBlock(title, label, description) {
  const node = element('header', '', { class: 'title-block' });
  if (label) node.append(element('p', label, { class: 'eyebrow' }));
  node.append(rich('h1', title, { id: 'page-title', tabindex: '-1' }));
  if (description) node.append(rich('p', description, { class: 'intro' }));
  return node;
}

function linkList(items) {
  const list = element('ul', '', { class: 'resource-list' });
  for (const [label, href] of items) {
    const li = element('li');
    const anchor = link('', href);
    addInlineMath(anchor, label);
    li.append(anchor);
    list.append(li);
  }
  return list;
}

function numberedChapterLink(chapter, showSummary) {
  const anchor = link('', chapterHref(chapter.id));
  const copy = element('div');
  const title = element('span', chapter.title, { class: 'chapter-name' });
  if (showSummary) {
    copy.append(element('span', chapter.period, { class: 'chapter-date' }), title,
      element('span', chapter.summary, { class: 'chapter-summary' }));
  } else {
    copy.append(title);
  }
  anchor.append(element('span', String(chapterNumbers.get(chapter.id)).padStart(2, '0'), { class: 'chapter-number' }), copy);
  if (showSummary) anchor.append(element('span', '↗', { class: 'chapter-arrow', 'aria-hidden': 'true' }));
  return anchor;
}

function comparisonCard() {
  const box = element('section', '', { class: 'comparison', 'aria-labelledby': 'comparison-title' });
  box.append(element('h2', 'Same gain, different timing', { id: 'comparison-title' }),
    element('p', 'Put the same two weights in opposite orders.', { class: 'comparison-intro' }));
  const legend = element('div', '', { class: 'comparison-legend' });
  legend.append(element('span', 'Front-weighted (⅔, ⅓)', { class: 'front' }),
    element('span', 'Reversed (⅓, ⅔)', { class: 'reverse' }));
  const canvas = element('canvas', '', {
    role: 'img',
    'aria-label': 'From zero to pi radians per sample, both gain curves match. Front-weighted delay starts at one third and falls to minus one sample. Reversed delay starts at two thirds and rises to two samples.',
  });
  const controls = element('div', '', { class: 'plot-controls' });
  const slider = element('input', '', { type: 'range', min: '0', max: '100', value: '0', id: 'comparison-frequency' });
  const frequency = element('output', '', { for: slider.id, 'aria-label': 'Frequency in radians per sample' });
  controls.append(element('label', 'Probe frequency', { for: slider.id }), slider, frequency);
  const readouts = element('dl', '', { class: 'plot-readouts' });
  const outputs = {};
  for (const [id, label] of [['gain', 'Shared gain'], ['front', 'Front delay'], ['reverse', 'Reverse delay']]) {
    const reading = element('div', '', { class: id });
    const value = element('output', '', { for: slider.id });
    const dd = element('dd');
    dd.append(value);
    reading.append(element('dt', label), dd);
    readouts.append(reading);
    outputs[id] = value;
  }
  box.append(legend, canvas, controls, readouts,
    link('See the two-tap derivation →', chapterHref('same-magnitude'), 'plot-explanation'));
  return { box, canvas, slider, frequency, outputs };
}

function renderJourney() {
  const hero = element('section', '', { class: 'frame hero', 'aria-labelledby': 'page-title' });
  const copy = element('div', '', { class: 'hero-copy' });
  const title = element('h1', 'How much lag ', { id: 'page-title', tabindex: '-1' });
  title.append(element('em', 'does smoothing require?'));
  const actions = element('div', '', { class: 'actions' });
  actions.append(link('Start the research path →', chapterHref(chapters[0].id), 'button primary'),
    link('Open the notebook', '#notebook', 'button secondary'));
  copy.append(element('p', 'Mathematics honors thesis', { class: 'eyebrow' }), title,
    element('p', 'A real-time filter can only use samples that have arrived. I wanted to find the least delay it can achieve while preserving the same amount of each frequency, then see where the Hull Moving Average lands.', { class: 'intro' }),
    actions);

  const plot = comparisonCard();
  hero.append(copy, plot.box);
  const path = element('section', '', { class: 'path-section', 'aria-labelledby': 'path-title' });
  const pathInner = element('div', '', { class: 'frame path-inner' });
  const lead = element('div', '', { class: 'section-lead' });
  lead.append(element('h2', 'How the question took shape', { id: 'path-title' }),
    element('p', 'Each chapter starts with a question that came up in my notes and follows it to the calculation, plot, or proof that moved the thesis forward.'));
  const list = element('ol', '', { class: 'chapter-map' });
  for (const chapter of chapters) {
    const item = element('li');
    item.append(numberedChapterLink(chapter, true));
    list.append(item);
  }
  pathInner.append(lead, list);
  path.append(pathInner);

  const trail = element('section', '', { class: 'frame notebook-feature' });
  const trailCopy = element('div');
  trailCopy.append(element('p', 'From the notebook · page 57', { class: 'eyebrow' }),
    element('h2', 'The line where N cancels'),
    element('p', 'I knew different Fourier tones were orthogonal. The step I kept missing was the length of one tone. My written proof shows exactly where that factor of N comes back.'),
    link('Read the handwritten proof →', pageHref(57), 'text-link'));
  trail.append(trailCopy);
  if (notebook.scanned) {
    const preview = link('', pageHref(57), 'paper-preview');
    preview.append(element('img', '', {
      src: scanHref(57), alt: 'Notebook page 57, the handwritten convolution theorem proof', loading: 'lazy',
      width: '380', height: '455',
    }));
    trail.append(preview);
  }
  main.append(hero, path, trail);
  disposePlot = connectComparisonPlot(plot.canvas, plot.slider, plot.frequency, plot.outputs);
}

function displayEquation(equation, label) {
  const display = element('div', '', { class: 'equation' });
  if (label) display.append(element('span', '(' + label + ')', { class: 'equation-label' }));
  const formula = element('div', '', { class: 'formula' });
  // This markup comes only from the build's authored MathML equations.
  formula.innerHTML = equation.markup;
  display.append(formula);
  if (equation.note) display.append(element('p', equation.note, { class: 'equation-note' }));
  return display;
}

function figureCard(figure, catalog) {
  const card = element('figure', '', { class: 'figure-card' });
  const path = repoPath('figures/out/' + figure.file);
  const imageLink = link('', path, 'figure-image');
  imageLink.append(element('img', '', { src: path, alt: figure.alt + ' Open full-size figure.', loading: 'lazy' }));
  const caption = element('figcaption');
  const header = element('div', '', { class: 'figure-header' });
  header.append(element('span', figure.id, { class: 'figure-id' }), element('h3', figure.title));
  caption.append(header, rich('p', figure.read), rich('p', figure.takeaway));
  if (catalog) {
    const chapter = chapters[chapterNumbers.get(figure.chapter) - 1];
    caption.append(link(chapter.title + ' →', chapterHref(chapter.id), 'text-link'));
  }
  card.append(imageLink, caption);
  return card;
}

function labLinks(ids) {
  return linkList(ids.map(id => [labs[id].title + ' ↗', repoPath('figures/widgets/' + labs[id].file)]));
}

function chapterTrail(chapter) {
  const trail = element('section', '', { class: 'chapter-trail' });
  const [featured, ...remaining] = chapter.notebook;
  const [title, description] = notebook.pages[featured];
  const copy = element('div');
  copy.append(element('h2', 'From the notebook'),
    element('h3', title), element('p', description),
    link('Read page ' + featured + ' →', pageHref(featured), 'text-link'),
    linkList(remaining.map(page => ['p. ' + page + ' · ' + notebook.pages[page][0], pageHref(page)])));
  trail.append(copy);
  if (notebook.scanned) {
    const preview = link('', pageHref(featured), 'paper-preview');
    preview.append(element('img', '', { src: scanHref(featured), alt: 'Handwritten page ' + featured + ', ' + title, loading: 'lazy' }));
    trail.append(preview);
  }
  return trail;
}

function renderChapter(chapter) {
  const number = chapterNumbers.get(chapter.id);
  const shell = element('div', '', { class: 'frame chapter-layout' });
  const side = element('nav', '', { class: 'chapter-nav', 'aria-label': 'Research path chapters' });
  side.append(link('← Research path', '#journey', 'text-link'));
  const list = element('ol');
  for (const item of chapters) {
    const li = element('li');
    const anchor = numberedChapterLink(item, false);
    if (item.id === chapter.id) anchor.setAttribute('aria-current', 'page');
    li.append(anchor);
    list.append(li);
  }
  side.append(list);

  const article = element('article', '', { class: 'chapter-article' });
  article.append(titleBlock(chapter.title, 'Chapter ' + number + ' of ' + chapters.length + ' · ' + chapter.period, chapter.turn));
  const equationCount = chapter.steps.filter(step => step.equation).length;
  let equationNumber = 0;
  for (const step of chapter.steps) {
    const section = element('section', '', { class: 'narrative-step' });
    section.append(element('h2', step.title), ...step.text.map(paragraph => rich('p', paragraph)));
    if (step.equation) {
      const [id, label] = step.equation;
      equationNumber++;
      section.append(displayEquation(concepts.get(id).notation[label - 1], equationCount > 1 ? equationNumber : null));
    }
    if (step.labs) section.append(labLinks(step.labs));
    if (step.figures) {
      const visuals = element('div', '', { class: 'chapter-figures' });
      visuals.append(...step.figures.map(id => figureCard(figuresById.get(id), false)));
      section.append(visuals);
    }
    article.append(section);
  }
  article.append(chapterTrail(chapter));
  const sources = element('section', '', { class: 'chapter-sources' });
  sources.append(element('h2', 'Concepts and sources'),
    linkList(chapter.concepts.map(id => [concepts.get(id).title, '#' + id])),
    linkList(chapter.sources.map(([label, path]) => [label + ' ↗', path.startsWith('https://') ? path : repoPath(path)])));
  article.append(sources);

  const next = chapters[number];
  const pager = element('nav', '', { class: 'chapter-next', 'aria-label': 'Continue the research path' });
  if (next) {
    pager.append(element('p', chapter.nextQuestion), link('Next · ' + next.title + ' →', chapterHref(next.id), 'button primary'));
  } else {
    pager.append(link('Return to the research path →', '#journey', 'button secondary'));
  }
  article.append(pager);
  shell.append(side, article);
  main.append(shell);
}

function renderFigures() {
  const frame = element('div', '', { class: 'frame interior' });
  frame.append(titleBlock('Read the figures', 'Figure guide',
    'Use the plots to trace the changes in gain, phase, and timing. Each figure points back to the chapter where it came up.'));
  const grid = element('div', '', { class: 'figure-grid' });
  grid.append(...figures.map(figure => figureCard(figure, true)));
  const demos = element('section', '', { class: 'figure-demos' });
  demos.append(element('h2', 'Interactive demonstrations'), labLinks(Object.keys(labs)),
    link('Figure scripts and numerical checks ↗', repoPath('figures/FIGURES.md'), 'text-link'));
  frame.append(grid, demos);
  main.append(frame);
}

function notebookJump(page = '') {
  const form = element('form', '', { class: 'page-jump' });
  const input = element('input', '', {
    type: 'number', id: 'notebook-page', min: '1', max: notebook.pageCount,
    value: page, required: '', inputmode: 'numeric',
  });
  form.append(element('label', 'Jump to page', { for: input.id }), input, element('button', 'Go', { type: 'submit' }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    location.hash = pageHref(input.valueAsNumber);
  });
  return form;
}

function notebookPdf(page) {
  if (!notebook.pdfHref || location.protocol !== 'file:') return null;
  return link(page ? 'Open this page in the PDF ↗' : 'Open the original PDF ↗',
    notebook.pdfHref + (page ? '#page=' + page : ''), 'text-link');
}

function renderNotebook(page) {
  const frame = element('div', '', { class: 'frame interior' });
  if (page) {
    const group = notebook.groups.find(item => item.first <= page && page <= item.last);
    const [title, note] = notebook.pages[page] ?? [group.title, group.description];
    const controls = element('div', '', { class: 'notebook-controls' });
    controls.append(link('← Notebook index', '#notebook', 'text-link'), notebookJump(page));
    const layout = element('div', '', { class: 'scan-layout' });
    const copy = element('div', '', { class: 'scan-copy' });
    copy.append(titleBlock(title, 'Notebook · page ' + page + ' of ' + notebook.pageCount, note));
    const pager = element('nav', '', { class: 'scan-pager', 'aria-label': 'Turn notebook pages' });
    if (page > 1) pager.append(link('← Page ' + (page - 1), pageHref(page - 1), 'button secondary'));
    if (page < notebook.pageCount) pager.append(link('Page ' + (page + 1) + ' →', pageHref(page + 1), 'button secondary'));
    copy.append(pager, link('Read the related chapter →', chapterHref(group.chapter), 'text-link'));
    const pdf = notebookPdf(page);
    if (pdf) copy.append(pdf);
    layout.append(copy);
    if (notebook.scanned) {
      const preview = link('', scanHref(page), 'scan-sheet');
      preview.append(element('img', '', { src: scanHref(page), alt: 'Full handwritten scan of page ' + page + '. Open image at full size.' }));
      layout.append(preview);
    } else {
      layout.append(element('p', 'Inline scans are unavailable in this build.', { class: 'empty-state' }));
    }
    frame.append(controls, layout);
  } else {
    frame.append(titleBlock('The handwritten notebook', '99 pages',
      'Browse the original working pages in scan order. The page notes point out the calculations and questions that feed into the research path.'));
    const controls = element('div', '', { class: 'notebook-controls' });
    controls.append(notebookJump());
    const pdf = notebookPdf();
    if (pdf) controls.append(pdf);
    frame.append(controls);
    if (!notebook.scanned) frame.append(element('p', 'Inline scans are unavailable in this build. The page notes and chapter links are available.', { class: 'empty-state' }));
    const groups = element('div', '', { class: 'notebook-groups' });
    for (const group of notebook.groups) {
      const card = element('section', '', { class: 'notebook-group' });
      card.append(element('p', pageRange(group), { class: 'eyebrow' }), element('h2', group.title), element('p', group.description));
      const pageLinks = element('nav', '', { class: 'page-links', 'aria-label': pageRange(group) });
      for (let n = group.first; n <= group.last; n++) {
        const anchor = link(String(n), pageHref(n));
        const label = 'Page ' + n + (notebook.pages[n] ? ' · ' + notebook.pages[n][0] : '');
        anchor.setAttribute('aria-label', label);
        anchor.title = label;
        pageLinks.append(anchor);
      }
      card.append(pageLinks);
      groups.append(card);
    }
    frame.append(groups);
  }
  main.append(frame);
}

function normal(text) {
  return text.normalize('NFKD').toLowerCase().replace(/ℓ/g, 'l')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const searchable = entries.map(entry => ({
  entry,
  key: normal([entry.id, entry.title, entry.stuck, entry.tags].join(' ')),
  full: normal([entry.category, entry.clicked, entry.source, entry.markdown, ...entry.topics, ...entry.related].join(' ')),
}));

function matchingConcepts() {
  const words = normal(searchState.query).split(' ').filter(Boolean);
  return searchable.filter(({entry, key, full}) =>
    (searchState.category === 'All' || searchState.category === entry.category) &&
    words.every(word => key.includes(word) || full.includes(word)))
    .sort((a, b) => words.filter(word => b.key.includes(word)).length -
      words.filter(word => a.key.includes(word)).length)
    .map(({entry}) => entry);
}

function showDocument(parent, markdown, path, notation = []) {
  const section = element('div', '', { class: 'document' });
  const base = new URL(repoPath(path), location.href);
  const lines = markdown.trim().split('\n');
  const labelOf = line => line.match(/^\((\d+)\) /)?.[1];
  const equationOf = line => notation[Number(labelOf(line)) - 1];
  const headingOf = line => line.match(/^#+ (.+)$|^\*\*([^*]+)\*\*$/);
  const listOf = line => line.match(/^\s*([-*]|\d+\.)\s+(.+)$/);
  const cellsOf = line => line.trim().slice(1, -1).split(/(?<!\\)\|/).map(cell => cell.trim());
  const tableRow = line => /^\s*\|.*\|\s*$/.test(line);

  function inline(node, text) {
    let end = 0;
    for (const match of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
      addInlineMath(node, text.slice(end, match.index));
      const url = new URL(match[2], base);
      if (['file:', 'http:', 'https:'].includes(url.protocol)) {
        const anchor = link('', url.href);
        addInlineMath(anchor, match[1]);
        node.append(anchor);
      } else {
        node.append(match[1]);
      }
      end = match.index + match[0].length;
    }
    addInlineMath(node, text.slice(end));
    return node;
  }

  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    const equation = equationOf(line);
    const heading = headingOf(line);
    const item = listOf(line);
    if (!line.trim()) {
      i++;
    } else if (equation) {
      section.append(displayEquation(equation, labelOf(line)));
      i++;
    } else if (heading) {
      section.append(inline(element('h3'), heading[1] ?? heading[2]));
      i++;
    } else if (item) {
      const ordered = item[1].endsWith('.');
      const list = element(ordered ? 'ol' : 'ul');
      if (ordered) list.start = Number(item[1].slice(0, -1));
      for (let next = item; next && next[1].endsWith('.') === ordered; next = listOf(lines[i] ?? '')) {
        list.append(inline(element('li'), next[2]));
        i++;
      }
      section.append(list);
    } else if (tableRow(line) && /^\s*\|\s*:?-/.test(lines[i + 1] ?? '')) {
      const wrapper = element('div', '', { class: 'table-scroll' });
      const table = element('table');
      const header = table.createTHead().insertRow();
      header.append(...cellsOf(line).map(cell => inline(element('th', '', { scope: 'col' }), cell)));
      const body = table.createTBody();
      i += 2;
      while (tableRow(lines[i] ?? '')) {
        body.insertRow().append(...cellsOf(lines[i]).map(cell => inline(element('td'), cell)));
        i++;
      }
      wrapper.append(table);
      section.append(wrapper);
    } else {
      const paragraph = [line];
      i++;
      while (i < lines.length && lines[i].trim() && !equationOf(lines[i]) && !headingOf(lines[i]) &&
             !listOf(lines[i]) && !tableRow(lines[i])) {
        paragraph.push(lines[i++]);
      }
      section.append(inline(element('p'), paragraph.join(' ')));
    }
  }
  parent.append(section);
}

function renderConcept(entry) {
  const shell = element('div', '', { class: 'frame concepts-layout' });
  const sidebar = element('aside', '', { class: 'concept-search', 'aria-label': 'Browse concepts' });
  const input = element('input', '', { id: 'search', type: 'search', placeholder: 'Group delay, Set0, ROC…', autocomplete: 'off' });
  input.value = searchState.query;
  const filters = element('div', '', { class: 'filters', 'aria-label': 'Filter concepts', role: 'group' });
  const count = element('p', '', { class: 'count', 'aria-live': 'polite' });
  const results = element('nav', '', { class: 'concept-results', 'aria-label': 'Concept results' });

  function updateResults() {
    const list = matchingConcepts();
    count.textContent = list.length + (list.length === 1 ? ' concept' : ' concepts');
    results.replaceChildren();
    for (const item of list) {
      const anchor = link('', '#' + item.id);
      if (entry?.id === item.id) anchor.setAttribute('aria-current', 'page');
      anchor.append(element('small', item.id), rich('span', item.title));
      results.append(anchor);
    }
    if (!list.length) results.append(element('p', 'No matching concepts. Try a different term or choose All.'));
    for (const button of filters.children) {
      button.setAttribute('aria-pressed', String(button.textContent === searchState.category));
    }
  }

  for (const name of categories) {
    const button = element('button', name, { type: 'button' });
    button.addEventListener('click', () => { searchState.category = name; updateResults(); });
    filters.append(button);
  }
  input.addEventListener('input', () => { searchState.query = input.value; updateResults(); });
  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    const first = matchingConcepts()[0];
    if (first) location.hash = first.id;
  });
  sidebar.append(element('label', 'Find a concept', { for: input.id }), input, filters, count, results);
  updateResults();

  const article = element('article', '', { class: 'concept-article' });
  if (entry) {
    article.append(titleBlock(entry.title, entry.category + ' · ' + entry.id));
    const recall = element('div', '', { class: 'recall' });
    for (const [label, text] of [['Where I got stuck', entry.stuck], ['What made it click', entry.clicked]]) {
      const panel = element('section');
      panel.append(element('h2', label), rich('p', text));
      recall.append(panel);
    }
    article.append(recall, element('p', entry.source, { class: 'source' }),
      linkList([...entry.resources, ['Open original note', entry.path]].map(([label, path]) => [label + ' ↗', repoPath(path)])));
    if (entry.figure) {
      const [path, description] = entry.figure;
      const figure = element('figure', '', { class: 'concept-figure' });
      const full = link('', repoPath(path));
      full.append(element('img', '', { src: repoPath(path), alt: description, loading: 'lazy' }));
      figure.append(full, element('figcaption', description));
      article.append(figure);
    }
    if (entry.related.length) {
      const related = element('details');
      const list = element('ul');
      for (const label of entry.related) list.append(rich('li', label));
      related.append(element('summary', 'Related questions from the log'), list,
        link('Read the dated question log ↗', repoPath('notes/question-log.md')));
      article.append(related);
    }
    const note = element('details');
    note.append(element('summary', 'Read the study note and equations'));
    showDocument(note, entry.markdown.replace(/^# [^\n]+\n+/, ''), entry.path, entry.notation);
    article.append(note);
  } else {
    article.append(titleBlock('Concept index', 'Study reference',
      'Find the question I got stuck on, the explanation that helped, and the original notes and equations.'),
      element('h2', 'Return to a turning point'),
      linkList([
        ['The convolution theorem', '#K02'], ['Group delay and the envelope', '#K07'],
        ['Equal magnitude, different lag', '#K11'], ['Minimum phase and the lag floor', '#K15'],
      ]));
  }
  shell.append(sidebar, article);
  main.append(shell);
}

function renderReference(name) {
  const frame = element('article', '', { class: 'frame interior reference' });
  const title = name === 'plan' ? 'Reading plan' : 'Project timeline';
  frame.append(titleBlock(title, 'Study reference'));
  showDocument(frame, (name === 'plan' ? plan : timeline).replace(/^# [^\n]+\n+/, ''), 'notes/' + name + '.md');
  if (name === 'plan') frame.append(labLinks(['W3']));
  frame.append(link('Open the original document ↗', repoPath('notes/' + name + '.md'), 'text-link'));
  main.append(frame);
}

function render(moveFocus = false) {
  const route = location.hash.slice(1);
  const [view, selection] = route.split('/');
  const chapter = view === 'chapter' && chapters[chapterNumbers.get(selection) - 1];
  const entry = concepts.get(route);
  let section = view;
  disposePlot?.();
  disposePlot = undefined;
  main.replaceChildren();
  if (chapter) {
    section = 'journey';
    renderChapter(chapter);
  } else if (view === 'notebook') {
    const page = /^\d+$/.test(selection ?? '') ? Number(selection) : 0;
    renderNotebook(page >= 1 && page <= notebook.pageCount ? page : 0);
  } else if (view === 'figures') {
    renderFigures();
  } else if (view === 'concepts' || entry) {
    section = 'concepts';
    renderConcept(entry);
  } else if (view === 'plan' || view === 'timeline') {
    renderReference(view);
  } else {
    section = 'journey';
    renderJourney();
  }

  for (const anchor of nav.querySelectorAll('a')) {
    if (anchor.hash === '#' + section) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  }
  const title = main.querySelector('#page-title');
  document.title = title.textContent + ' · Fourier Study Desk';
  if (moveFocus) {
    title.focus({ preventScroll: true });
    if ((entry || chapter) && window.matchMedia('(max-width: 740px)').matches) {
      title.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }
}

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});
window.addEventListener('hashchange', () => render(true));
render();
