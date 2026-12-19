// Run with node docs/export-art.mjs. Extract existing inline vectors only.
// The site continues to use index.html. These public references are static.
import { readFileSync, writeFileSync } from 'node:fs';

const source = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const output = (path, text) => writeFileSync(new URL(path, import.meta.url), text + '\n');
const xmlns = 'xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"';
const scene = source.match(/<svg class="portrait-scene"[^>]*>([\s\S]*?)<\/svg>/);
if (!scene || !scene[0].includes('viewBox="-170 54 980 481"')) {
  throw Error('Review the circuit crop before exporting a changed scene');
}
const colors = { ring: '#42c5ff', traces: '#42c5ff', disc: '#1e3366', 'hero-bg': '#101b36',
  surface: '#ffffff', accent: '#0068ba' };
function resolveColors(text) {
  return text.replace(/var\(--([a-z-]+)\)/g, (_, key) => {
    if (!colors[key]) throw Error('Add a reference color for ' + key);
    return colors[key];
  });
}
const art = resolveColors(scene[1]
  .replace(/<filter id="portrait-tone"[\s\S]*?<\/filter>/, '')
  .replace(/<image id="portrait-source"[^>]*\/>/, '')
  .replaceAll(' href="#', ' xlink:href="#')
  .replace(/[ \t]+$/gm, '').trim());
if (/<image|<script|<foreignObject|href="(?!#)/i.test(art)) throw Error('Review external content');
output('hero-circuit.svg', `<svg ${xmlns} width="980" height="481" viewBox="-170 54 980 481">
  <title>Corporate Hybrid · Circuit layer</title>
  <desc>Static routes, timing traces and instrument rings behind the portrait.</desc>
  <rect id="background" x="-170" y="54" width="980" height="481" fill="#101b36"/>
  ${art}
</svg>`);

const symbols = [...source.matchAll(/<symbol id="([\w-]+)"[^>]*>[\s\S]*?<\/symbol>/g)];
if (!symbols.length) throw Error('No inline symbols found');
const sheet = [], width = 940, height = 120 + 106 * Math.ceil(symbols.length / 6);
sheet.push(`<svg ${xmlns} width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <title>Portfolio icon reference</title>
  <defs>
    ${symbols.map(s => resolveColors(s[0])).join("\n    ")}
  </defs>
  <rect width="100%" height="100%" fill="#f5f7fb"/>
  <path d="M0 0h940v74H0z" fill="#101b36"/>
  <text x="28" y="46" font-family="Arial, sans-serif" font-weight="bold" font-size="24" fill="white">Portfolio icons</text>
  <text x="912" y="44" font-family="monospace" font-size="15" fill="#42c5ff" text-anchor="end">${symbols.length} SVG SYMBOLS</text>`);
symbols.forEach(([, id], i) => {
  const x = 23 + i % 6 * 150, y = 94 + Math.floor(i / 6) * 106;
  sheet.push(`  <g transform="translate(${x} ${y})">
    <rect width="142" height="98" rx="10" fill="white" stroke="#d3ddeb"/>
    <use xlink:href="#${id}" x="39" y="15" width="64" height="38" color="#0068ba" fill="none" stroke="#0068ba" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="71" y="78" text-anchor="middle" font-family="monospace" font-size="14" fill="#112955">#${id}</text>
  </g>`);
});
sheet.push('</svg>');
output('icons.svg', sheet.join('\n'));
