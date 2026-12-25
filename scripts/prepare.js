// Copies the PDF library and fonts out of node_modules so the app works offline.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'app', 'vendor');
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(root, 'node_modules/jspdf/dist/jspdf.umd.min.js'), path.join(out, 'jspdf.umd.min.js'));

const fonts = ['bebas-neue', 'caveat', 'lobster', 'merriweather', 'montserrat', 'oswald',
  'pacifico', 'permanent-marker', 'press-start-2p', 'special-elite'];
let css = '';
for (const name of fonts) {
  const dir = path.join(root, 'node_modules/@fontsource', name);
  for (const weight of [400, 700]) {
    const sheet = path.join(dir, `latin-${weight}.css`);
    if (!fs.existsSync(sheet)) continue;
    css += fs.readFileSync(sheet, 'utf8').replace(/url\(\.\/files\/([^)]+)\)/g, (_, file) => {
      fs.copyFileSync(path.join(dir, 'files', file), path.join(out, file));
      return `url(./${file})`;
    });
  }
}
fs.writeFileSync(path.join(out, 'fonts.css'), css);
