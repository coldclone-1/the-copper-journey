// Application controller: chapter state, navigation and input.
import { CHAPTERS } from './src/content/chapters.js';
import { createPanel } from './src/components/panel.js';
import { createNav } from './src/components/nav.js';
import { createHotspots } from './src/components/hotspots.js';
import { createReferences } from './src/components/references.js';
import { createFallback } from './src/components/fallback.js';
import { revealPanel } from './src/animations/transitions.js';
import { motion } from './src/utils/motion.js';
import { hasWebGL } from './src/utils/webgl.js';

const $ = (id) => document.getElementById(id);
const panelRoot = $('panel');
let index = -1, selected = null, world = null, busy = false;
const fallback = createFallback($('fallback'));
const hotspots = createHotspots($('hotspots'), select);
const openRefs = createReferences($('refs'));
const panel = createPanel(panelRoot, { openRefs, onSelect: select, onCta: cta });
const nav = createNav(CHAPTERS, (i) => go(i));

function useFallback() {
  world = null;
  document.body.classList.add('no-webgl');
  if (index >= 0) fallback.show(CHAPTERS[index].id);
}

async function start() {
  if (hasWebGL()) {
    try {
      const { createWorld } = await import('./src/scenes/world.js');
      world = createWorld($('stage'), { hotspots, onLost: useFallback, onCore: cta });
    } catch (error) { console.error(error); useFallback(); }
  } else useFallback();
  const fromHash = CHAPTERS.findIndex((c) => `#${c.id}` === location.hash);
  go(Math.max(0, fromHash), false);
}

function go(i, focus = true) {
  if (i < 0 || i >= CHAPTERS.length || (i === index && focus)) return;
  busy = false;
  index = i;
  const chapter = CHAPTERS[i];
  // Comparison and treatment chapters open on their first state; others wait for a choice.
  selected = ['balance', 'change', 'treatment'].includes(chapter.id) ? chapter.items[0].id : null;
  panel.render(chapter, i, selected);
  nav.update(i);
  if (world) {
    hotspots.set(world.anchors(chapter.id, chapter.items));
    world.measure();
    world.show(chapter.id, selected);
  } else fallback.show(chapter.id);
  revealPanel(panelRoot);
  if (location.hash !== '#nowebgl') { try { history.replaceState(null, '', `#${chapter.id}`); } catch { /* sandboxed frames may refuse */ } }
  if (focus) panelRoot.querySelector('h1').focus({ preventScroll: true });
  $('live').textContent = `Chapter ${i + 1} of ${CHAPTERS.length}: ${chapter.nav}`;
}

function select(id) {
  const chapter = CHAPTERS[index];
  selected = id;
  panel.select(chapter, id);
  world?.show(chapter.id, id);
  // On small screens, bring the explanation into view.
  if (innerWidth <= 820) panelRoot.querySelector('.choices')?.scrollIntoView({ block: 'start', behavior: motion.reduced ? 'auto' : 'smooth' });
}

function cta() {
  if (CHAPTERS[index].id === 'closing') { nav.reset(); go(0); return; }
  if (busy) return;
  if (!world || motion.reduced) return go(index + 1);
  busy = true;
  world.expand(() => { if (busy) go(1); });
}

$('home').addEventListener('click', () => go(0));
$('refsBtn').addEventListener('click', () => openRefs());
addEventListener('hashchange', () => { const i = CHAPTERS.findIndex((c) => `#${c.id}` === location.hash); if (i >= 0) go(i); });
addEventListener('keydown', (e) => {
  if ($('refs').open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight') go(index + 1);
  if (e.key === 'ArrowLeft') go(index - 1);
});

let touch = null;
$('stage').addEventListener('touchstart', (e) => { touch = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
$('stage').addEventListener('touchend', (e) => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch[0], dy = e.changedTouches[0].clientY - touch[1];
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
  touch = null;
});

const motionBtn = $('motionBtn');
const paintMotion = () => { motionBtn.setAttribute('aria-pressed', String(motion.reduced)); document.documentElement.classList.toggle('reduce', motion.reduced); };
motionBtn.addEventListener('click', () => { motion.reduced = !motion.reduced; paintMotion(); });
paintMotion();
start();
