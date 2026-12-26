// HTML buttons pinned to 3D positions, so they stay keyboard and touch friendly.
import { el } from '../utils/dom.js';

export function createHotspots(root, onSelect) {
  let spots = [];
  return {
    set(list) {
      spots = list.map((s) => ({ ...s, node: el('button', { type: 'button', class: 'hot' + (s.flip ? ' flip' : ''), 'aria-label': s.label, 'aria-pressed': 'false', tabindex: '-1', onclick: () => onSelect(s.id) }, el('i'), el('span', {}, s.label)) }));
      root.replaceChildren(...spots.map((s) => s.node));
    },
    select(id) { spots.forEach((s) => s.node.setAttribute('aria-pressed', String(s.id === id))); },
    update(project) {
      const panel = document.getElementById('panel').getBoundingClientRect();
      for (const s of spots) {
        const p = project(s.position);
        const x = s.flip ? p.x - s.node.offsetWidth + 24 : p.x;
        const covered = innerWidth > 820 ? p.x > panel.left - 16 : p.y > panel.top + 24;
        s.node.style.transform = `translate(${x}px, ${p.y}px)`;
        s.node.style.visibility = p.visible && !covered && p.y > 64 && p.y < innerHeight - 90 ? 'visible' : 'hidden';
      }
    },
  };
}
