import fs from 'node:fs';
import path from 'node:path';

const base = (process.argv[2] || '/rajatkarnani').replace(/\/+$/, '');
const root = path.resolve(process.argv[3] || 'dist');

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walk(p);
    } else if (/\.(html|js|mjs|css|xml)$/i.test(ent.name)) {
      let s = fs.readFileSync(p, 'utf8');
      // Prefix root-relative href/src/content attributes without double-prefixing or breaking //protocol-relative URLs
      s = s.replace(
        new RegExp(`(href|src|content)="/(?!\/|${base.slice(1)}(?:/|"|$))`, 'g'),
        `$1="${base}/`
      );
      // Prefix inline single/backtick CLI links like link('/about/', ...) and link(`/works/${slug}/`, ...)
      s = s.replace(
        new RegExp(`link\\('/(?!\/|${base.slice(1)}(?:/|'|$))`, 'g'),
        `link('${base}/`
      );
      s = s.replace(
        new RegExp('link\\(`/(?!\\/|' + base.slice(1) + '(?:/|`|$))', 'g'),
        `link(\`${base}/`
      );
      // Prefix CLI internal-link close check
      s = s.replaceAll("startsWith('/')", `startsWith('${base}/')`);
      // Also rewrite CSS url(/_astro/...)
      s = s.replace(
        new RegExp(`url\\((['"]?)/(?!\/|${base.slice(1)}(?:/|\\)|['"]|$))`, 'g'),
        `url($1${base}/`
      );
      fs.writeFileSync(p, s, 'utf8');
    }
  }
}

walk(root);
fs.writeFileSync(path.join(root, '.nojekyll'), '');
console.log(`Rewrote internal paths in ${root} for base ${base}`);
