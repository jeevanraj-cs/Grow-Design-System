// Small colour helpers (no dependencies): hex <-> OKLab, mixing, WCAG contrast.

export function hexToRgba(hex) {
  const h = hex.replace('#', '');
  const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return [...rgb, h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
}

const toHex2 = (x) => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, '0');
export function rgbaToHex([r, g, b, a = 1]) {
  return '#' + toHex2(r) + toHex2(g) + toHex2(b) + (a < 1 ? toHex2(a) : '');
}

const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function rgbToOklab([r, g, b]) {
  [r, g, b] = [r, g, b].map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabToRgb([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((c) => gam(Math.min(1, Math.max(0, c))));
}

/** Perceptual mix of two opaque colours in OKLab. t = 0 -> a, t = 1 -> b. */
export function mixOklab(hexA, hexB, t = 0.5) {
  const A = rgbToOklab(hexToRgba(hexA)), B = rgbToOklab(hexToRgba(hexB));
  return rgbaToHex(oklabToRgb(A.map((v, i) => v + (B[i] - v) * t)));
}

export function luminance(hex) {
  const [r, g, b] = hexToRgba(hex).map((c, i) => (i < 3 ? (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4) : c));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2.x contrast ratio; a translucent foreground is composited over the background first. */
export function contrast(fgHex, bgHex) {
  const bg = hexToRgba(bgHex), fg = hexToRgba(fgHex);
  const over = fg.slice(0, 3).map((c, i) => c * fg[3] + bg[i] * (1 - fg[3]));
  const a = luminance(rgbaToHex(over)), b = luminance(rgbaToHex(bg));
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
