export function hasWebGL() {
  if (location.hash === '#nowebgl') return false; // lets you preview the fallback
  try { return !!document.createElement('canvas').getContext('webgl2'); }
  catch { return false; }
}
