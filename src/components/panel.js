// Chapter introduction, choice chips, scientific information card and closing screen.
import { el } from '../utils/dom.js';
import { REFERENCES, SUPPORT } from '../content/references.js';

const cites = (ids = [], openRefs) => ids.map((id) =>
  el('sup', {}, el('a', { href: '#refs', 'aria-label': `Source ${id}`, onclick: (e) => { e.preventDefault(); openRefs(id); } }, `[${id}]`)));

export function createPanel(root, { openRefs, onSelect, onCta }) {
  function card(item) {
    return el('div', { class: 'card' },
      el('h2', {}, item.title),
      (item.text || []).map((t) => el('p', {}, t)),
      item.list && el('ul', { class: 'clean' }, item.list.map((t) => el('li', {}, t))),
      item.after && el('p', {}, item.after),
      el('p', {}, 'Sources ', cites(item.cite, openRefs)));
  }

  function render(chapter, index, selectedId) {
    const slot = el('div', { id: 'detail', 'aria-live': 'polite' });
    const chips = chapter.items && el('div', { class: 'choices', role: 'group', 'aria-label': chapter.groupLabel },
      chapter.items.map((item) => el('button', { type: 'button', class: 'chip', 'data-id': item.id, 'aria-pressed': 'false', onclick: () => onSelect(item.id) }, item.label)));
    const closing = chapter.id === 'closing' && el('div', {},
      el('h3', {}, 'Trusted places to read more'),
      el('ul', { class: 'clean' },
        [REFERENCES[1], REFERENCES[4], REFERENCES[7], REFERENCES[8], { ...SUPPORT, title: 'Patient and family support' }]
          .map((r) => el('li', {}, el('a', { href: r.url, target: '_blank', rel: 'noopener' }, `${r.org}: ${r.title}`)))));

    root.replaceChildren(el('article', { class: 'chapter' },
      el('p', { class: 'kicker' }, `Chapter ${String(index + 1).padStart(2, '0')} \u00b7 ${chapter.nav}`),
      el('h1', { tabindex: '-1' }, chapter.title),
      el('p', { class: 'lede' }, chapter.lede, cites(chapter.cite, openRefs)),
      chapter.groupLabel && el('h3', {}, chapter.groupLabel),
      chips, chapter.items && slot,
      (chapter.body || []).map((t) => el('p', {}, t, cites(chapter.bodyCite, openRefs))),
      chapter.quote && el('p', { class: 'quote' }, chapter.quote),
      chapter.cta && el('button', { type: 'button', class: 'cta', onclick: onCta }, chapter.cta),
      closing,
      chapter.note && el('p', { class: 'note' }, chapter.note)));
    root.scrollTop = 0;
    if (selectedId) select(chapter, selectedId);
  }

  function select(chapter, id) {
    const item = chapter.items.find((i) => i.id === id);
    if (!item) return;
    root.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
    root.querySelector('#detail').replaceChildren(card(item));
  }
  return { render, select };
}
