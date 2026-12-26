// One shared motion setting: follows the OS preference, with a manual override.
const query = matchMedia('(prefers-reduced-motion: reduce)');
export const motion = { reduced: query.matches };
query.addEventListener?.('change', (e) => { motion.reduced = e.matches; });
