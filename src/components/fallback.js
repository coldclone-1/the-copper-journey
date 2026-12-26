// Still illustration used when WebGL is unavailable. All text stays in the panel.
export function createFallback(root) {
  const rings = [40, 80, 120].map((r, i) => `<ellipse cx="200" cy="260" rx="${r + 30}" ry="${r * (0.5 + i * 0.15)}" fill="none" stroke="${i === 1 ? '#4e9a98' : '#d6aa6b'}" opacity=".6"/>`).join('');
  const orb = `${rings}<circle cx="200" cy="260" r="34" fill="#c47a46"/>`;
  return {
    show(id) {
      if (!['element', 'closing', 'diagnosis', 'treatment'].includes(id)) {
        root.innerHTML = '<img src="assets/images/anatomy.jpg" alt="">';
        return;
      }
      root.innerHTML = `<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid meet">${orb}</svg>`;
    },
  };
}
