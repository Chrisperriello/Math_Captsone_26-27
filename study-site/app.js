'use strict';

const { entries, plan, timeline } = window.STUDY_DATA;
const search = document.querySelector('#search');
const filters = document.querySelector('#filters');
const results = document.querySelector('#concepts');
const count = document.querySelector('#count');
const detail = document.querySelector('#detail');
const categories = ['All', 'Foundations', 'Fourier', 'Filtering', 'Delay', 'Research'];
let category = 'All';

function element(tag, text, attributes = {}) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
  return el;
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

function matches() {
  const words = normal(search.value).split(' ').filter(Boolean);
  return searchable.filter(({entry, key, full}) =>
    (category === 'All' || category === entry.category) &&
    words.every(word => key.includes(word) || full.includes(word)))
    .sort((a, b) => words.filter(word => b.key.includes(word)).length -
      words.filter(word => a.key.includes(word)).length)
    .map(({entry}) => entry);
}

function renderResults() {
  const list = matches();
  count.textContent = list.length === 1 ? '1 concept' : list.length + ' concepts';
  results.replaceChildren();
  for (const entry of list) {
    const link = element('a', '', {href: '#' + entry.id});
    if (location.hash === '#' + entry.id) link.setAttribute('aria-current', 'true');
    const title = element('span');
    addInlineMath(title, entry.title);
    link.append(element('small', entry.id), title);
    results.append(link);
  }
  if (!list.length) results.append(element('p', 'No matches. Try a section number or choose All.'));
  for (const button of filters.children) button.setAttribute('aria-pressed', String(button.textContent === category));
}

function localLink(label, path) {
  return element('a', label, {href: '../../' + path});
}

function heading(title, meta) {
  const titleNode = element('h1', '', {id: 'entry-title'});
  addInlineMath(titleNode, title);
  detail.replaceChildren(element('p', meta, {class: 'meta'}), titleNode);
}

function plain(text) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|\x60/g, '').replace(/\\\|/g, '|');
}

function addInlineMath(parent, text) {
  const ns = 'http://www.w3.org/1998/Math/MathML';
  const namespaceElement = (name, value) => {
    const el = document.createElementNS(ns, name);
    if (value) el.textContent = value;
    return el;
  };
  const pattern = /([\p{L}0-9])([_^])(?:\{([^{}\n]+)\}|([\p{L}0-9]+))/gu;
  let end = 0;
  for (const match of text.matchAll(pattern)) {
    parent.append(plain(text.slice(end, match.index)));
    const formula = namespaceElement('math');
    const script = namespaceElement(match[2] === '^' ? 'msup' : 'msub');
    const argument = namespaceElement('mrow');
    for (const part of (match[3] ?? match[4]).match(/\d+(?:\.\d+)?|SMA|WMA|HMA|min|ap|rev|[^\s]/gu) ?? []) {
      const piece = namespaceElement(/^\d/.test(part) ? 'mn' : /^\p{L}/u.test(part) ? 'mi' : 'mo', part);
      if (/^(SMA|WMA|HMA|min|ap|rev)$/.test(part)) piece.setAttribute('mathvariant', 'normal');
      argument.append(piece);
    }
    script.append(namespaceElement(/^\d/.test(match[1]) ? 'mn' : 'mi', match[1]), argument);
    formula.append(script);
    parent.append(formula);
    end = match.index + match[0].length;
  }
  parent.append(plain(text.slice(end)));
}

function showDocument(parent, markdown, path, notation = []) {
  const section = element('div', '', {class: 'document'});
  const base = new URL('../../' + path, location.href);
  function paragraph(text) {
    const p = element('p');
    let end = 0;
    for (const match of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
      addInlineMath(p, text.slice(end, match.index));
      const url = new URL(match[2], base);
      if (['file:', 'http:', 'https:'].includes(url.protocol)) {
        p.append(element('a', match[1], {href: url.href}));
      } else {
        p.append(match[1]);
      }
      end = match.index + match[0].length;
    }
    addInlineMath(p, text.slice(end));
    return p;
  }
  function addContent(block) {
    const pending = [];
    function flush() {
      if (pending.length) section.append(paragraph(pending.splice(0).join('\n')));
    }
    for (const line of block.split('\n')) {
      const label = line.match(/^\((\d+)\) /)?.[1];
      const equation = notation[Number(label) - 1];
      if (!equation) {
        pending.push(line);
        continue;
      }
      flush();
      const display = element('div', '', {class: 'equation'});
      const formula = element('div', '', {class: 'formula'});
      // Markup is generated from the authored equations at build time.
      formula.innerHTML = equation.markup;
      display.append(element('span', '(' + label + ')', {class: 'equation-label'}), formula);
      if (equation.note) display.append(element('p', equation.note, {class: 'equation-note'}));
      section.append(display);
    }
    flush();
  }
  for (const block of markdown.trim().split(/\n\s*\n/)) {
    if (/^#+ |^\*\*[^\n*]+\*\*(?:\n|$)/.test(block)) {
      const [title, ...rest] = block.split('\n');
      section.append(element('h3', plain(title.replace(/^#+ /, ''))));
      if (rest.length) addContent(rest.join('\n'));
    } else {
      addContent(block);
    }
  }
  parent.append(section);
}

function renderEntry(entry) {
  heading(entry.title, entry.category + ' · ' + entry.id);
  const recall = element('div', '', {class: 'recall'});
  for (const [label, text] of [['Where I got stuck', entry.stuck], ['What made it click', entry.clicked]]) {
    const panel = element('section');
    panel.append(element('h2', label), element('p', text));
    recall.append(panel);
  }
  detail.append(recall, element('p', entry.source, {class: 'source'}));
  const resources = element('section', '', {class: 'resources'});
  const links = element('ul');
  for (const [label, path] of [...entry.resources, ['Open original note', entry.path]]) {
    const item = element('li');
    item.append(localLink(label, path));
    links.append(item);
  }
  resources.append(element('h2', 'Review material'), links);
  detail.append(resources);
  if (entry.figure) {
    const [path, description] = entry.figure;
    const figure = element('figure');
    figure.append(element('img', '', {src: '../../' + path, alt: description}),
      element('figcaption', description));
    detail.append(figure);
  }
  if (entry.related.length) {
    const related = element('details');
    const list = element('ul');
    for (const label of entry.related) {
      const item = element('li');
      addInlineMath(item, label);
      list.append(item);
    }
    related.append(element('summary', 'Related questions from the log'), list,
      localLink('Read the dated question log', 'notes/question-log.md'));
    detail.append(related);
  }
  const note = element('details');
  note.append(element('summary', 'Read the study note and equations'));
  showDocument(note, entry.markdown.replace(/^# [^\n]+\n+/, ''), entry.path, entry.notation);
  detail.append(note);
}

function render() {
  const route = location.hash.slice(1) || 'K09';
  if (route === 'plan' || route === 'timeline') {
    heading(route === 'plan' ? 'Reading plan' : 'Project timeline', 'Study reference');
    showDocument(detail, (route === 'plan' ? plan : timeline).replace(/^# [^\n]+\n+/, ''), 'notes/' + route + '.md');
    detail.append(localLink('Open the original document', 'notes/' + route + '.md'));
  } else {
    renderEntry(entries.find(entry => entry.id === route) || entries.find(entry => entry.id === 'K09'));
  }
  renderResults();
}

for (const name of categories) {
  const button = element('button', name, {type: 'button'});
  button.addEventListener('click', () => { category = name; renderResults(); });
  filters.append(button);
}
search.addEventListener('input', renderResults);
search.addEventListener('keydown', event => {
  if (event.key === 'Enter' && matches().length) {
    event.preventDefault();
    location.hash = matches()[0].id;
  }
});
window.addEventListener('hashchange', render);
if (!location.hash) history.replaceState(null, '', '#K09');
render();
