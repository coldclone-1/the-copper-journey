import { el } from '../utils/dom.js';
import { REFERENCES, SUPPORT } from '../content/references.js';

export function createReferences(dialog) {
  dialog.append(
    el('h2', { id: 'refsTitle' }, 'Sources and further reading'),
    el('p', { class: 'note' }, 'Content compiled December 2026. It has not yet been reviewed by a clinician.'),
    el('ol', {}, REFERENCES.map((r) => el('li', { id: `ref-${r.id}`, value: r.id, tabindex: '-1' },
      el('a', { href: r.url, target: '_blank', rel: 'noopener' }, r.title), el('small', {}, r.org)))),
    el('p', {}, 'Patient support: ', el('a', { href: SUPPORT.url, target: '_blank', rel: 'noopener' }, SUPPORT.org)),
    el('button', { type: 'button', class: 'cta', onclick: () => dialog.close() }, 'Close'));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  return (id) => { dialog.showModal(); if (id) dialog.querySelector(`#ref-${id}`)?.focus(); };
}
