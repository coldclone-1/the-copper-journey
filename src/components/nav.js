// Chapter rail, previous/next buttons and progress indicator.
import { el } from '../utils/dom.js';

export function createNav(chapters, go) {
  const rail = document.getElementById('rail');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const bar = document.getElementById('bar');
  const visited = new Set();
  let current = 0;
  const buttons = chapters.map((c, i) => {
    const b = el('button', { type: 'button', 'aria-label': `Chapter ${i + 1}: ${c.nav}`, title: c.nav, onclick: () => go(i) }, el('b'), el('span', {}, c.nav));
    rail.append(el('li', {}, b));
    return b;
  });
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  return {
    update(i) {
      current = i; visited.add(i);
      buttons.forEach((b, n) => {
        b.classList.toggle('done', visited.has(n) && n !== i);
        n === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
      });
      prev.disabled = i === 0;
      next.disabled = i === chapters.length - 1;
      bar.style.width = `${((i + 1) / chapters.length) * 100}%`;
    },
    reset() { visited.clear(); },
  };
}
