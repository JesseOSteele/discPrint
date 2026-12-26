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

// Bundles everything in templates/ so the app can list it.
const folder = path.join(root, 'templates');
const templates = fs.readdirSync(folder).filter((f) => f.endsWith('.json')).sort().map((f) => {
  const t = JSON.parse(fs.readFileSync(path.join(folder, f), 'utf8'));
  if (typeof t.name !== 'string' || typeof t.design !== 'object') throw new Error(`templates/${f} is not a discPrint template`);
  return { name: t.name, design: t.design };
});
fs.writeFileSync(path.join(out, 'templates.js'), `window.TEMPLATES = ${JSON.stringify(templates)};\n`);

// The version shown under the openBench button.
fs.appendFileSync(path.join(out, 'templates.js'), `window.APP_VERSION = ${JSON.stringify(require('../package.json').version)};\n`);
