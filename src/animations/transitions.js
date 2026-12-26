// All tweening goes through here so reduced motion is honoured in one place.
import { motion } from '../utils/motion.js';

const gsap = window.gsap;
export function tween(target, vars) {
  if (motion.reduced) {
    const { duration, delay, ease, onComplete, ...values } = vars;
    gsap.killTweensOf(target, Object.keys(values).join(','));
    gsap.set(target, values);
    onComplete?.();
    return null;
  }
  return gsap.to(target, { ease: 'power2.inOut', duration: 1.4, overwrite: 'auto', ...vars });
}

export function revealPanel(root) {
  if (motion.reduced) return;
  gsap.fromTo(root.querySelectorAll('.chapter > *'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity' });
}
