// Menyalin Lucide dan font ke folder www supaya aplikasi berjalan 100% offline.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const nm = (...p) => path.join(root, 'node_modules', ...p);
const www = (...p) => path.join(root, 'www', ...p);

fs.mkdirSync(www('vendor'), { recursive: true });
fs.mkdirSync(www('fonts'), { recursive: true });
fs.copyFileSync(nm('lucide', 'dist', 'umd', 'lucide.min.js'), www('vendor', 'lucide.min.js'));

const fonts = [
  { pkg: 'instrument-serif', family: 'Instrument Serif', faces: [['400', 'normal'], ['400', 'italic']] },
  { pkg: 'playfair-display', family: 'Playfair Display', faces: [['500', 'normal'], ['600', 'normal'], ['400', 'italic']] },
  { pkg: 'plus-jakarta-sans', family: 'Plus Jakarta Sans', faces: [['400', 'normal'], ['500', 'normal'], ['600', 'normal'], ['700', 'normal']] },
];
let css = '';
for (const f of fonts) {
  for (const [w, style] of f.faces) {
    const file = `${f.pkg}-latin-${w}-${style}.woff2`;
    const from = nm('@fontsource', f.pkg, 'files', file);
    if (!fs.existsSync(from)) { console.warn('Font tidak ditemukan:', file); continue; }
    fs.copyFileSync(from, www('fonts', file));
    css += `@font-face{font-family:'${f.family}';font-style:${style};font-weight:${w};font-display:swap;src:url('${file}') format('woff2');}\n`;
  }
}
fs.writeFileSync(www('fonts', 'fonts.css'), css);
console.log('Vendor dan font disalin.');
