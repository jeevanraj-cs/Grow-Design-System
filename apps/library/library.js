// Grow library docs — reads the generated token outputs, no build step, no dependencies.
//   /packages/tokens/dist/json/tokens.json   (npm run tokens:build)
//   /specs/index.json                        (npm run tokens:import -> figma-components-to-dtcg)

const FIGMA_FILE = 'vXvACXdIkny3pptMBxRP4D';
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const figmaUrl = (node) => `https://www.figma.com/design/${FIGMA_FILE}/?node-id=${String(node).replace(':', '-')}`;
const cssVar = (path) => '--g-' + path.split('.').filter((s, i, a) => !(s === 'default' && i === a.length - 1)).join('-');
const v = (path) => `var(${cssVar(path)})`;

const [tokens, specs] = await Promise.all([
  fetch('/packages/tokens/dist/json/tokens.json').then((r) => r.json()),
  fetch('/specs/index.json').then((r) => r.json()),
]);

// ---------------------------------------------------------------- data
const components = {}; // slug -> { groups: { key: { prop: {value, token, figma, path} } } }
for (const [path, t] of Object.entries(tokens.components)) {
  const [c, g, p] = path.split('.');
  ((components[c] ??= {})[g] ??= {})[p] = { ...t, path };
}
const meta = Object.fromEntries(specs.components.map((c) => [c.component, c]));
const auditFor = (slug, group, prop) => (meta[slug]?.audit ?? []).filter((a) => a.group === group && a.token === prop);
const px = (t) => (t ? parseFloat(t.value) : 0);

const CATEGORIES = [
  ['Actions', ['button', 'icon-button', 'button-group']],
  ['Inputs', ['input', 'textarea', 'searchbar', 'combobox', 'otp', 'checkbox', 'switch', 'form-control', 'file-upload', 'calendar']],
  ['Display', ['badge', 'count-badge', 'avatar', 'card', 'metric-card', 'table', 'separator']],
  ['Navigation', ['tabs', 'breadcrumb', 'pagination', 'side-nav', 'top-nav', 'stepper']],
  ['Disclosure', ['accordion', 'collapsible']],
  ['Feedback & overlays', ['tooltip', 'dialog', 'snackbar', 'inline-message']],
];
const listed = new Set(CATEGORIES.flatMap(([, l]) => l));
const extra = Object.keys(meta).filter((c) => !listed.has(c));
if (extra.length) CATEGORIES.push(['Other', extra]);

const FOUNDATIONS = [
  ['colors', 'Colour'],
  ['theme', 'Theme'],
  ['spacing', 'Spacing'],
  ['radius', 'Radius'],
  ['typography', 'Typography'],
  ['sizes', 'Icons, borders & opacity'],
];

// ---------------------------------------------------------------- icons
const I = {
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  chevron: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  right: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  left: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  alert: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h.01"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/></svg>',
  upload: '<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Z"/><path d="M14 3v5h5"/></svg>',
  users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/></svg>',
  figma: '<svg viewBox="0 0 24 24"><path d="M9 3h3v6H9a3 3 0 0 1 0-6ZM12 3h3a3 3 0 0 1 0 6h-3ZM9 9h3v6H9a3 3 0 0 1 0-6ZM12 12a3 3 0 1 1 3 3 3 3 0 0 1-3-3ZM9 15h3v3a3 3 0 1 1-3-3Z"/></svg>',
};
const icon = (name, size) => `<span style="display:inline-flex;font-size:${size};line-height:0">${I[name]}</span>`;

// ---------------------------------------------------------------- theme controls
const root = document.documentElement;
const params = new URLSearchParams(location.search);
const state = { product: localStorage.getItem('g-product') ?? tokens.defaults.product, theme: localStorage.getItem('g-theme') ?? tokens.defaults.theme };
if (params.get('product')) state.product = params.get('product');
if (params.get('theme')) state.theme = params.get('theme');
function applyTheme() {
  root.dataset.gProduct = state.product;
  root.dataset.gTheme = state.theme;
  localStorage.setItem('g-product', state.product);
  localStorage.setItem('g-theme', state.theme);
  $('#product').value = state.product;
  $('#theme').value = state.theme;
  if (/^foundations\/(colors|theme)/.test(route())) keepScroll(render);
}
$('#product').innerHTML = Object.keys(tokens.products).map((p) => `<option value="${p}">${p}</option>`).join('');
$('#theme').innerHTML = Object.keys(tokens.themes).map((t) => `<option value="${t}">${t}</option>`).join('');
$('#product').onchange = (e) => { state.product = e.target.value; applyTheme(); };
$('#theme').onchange = (e) => { state.theme = e.target.value; applyTheme(); };
$('#mode').onclick = () => {
  const [mode, ...rest] = state.theme.split('-');
  const flipped = [mode === 'dark' ? 'light' : 'dark', ...rest].join('-');
  state.theme = tokens.themes[flipped] ? flipped : Object.keys(tokens.themes).find((t) => t.startsWith(mode === 'dark' ? 'light' : 'dark')) ?? state.theme;
  applyTheme();
};
$('#menu').onclick = () => $('.sidebar').classList.toggle('open');

// ---------------------------------------------------------------- copy + toast
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1400);
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-copy]');
  if (!el) return;
  navigator.clipboard?.writeText(el.dataset.copy);
  toast(el.dataset.copy.length > 48 || el.dataset.copy.includes('\n') ? 'Copied code' : 'Copied ' + el.dataset.copy);
});
const copyBtn = (text, label = text) => `<button class="copy mono" data-copy="${esc(text)}" title="Copy">${esc(label)}</button>`;

// ---------------------------------------------------------------- navigation
const route = () => location.hash.replace(/^#\/?/, '');
function navHtml(filter = '') {
  const f = filter.toLowerCase();
  const link = (href, label, extra = '') =>
    !f || label.toLowerCase().includes(f) ? `<a class="nav-link" href="#/${href}"${route() === href ? ' aria-current="page"' : ''}>${esc(label)}${extra}</a>` : '';
  const gs = [link('', 'Overview'), ...DOCS.map(([k, l]) => link('docs/' + k, l))].join('');
  let h = gs ? `<div class="nav-group"><span>Getting started</span>${gs}</div>` : '';
  const fl = FOUNDATIONS.map(([k, l]) => link('foundations/' + k, l)).join('');
  if (fl) h += `<div class="nav-group"><span>Foundations</span>${fl}</div>`;
  for (const [cat, list] of CATEGORIES) {
    const items = list.filter((c) => meta[c]).map((c) => link('components/' + c, meta[c].title, meta[c].audit.length ? '<i class="dot" title="Figma spacing issues"></i>' : '')).join('');
    if (items) h += `<div class="nav-group"><span>${esc(cat)}</span>${items}</div>`;
  }
  const rep = link('reports/audit', 'Figma spacing audit', `<span class="count">${specs.components.reduce((n, c) => n + c.audit.length, 0)}</span>`);
  if (rep) h += `<div class="nav-group"><span>Reports</span>${rep}</div>`;
  return h;
}
$('#nav-filter').oninput = (e) => ($('#nav').innerHTML = navHtml(e.target.value));
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); $('#nav-filter').focus(); }
});

// ---------------------------------------------------------------- pages
const pages = {};

// ---------------------------------------------------------------- guide docs (Markdown in the repo, rendered here)
const DOCS = [
  ['introduction', 'Introduction', '/docs/guide/introduction.md'],
  ['about', 'About Grow DS', '/docs/guide/about.md'],
  ['quickstart', 'Quickstart', '/docs/guide/quickstart.md'],
  ['rules', 'Rules', '/docs/guide/rules.md'],
  ['changelog', 'Changelog', '/CHANGELOG.md'],
  ['license', 'License', '/LICENSE.md'],
];
const GUIDE = { color: '/docs/guide/color.md', theme: '/docs/guide/theming.md' };
const docText = Object.fromEntries(await Promise.all(
  [...DOCS.map(([k, , u]) => [k, u]), ...Object.entries(GUIDE)].map(async ([k, u]) => [k, await fetch(u).then((r) => (r.ok ? r.text() : `# Missing\n\n\`${u}\` was not found.`))]),
));
const slugify = (t) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`);
  s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i])}</code>`);
}
const task = (t) => t.replace(/^\[( |x)\]\s+/i, (_, x) => `<input type="checkbox" disabled${x.trim() ? ' checked' : ''}> `);
const codeBlock = (lang, code) =>
  `<div class="code-block"><div class="code-head"><span class="muted">${esc(lang || 'code')}</span><span class="spacer"></span><button class="btn-copy" type="button" data-copy="${esc(code)}">Copy</button></div><pre class="code">${esc(code)}</pre></div>`;
function md(src) {
  const lines = src.replace(/\r/g, '').split('\n');
  const out = [];
  const isList = (l) => /^\s*([-*]|\d+\.)\s+/.test(l);
  const isBlock = (l) => /^(```|#{1,4}\s|\||>|---+\s*$)/.test(l) || isList(l);
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    let m;
    if (!l.trim() || /^\[[^\]]+\]:\s/.test(l)) { i++; continue; }
    if (l.startsWith('```')) {
      const lang = l.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]);
      i++;
      out.push(codeBlock(lang, buf.join('\n')));
    } else if ((m = l.match(/^(#{1,4})\s+(.*)/))) {
      const text = m[2].replace(/\[([^\]]+)\]/g, '$1');
      out.push(`<h${m[1].length} id="${slugify(text)}">${inline(text)}</h${m[1].length}>`);
      i++;
    } else if (/^---+\s*$/.test(l)) {
      out.push('<hr>');
      i++;
    } else if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      out.push(`<div class="table-wrap"><table><thead><tr>${cells(rows[0]).map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${rows.slice(2).map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (l.startsWith('>')) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>${md(buf.join('\n'))}</blockquote>`);
    } else if (isList(l)) {
      const stack = [];
      let html = '';
      while (i < lines.length && (isList(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
        const ln = lines[i++];
        const mm = ln.match(/^(\s*)([-*]|\d+\.)\s+(.*)/);
        if (!mm) { html = html.replace(/<\/li>$/, ` ${inline(ln.trim())}</li>`); continue; }
        const ind = mm[1].length;
        const tag = /\d/.test(mm[2]) ? 'ol' : 'ul';
        if (!stack.length || ind > stack.at(-1).ind) {
          if (stack.length) html = html.replace(/<\/li>$/, '');
          html += `<${tag}>`;
          stack.push({ ind, tag });
        } else {
          while (stack.length > 1 && ind < stack.at(-1).ind) html += `</${stack.pop().tag}></li>`;
        }
        html += `<li>${task(inline(mm[3]))}</li>`;
      }
      while (stack.length) { const t = stack.pop(); html += `</${t.tag}>${stack.length ? '</li>' : ''}`; }
      out.push(html.replace(/<li><input/g, '<li class="task"><input'));
    } else {
      const buf = [];
      while (i < lines.length && lines[i].trim() && !isBlock(lines[i])) buf.push(lines[i++]);
      out.push(`<p>${inline(buf.join(' '))}</p>`);
    }
  }
  return out.join('\n');
}
// Article with an "On this page" list of its h2s (buttons, because the hash is the router).
function prose(text, extra = '') {
  const body = md(text);
  const heads = [...body.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)];
  const toc = heads.length > 2 ? `<nav class="toc" aria-label="On this page"><span>On this page</span>${heads.map(([, id, t]) => `<button type="button" data-target="${id}">${t.replace(/<[^>]+>/g, '')}</button>`).join('')}</nav>` : '';
  return `<div class="doc${toc ? ' has-toc' : ''}"><article class="prose">${body}${extra}</article>${toc}</div>`;
}
for (const [k, title] of DOCS) pages['docs/' + k] = () => ({ crumbs: ['Getting started', title], html: prose(docText[k]) });


pages[''] = () => {
  const auditN = specs.components.reduce((n, c) => n + c.audit.length, 0);
  const total = Object.keys(tokens.cssVariables).length;
  const cards = [
    [Object.keys(tokens.products).length, 'Products', Object.keys(tokens.products).join(' · ')],
    [Object.keys(tokens.themes).length, 'Themes', 'light / dark × warm, cool, neutral'],
    [total, 'CSS variables', 'foundation, brand, theme, component'],
    [specs.components.length, 'Components', 'layout from Figma Grow - DS'],
  ];
  return {
    crumbs: ['Overview'],
    html: `
    <h1>Grow Design System</h1>
    <p class="lead">Tokens, styles and components for FlowStax, FinStax, LaunchPad and HelpStax — Vue and Flutter first, React later.
      Every colour, padding, gap and radius on these pages comes from Figma and is generated, not hand-written.</p>
    <div class="cards">${cards.map(([n, l, d]) => `<div class="card"><div class="num">${n}</div><div class="label">${l}</div><p style="margin-top:var(--g-gap-2)">${esc(d)}</p></div>`).join('')}</div>
    ${auditN ? `<p class="meta"><a class="pill warn" href="#/reports/audit">${auditN} Figma layout values need fixing</a></p>` : ''}

    <h2>Use the tokens</h2>
    <div class="tabs-code">
      <pre class="code">&lt;link rel="stylesheet" href="node_modules/@grow/tokens/dist/css/grow.css"&gt;
&lt;html data-g-product="flowstax" data-g-theme="light-warm"&gt;

.my-card {
  background: var(--g-layer-01);
  color: var(--g-text-primary);
  padding: var(--g-card-info-padding-y) var(--g-card-info-padding-x);
  border-radius: var(--g-card-info-radius);
}</pre>
      <pre class="code">import { vars, applyTheme } from '@grow/tokens';
applyTheme({ product: 'finstax', theme: 'dark-cool' });
vars.button['size-40']['padding-x'];   // "var(--g-button-size-40-padding-x)"</pre>
      <pre class="code">GrowTheme(product: GrowProduct.flowstax, mode: GrowThemeMode.lightWarm, child: app);
final m = GrowButtonTokens.size40;      // paddingX: 16, paddingY: 10, gap: 6, radius: 6
color: context.grow.theme.textPrimary;</pre>
    </div>

    <h2>Components</h2>
    <div class="cards">${CATEGORIES.flatMap(([, l]) => l).filter((c) => meta[c]).map((c) => `
      <a class="card" href="#/components/${c}">
        <div class="thumb">${thumb(c)}</div>
        <h4>${esc(meta[c].title)}</h4>
        <p>${Object.keys(components[c] ?? {}).length} variants · ${Object.values(components[c] ?? {}).reduce((n, g) => n + Object.keys(g).length, 0)} tokens${meta[c].audit.length ? ` · <span style="color:var(--g-text-alert)">${meta[c].audit.length} to fix</span>` : ''}</p>
      </a>`).join('')}</div>`,
  };
};

// ---------- foundations
const THEME_GROUPS = ['background', 'layer', 'text', 'icon', 'border', 'field', 'link', 'focus', 'separator', 'support', 'button', 'chip'];
pages['foundations/colors'] = () => {
  const cs = getComputedStyle(root);
  const sw = (path) => {
    const name = cssVar(path);
    const val = cs.getPropertyValue(name).trim();
    return `<button class="swatch" data-copy="var(${name})"><i style="background:var(${name})"></i><div><b>${esc(path)}</b><span>${esc(val || '—')}</span></div></button>`;
  };
  const themePaths = Object.keys(tokens.themes[state.theme]);
  const brandPaths = Object.keys(tokens.products[state.product]).filter((p) => /^#|^rgb/.test(String(tokens.products[state.product][p])));
  let html = `<h2>Brand · ${esc(state.product)} <span class="muted">· theme ${esc(state.theme)}</span></h2><div class="swatches">${brandPaths.map(sw).join('')}</div>`;
  for (const g of THEME_GROUPS) {
    const list = themePaths.filter((p) => p.split('.')[0] === g);
    if (list.length) html += `<h2 style="text-transform:capitalize">${g}</h2><div class="swatches">${list.map(sw).join('')}</div>`;
  }
  return { crumbs: ['Foundations', 'Colour'], html: prose(docText.color, html) };
};

// ---------- theme: every theme (and every product) side by side; each tile sets its own data-g-* attribute
function themeTile(attr, value, sub) {
  return `<div class="theme-tile" ${attr}="${esc(value)}">
    <div class="tt-head"><b>${esc(value)}</b><span class="muted">${esc(sub)}</span>${copyBtn(`${attr}="${value}"`, 'copy')}</div>
    <div class="tt-card">
      <div class="tt-row"><span class="demo-avatar" style="width:32px;height:32px;border-radius:var(--g-radius-full);font-size:12px">AK</span><div><b>Monthly revenue</b><div class="muted" style="font-size:var(--g-font-size-12)">Updated 2 min ago</div></div></div>
      <div class="tt-row">${badge('size-s', 'success', 'toned', true, 'Paid')}${badge('size-s', 'danger', 'toned', true, 'Overdue')}${badge('size-s', 'brand', 'solid', true, 'New')}</div>
      <div class="demo-input" style="height:${T('input', 'size-s', 'height')};padding:0 ${T('input', 'size-s', 'padding-x')};border-radius:${T('input', 'size-s', 'radius')};font-size:var(--g-font-size-12)">Search invoices</div>
      <div class="tt-row">${button('size-32', { text: 'Save', iconL: false })}${button('size-32', { style: 'toned', text: 'Draft', iconL: false })}${button('size-32', { type: 'neutral', style: 'outlined', text: 'Cancel', iconL: false })}</div>
    </div>
  </div>`;
}
pages['foundations/theme'] = () => {
  const themeSub = (t) => `${t.startsWith('dark') ? 'dark' : 'light'} · ${t.includes('cool') ? 'cool' : t.includes('neutral') ? 'grey' : 'warm'}${t.endsWith('-w') ? ' · white page' : ''}`;
  const fonts = (p) => String(tokens.products[p]['font.family.primary'] ?? '').split(',')[0];
  const extra = `<div class="theme-grid">${Object.keys(tokens.themes).map((t) => themeTile('data-g-theme', t, themeSub(t))).join('')}</div>
    <h2 id="products-side-by-side">Products side by side</h2>
    <p>Every product in the theme selected in the header (<code>${esc(state.theme)}</code>).</p>
    <div class="theme-grid">${Object.keys(tokens.products).map((p) => themeTile('data-g-product', p, fonts(p))).join('')}</div>`;
  return { crumbs: ['Foundations', 'Theme'], html: prose(docText.theme, extra) };
};

const foundationOf = (prefix) => Object.entries(tokens.foundation).filter(([p]) => p.startsWith(prefix + '.'));
const scaleRows = (prefix) =>
  foundationOf(prefix)
    .sort((a, b) => parseFloat(a[1]) - parseFloat(b[1]))
    .map(([p, val]) => `<div class="scale-row">${copyBtn(`var(${cssVar(p)})`, cssVar(p))}<span class="mono muted">${esc(val)}</span><div class="bar" style="width:max(2px, ${v(p)})"></div></div>`)
    .join('');
const usedBy = (prefix) => {
  const n = {};
  for (const t of Object.values(tokens.components)) if (t.token?.startsWith(prefix + '.')) n[t.token] = (n[t.token] ?? 0) + 1;
  return Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([p, c]) => `<span class="pill">${esc(p)} · ${c}</span>`).join('');
};
pages['foundations/spacing'] = () => ({
  crumbs: ['Foundations', 'Spacing'],
  html: `<h1>Spacing</h1><p class="lead">Two scales from Figma: <b>padding</b> (inside a component) and <b>gap</b> (between items). Both are 4px based with half steps.
    Component tokens reference these, so changing a step in Figma moves every component that uses it.</p>
    <h2>Padding</h2><p class="meta">${usedBy('padding')}</p><div class="scale" style="margin-top:var(--g-gap-3)">${scaleRows('padding')}</div>
    <h2>Gap</h2><p class="meta">${usedBy('gap')}</p><div class="scale" style="margin-top:var(--g-gap-3)">${scaleRows('gap')}</div>
    <h2>Max width</h2><div class="scale">${foundationOf('max-width').map(([p, val]) => `<div class="scale-row">${copyBtn(`var(${cssVar(p)})`, cssVar(p))}<span class="mono muted">${esc(val)}</span><div class="bar" style="width:calc(${v(p)} / 3)"></div></div>`).join('')}</div>`,
});
pages['foundations/radius'] = () => ({
  crumbs: ['Foundations', 'Radius'],
  html: `<h1>Radius</h1><p class="lead">Corner radius scale. <code>md</code> (6px) is the default for controls, <code>lg</code>/<code>xl</code> for surfaces.</p>
    <p class="meta">${usedBy('radius')}</p>
    <div class="radii" style="margin-top:var(--g-gap-4)">${foundationOf('radius').map(([p, val]) => `<div><div class="radius-box" style="border-radius:${v(p)}"></div><div style="margin-top:var(--g-gap-2)">${copyBtn(`var(${cssVar(p)})`, cssVar(p))}</div><div class="mono muted">${esc(val)}</div></div>`).join('')}</div>`,
});
pages['foundations/typography'] = () => {
  const fam = Object.entries(tokens.products[state.product]).filter(([p]) => p.startsWith('font.family'));
  return {
    crumbs: ['Foundations', 'Typography'],
    html: `<h1>Typography</h1><p class="lead">Font families are per product (Brand Tokens); sizes and weights are shared. Sizes are emitted in rem.</p>
      <h2>Families · ${esc(state.product)}</h2>
      <div class="cards">${fam.map(([p, val]) => `<div class="card"><div style="font-family:${v(p)};font-size:var(--g-font-size-28)">Aa Gg 123</div><div class="label">${copyBtn(`var(${cssVar(p)})`, cssVar(p))} · ${esc(val)}</div></div>`).join('')}</div>
      <h2>Sizes</h2><div class="panel" style="padding:0 var(--g-padding-p-4)">${foundationOf('font.size').map(([p, val]) => `<div class="type-row"><div>${copyBtn(`var(${cssVar(p)})`, cssVar(p))}<div class="mono muted">${esc(val)}</div></div><div style="font-size:${v(p)};line-height:1.2;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">Build products people trust</div></div>`).join('')}</div>
      <h2>Weights</h2><div class="panel" style="padding:0 var(--g-padding-p-4)">${foundationOf('font.weight').map(([p, val]) => `<div class="type-row"><div>${copyBtn(`var(${cssVar(p)})`, cssVar(p))}<div class="mono muted">${esc(val)}</div></div><div style="font-weight:${v(p)};font-size:var(--g-font-size-20)">Grow Design System</div></div>`).join('')}</div>`,
  };
};
pages['foundations/sizes'] = () => ({
  crumbs: ['Foundations', 'Icons, borders & opacity'],
  html: `<h1>Icons, borders & opacity</h1>
    <h2>Icon sizes</h2><div class="cards">${foundationOf('icon-size').map(([p, val]) => `<div class="card" style="display:flex;gap:var(--g-gap-3);align-items:center"><span style="display:inline-flex;width:${v(p)};height:${v(p)};color:var(--g-icon-brand-primary)">${I.settings.replace('<svg', '<svg style="width:100%;height:100%"')}</span><div>${copyBtn(`var(${cssVar(p)})`, cssVar(p))}<div class="mono muted">${esc(val)}</div></div></div>`).join('')}</div>
    <h2>Border widths</h2><div class="cards">${foundationOf('border-width').map(([p, val]) => `<div class="card"><div style="height:32px;border:${v(p)} solid var(--g-border-strong);border-radius:var(--g-radius-md)"></div><div class="label">${copyBtn(`var(${cssVar(p)})`, cssVar(p))} · ${esc(val)}</div></div>`).join('')}</div>
    <h2>Opacity</h2><div class="cards">${foundationOf('opacity').map(([p, val]) => `<div class="card"><div style="height:32px;border-radius:var(--g-radius-md);background:var(--g-background-brand-primary);opacity:${v(p)}"></div><div class="label">${copyBtn(`var(${cssVar(p)})`, cssVar(p))} · ${esc(val)}</div></div>`).join('')}</div>`,
});

// ---------- audit
pages['reports/audit'] = () => {
  const rows = specs.components.flatMap((c) => c.audit.map((a) => ({ ...a, title: c.title })));
  const kinds = { 'off-scale': ['err', 'Off scale'], 'foreign-variable': ['err', 'Foreign variable'], 'wrong-collection': ['', 'Wrong collection'], unbound: ['info', 'Unbound'], 'variable-name': ['', 'Name typo'], 'unknown-variable': ['err', 'Unknown'], missing: ['', 'No layer'] };
  const counts = Object.entries(kinds).map(([k, [cls, l]]) => [k, cls, l, rows.filter((r) => r.kind === k).length]).filter((x) => x[3]);
  return {
    crumbs: ['Reports', 'Figma spacing audit'],
    html: `<h1>Figma spacing audit</h1><p class="lead">Layout values in Grow - DS that are not bound to the right Grow variable. The token build already uses the corrected value
      (the <b>Token</b> column); fixing Figma removes the row on the next export. Same list as <code>reports/component-spacing-audit.md</code>.</p>
      <div class="cards">${counts.map(([, cls, l, n]) => `<div class="card"><div class="num">${n}</div><div class="label"><span class="flag ${cls}">${l}</span></div></div>`).join('')}</div>
      <h2>All rows</h2>
      <div class="table-wrap"><table><thead><tr><th>Component</th><th>Token</th><th>Figma variant · layer</th><th>Figma value</th><th>Issue</th></tr></thead><tbody>
      ${rows.map((r) => `<tr><td><a href="#/components/${r.component}">${esc(r.title)}</a></td><td class="mono">${esc(r.group + '.' + r.token)}</td><td>${esc(r.set)} / ${esc(r.variant)}<div class="muted">${esc(r.layer ?? '')} · ${esc(r.field ?? '')}</div></td><td class="mono">${esc(r.figma)}</td><td><span class="flag ${kinds[r.kind]?.[0] ?? ''}">${esc(kinds[r.kind]?.[1] ?? r.kind)}</span><div class="muted">${esc(r.msg)}</div></td></tr>`).join('')}
      </tbody></table></div>`,
  };
};

// ---------------------------------------------------------------- component helpers
const T = (c, g, p) => v(`${c}.${g}.${p}`);
const has = (c, g, p) => !!components[c]?.[g]?.[p];
const groupsOf = (c, re) => Object.keys(components[c] ?? {}).filter((g) => !re || re.test(g));
const label = (g) => g.replace(/^size-/, '').toUpperCase();

const BTN = {
  brand: { solid: ['button.solid.primary', 'text.on-color'], toned: ['button.toned.primary', 'text.brand-primary'] },
  neutral: { solid: ['button.solid.neutral.neutral', 'text.on-color'], toned: ['button.toned.neutral.neutral', 'text.primary'] },
  danger: { solid: ['button.solid.error.danger', 'text.on-color'], toned: ['button.toned.error.danger', 'text.primary'] },
  warning: { solid: ['button.solid.alert.alert', 'text.on-color'], toned: ['button.toned.alert.alert', 'text.primary'] },
  success: { solid: ['button.solid.success.success', 'text.on-color'], toned: ['button.toned.success.success', 'text.primary'] },
  info: { solid: ['button.solid.info.info', 'text.on-color'], toned: ['button.toned.info.info', 'text.primary'] },
};
function btnColors(type, style) {
  if (style === 'outlined') return `--bg:${v('layer.01')};--bg-h:${v('layer.01-hover')};--bg-a:${v('layer.01-active')};--fg:${v('text.primary')}`;
  if (style === 'ghost') return `--bg:transparent;--bg-h:${v('layer.01-hover')};--bg-a:${v('layer.01-active')};--fg:${type === 'brand' ? v('text.brand-primary') : v('text.primary')}`;
  const [base, fg] = BTN[type][style];
  return `--bg:${v(base + '-default')};--bg-h:${v(base + '-hover')};--bg-a:${v(base + '-active')};--fg:${v(fg)}`;
}
const fontFor = (h) => (h <= 32 ? 'var(--g-font-size-12)' : h <= 40 ? 'var(--g-font-size-14)' : h <= 48 ? 'var(--g-font-size-16)' : 'var(--g-font-size-18)');
function button(g, { type = 'brand', style = 'solid', text = 'Button', iconL = true, iconR = false, disabled = false } = {}) {
  const h = px(components.button[g].height);
  return `<button class="demo-btn" data-style="${style}" ${disabled ? 'disabled' : ''} style="${btnColors(type, style)};height:${T('button', g, 'height')};padding:0 ${T('button', g, 'padding-x')};gap:${T('button', g, 'gap')};border-radius:${T('button', g, 'radius')};font-size:${fontFor(h)}">${iconL ? icon('plus', T('button', g, 'icon-size')) : ''}${esc(text)}${iconR ? icon('chevron', T('button', g, 'icon-size')) : ''}</button>`;
}
const CHIP = { neutral: 'neutral', brand: null, danger: 'error', warning: 'alert', success: 'success', info: 'info' };
function badge(g, status = 'brand', type = 'toned', rounded = false, text = 'Badge') {
  const k = CHIP[status];
  const base = `chip.${type}${k ? '.' + k : ''}`;
  const colors = type === 'solid' ? `--bg:${v(base + '.bg-default')};--fg:${v('text.on-color')}` : `--bg:${v(base + '.bg-default')};--fg:${k ? v('text.primary') : v('text.brand-primary')};--bd:${v(base + '.border')}`;
  const fs = { 'size-s': 10, 'size-m': 12, 'size-l': 14, 'size-xl': 16 }[g] ?? 12;
  return `<span class="demo-badge" style="${colors};padding:${T('badge', g, 'padding-y')} ${T('badge', g, 'padding-x')};gap:${T('badge', g, 'gap')};border-radius:${rounded ? T('badge', 'rounded', 'radius') : T('badge', g, 'radius')};font-size:var(--g-font-size-${fs})">${esc(text)}</span>`;
}
function field(c, g, { label: lab = 'Label', placeholder = 'Placeholder', iconName = null, hint = 'Helper text' } = {}) {
  const fs = { 'size-s': 12, 'size-m': 14, 'size-l': 14, 'size-xl': 16 }[g] ?? 14;
  return `<div class="demo-field" style="gap:${T('input', g, 'label-gap')};width:${T('input', g, 'width')}">
    <label>${esc(lab)}</label>
    <div class="demo-input" style="${c === 'textarea' ? `min-height:${T('textarea', g, 'min-height')};align-items:flex-start` : `height:${T('input', g, 'height')}`};padding:${T(c, g, 'padding-y')} ${T(c, g, 'padding-x')};border-radius:${T(c, g, 'radius')};font-size:var(--g-font-size-${fs})">${iconName ? icon(iconName, 'var(--g-icon-size-16)') : ''}<input placeholder="${esc(placeholder)}" aria-label="${esc(lab)}"></div>
    ${hint ? `<div class="demo-hint" style="gap:${T('input', g, 'hint-gap')}">${icon('info', T('input', g, 'hint-icon-size'))}${esc(hint)}</div>` : ''}
  </div>`;
}

// Generic anatomy: the group's padding, gap, radius and size drawn as a box.
function boxModel(c, g) {
  const t = components[c][g];
  const get = (...names) => names.map((n) => t[n]).find(Boolean);
  const pt = get('padding-top', 'padding-y', 'padding');
  const pr = get('padding-right', 'padding-x', 'padding');
  const pb = get('padding-bottom', 'padding-y', 'padding');
  const pl = get('padding-left', 'padding-x', 'padding');
  const gap = get('gap');
  const r = get('radius', 'radius-start');
  const h = get('height', 'size', 'min-height');
  const w = get('width', 'size');
  const ic = get('icon-size');
  const sty = [
    `padding:${pt ? T(c, g, Object.keys(t).find((k) => t[k] === pt)) : 0} ${pr ? T(c, g, Object.keys(t).find((k) => t[k] === pr)) : 0} ${pb ? T(c, g, Object.keys(t).find((k) => t[k] === pb)) : 0} ${pl ? T(c, g, Object.keys(t).find((k) => t[k] === pl)) : 0}`,
    r ? `border-radius:${T(c, g, Object.keys(t).find((k) => t[k] === r))}` : '',
    h ? `min-height:${T(c, g, Object.keys(t).find((k) => t[k] === h))}` : '',
    w && px(w) <= 480 ? `min-width:${T(c, g, Object.keys(t).find((k) => t[k] === w))}` : '',
  ].filter(Boolean).join(';');
  const gapEl = gap ? `<span class="bm-gap" style="width:${T(c, g, 'gap')}"></span>` : '';
  const iconEl = ic ? `<span class="bm-item" style="width:${T(c, g, 'icon-size')};height:${T(c, g, 'icon-size')};min-width:0;min-height:0;padding:0">i</span>` : '';
  const content = `${iconEl}${iconEl && gap ? gapEl : ''}<span class="bm-item">content</span>${gap ? gapEl + '<span class="bm-item">content</span>' : ''}`;
  return `<div><div class="bm" style="${sty}">${content}</div><span class="cap">${esc(g)}</span></div>`;
}

// ---------------------------------------------------------------- copy code
// Every preview item carries data-snippet = { c: component, props, text }. Props use the API naming
// rules in docs/development-plan.md §5 (Figma property -> prop): Style -> variant, Type (colour) -> intent,
// values kebab-case, icons are slots (Vue) / Widget params (Flutter).
const P = (c, props, text) => `data-snippet="${esc(JSON.stringify({ c, props, text }))}"`;
const pascalOf = (c) => c.replace(/(^|-)(\w)/g, (_, __, x) => x.toUpperCase());
const camelOf = (x) => String(x).replace(/[^a-zA-Z0-9]+(\w)?/g, (_, ch) => (ch ? ch.toUpperCase() : ''));
const enumVal = (k, val) => {
  let x = camelOf(val);
  if (/^\d/.test(x)) x = (k === 'size' ? 's' : 'v') + x;
  return x[0].toLowerCase() + x.slice(1);
};
const ENUM_PROPS = new Set(['size', 'intent', 'variant', 'shape', 'state']);
const ICON_PROPS = new Set(['icon', 'iconLeft', 'iconRight']);
const LANGS = { vue: 'Vue', flutter: 'Flutter', html: 'HTML', tokens: 'Tokens' };
let codeLang = localStorage.getItem('g-code-lang') ?? 'vue';

function vueSnippet({ c, props: raw = {}, text }) {
  const tag = 'G' + pascalOf(c);
  // two-way state is v-model in Vue, not a prop
  const { checked, ...rest } = raw;
  const props = 'checked' in raw ? { 'v-model': 'checked', ...rest } : raw;
  const kebab = (k) => k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
  const icons = Object.entries(props).filter(([k]) => ICON_PROPS.has(k));
  const attrs = Object.entries(props).filter(([k]) => !ICON_PROPS.has(k)).map(([k, val]) =>
    val === true ? kebab(k) : typeof val === 'string' ? `${kebab(k)}="${val}"` : `:${kebab(k)}="${JSON.stringify(val).replace(/"/g, "'")}"`);
  const oneLine = `<${tag}${attrs.map((a) => ' ' + a).join('')}`;
  const open = oneLine.length > 72 ? `<${tag}\n${attrs.map((a) => '  ' + a).join('\n')}\n` : oneLine;
  const imp = `<script setup>\nimport { ${tag} } from '@grow/vue';\n${icons.length ? `// icons come from your app's icon set\n` : ''}</script>\n\n`;
  const iconName = (x) => pascalOf(x) + 'Icon';
  const slots = icons.map(([k, x]) => `  <template #${k === 'icon' ? 'icon' : kebab(k)}><${iconName(x)} /></template>`);
  const body = [...slots, ...(text ? ['  ' + text] : [])];
  return imp + (body.length ? `${open}>\n${body.join('\n')}\n</${tag}>` : `${open}${open.endsWith('\n') ? '' : ' '}/>`);
}
function flutterSnippet({ c, props = {}, text }) {
  const w = 'Grow' + pascalOf(c);
  const lines = Object.entries(props).map(([k, val]) => {
    if (ENUM_PROPS.has(k)) return `${k}: ${w}${pascalOf(k)}.${enumVal(k, val)},`;
    if (ICON_PROPS.has(k)) return `${k}: const Icon(Icons.${{ plus: 'add', 'chevron-down': 'expand_more' }[val] ?? val}),`;
    if (Array.isArray(val)) return `${k}: [${val.map((x) => `'${x}'`).join(', ')}],`;
    return typeof val === 'string' ? `${k}: '${val}',` : `${k}: ${val},`;
  });
  if (text) lines.push(`label: '${text}',`);
  if (/button/.test(c) && !props.disabled) lines.push('onPressed: () {},');
  if (/checkbox|switch/.test(c)) lines.push('onChanged: (value) {},');
  return `import 'package:grow_ui/grow_ui.dart';\n\n${w}(\n${lines.map((l) => '  ' + l).join('\n')}\n)`;
}
const fmtHtml = (h) => {
  let d = 0;
  return h.replace(/<(path|circle|rect)([^>]*)><\/\1>/g, '<$1$2 />').replace(/>\s*</g, '>\n<').split('\n').map((l) => {
    if (/^<\//.test(l)) d--;
    const out = '  '.repeat(Math.max(d, 0)) + l;
    if (/^<[a-z][^>]*>$/i.test(l) && !/^<(input|br|img|hr)\b/i.test(l) && !/\/>$/.test(l)) d++;
    return out;
  }).join('\n');
};
function htmlSnippet(el) {
  const clone = el.cloneNode(true);
  clone.querySelectorAll('.cap, .copy-item').forEach((n) => n.remove());
  [clone, ...clone.querySelectorAll('[data-snippet]')].forEach((n) => n.removeAttribute('data-snippet'));
  clone.classList.remove('copy-host', 'selected');
  if (!clone.classList.length) clone.removeAttribute('class');
  const classes = new Set([clone, ...clone.querySelectorAll('[class]')].flatMap((n) => [...n.classList]));
  const hasSvg = !!clone.querySelector('svg');
  const rules = [];
  for (const sh of document.styleSheets) {
    let rs;
    try { rs = sh.cssRules; } catch { continue; }
    for (const r of rs) {
      const sel = r.selectorText;
      if (!sel) continue;
      if ((hasSvg && sel === 'svg') || [...classes].some((k) => new RegExp(`\\.${k}(?![\\w-])`).test(sel))) rules.push(r.cssText);
    }
  }
  const out = `<!-- Needs @grow/tokens/css on the page. -->\n${rules.length ? `<style>\n${rules.map((r) => '  ' + r).join('\n')}\n</style>\n` : ''}${fmtHtml(clone.outerHTML)}`;
  return out.replace(/\bdemo-/g, 'g-');
}
function tokensSnippet(c) {
  const groups = components[c];
  if (!groups) return '';
  const first = Object.keys(groups)[0];
  const css = Object.entries(groups[first]).map(([p, t]) => `  ${cssPropFor(p)}: var(${cssVar(`${c}.${first}.${p}`)}); /* ${t.value} */`).join('\n');
  const dartName = first.replace(/-(\w)/g, (_, x) => x.toUpperCase());
  const dart = Object.entries(groups[first]).slice(0, 6).map(([p, t]) => `m.${p.replace(/-(\w)/g, (_, x) => x.toUpperCase())}; // ${t.value}`).join('\n');
  return `/* CSS — ${c} / ${first} */\n.g-${c} {\n${css}\n}\n\n// Flutter\nfinal m = Grow${pascalOf(c)}Tokens.${dartName};\n${dart}`;
}
function snippetFor(el, slug, lang = codeLang) {
  if (lang === 'tokens') return tokensSnippet(slug);
  if (lang === 'html') return htmlSnippet(el);
  const data = el.dataset.snippet ? JSON.parse(el.dataset.snippet) : { c: slug, props: {} };
  return lang === 'flutter' ? flutterSnippet(data) : vueSnippet(data);
}
function enhanceCopy(slug) {
  const panel = $('#preview');
  if (!panel) return;
  const items = [...panel.querySelectorAll('[data-snippet]')];
  for (const st of panel.querySelectorAll('.stage')) for (const ch of st.children) if (!ch.matches('[data-snippet]') && !ch.querySelector('[data-snippet]')) items.push(ch);
  const out = $('#code-out');
  const select = (el) => {
    items.forEach((i) => i.classList.toggle('selected', i === el));
    out.textContent = snippetFor(el, slug);
    const d = el.dataset.snippet ? JSON.parse(el.dataset.snippet) : null;
    $('#code-what').textContent = d ? [d.text ?? d.props.label, ...Object.entries(d.props).filter(([k, x]) => typeof x === 'string' && ENUM_PROPS.has(k)).map(([k, x]) => `${k} ${x}`)].filter(Boolean).join(' · ') : 'example';
  };
  items.forEach((el, i) => {
    el.classList.add('copy-host');
    const b = document.createElement('button');
    b.className = 'copy-item';
    b.type = 'button';
    b.title = `Copy ${LANGS[codeLang]} code`;
    b.setAttribute('aria-label', `Copy ${LANGS[codeLang]} code`);
    b.innerHTML = '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>';
    b.onclick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      navigator.clipboard?.writeText(snippetFor(el, slug));
      select(el);
      toast(`Copied ${LANGS[codeLang]} code`);
    };
    el.prepend(b);
    el.addEventListener('click', (e) => { if (!e.target.closest('input')) { e.preventDefault(); select(el); } });
  });
  if (items[0]) select(items[0]);
  $('#code-copy').onclick = () => { navigator.clipboard?.writeText(out.textContent); toast(`Copied ${LANGS[codeLang]} code`); };
  panel.querySelectorAll('[data-lang]').forEach((b) => (b.onclick = () => {
    codeLang = b.dataset.lang;
    localStorage.setItem('g-code-lang', codeLang);
    keepScroll(render);
  }));
}

// ---------------------------------------------------------------- live demos (built from component tokens)
const demos = {
  button: (ctl) => {
    const st = ctl.style ?? 'solid';
    const ty = ctl.type ?? 'brand';
    return {
      controls: { type: Object.keys(BTN), style: ['solid', 'toned', 'outlined', 'ghost'] },
      html: `<div class="stage">${groupsOf('button', /^size-/).map((g) => `<div ${P('button', { size: g.slice(5), intent: ty, variant: st }, 'Button')}>${button(g, { type: ty, style: st, text: 'Button' })}<span class="cap">${label(g)}</span></div>`).join('')}</div>
        <div class="stage" style="border-top:var(--g-border-width-1) solid var(--g-border-subtle)">${['solid', 'toned', 'outlined', 'ghost'].map((s) => `<div ${P('button', { size: '40', intent: ty, variant: s, iconRight: 'chevron-down' }, s[0].toUpperCase() + s.slice(1))}>${button('size-40', { type: ty, style: s, text: s[0].toUpperCase() + s.slice(1), iconR: true })}</div>`).join('')}<div ${P('button', { size: '40', disabled: true }, 'Disabled')}>${button('size-40', { text: 'Disabled', disabled: true })}</div></div>`,
    };
  },
  'icon-button': (ctl) => ({
    controls: { type: Object.keys(BTN), style: ['solid', 'toned', 'outlined', 'ghost'] },
    html: `<div class="stage">${groupsOf('icon-button', /^size-/).map((g) => `<div ${P('icon-button', { size: g.slice(5), intent: ctl.type ?? 'brand', variant: ctl.style ?? 'solid', icon: 'plus', ariaLabel: 'Add' })}><button class="demo-btn" data-style="${ctl.style ?? 'solid'}" aria-label="Add" style="${btnColors(ctl.type ?? 'brand', ctl.style ?? 'solid')};width:${T('icon-button', g, 'size')};height:${T('icon-button', g, 'size')};padding:${T('icon-button', g, 'padding')};border-radius:${T('icon-button', g, 'radius')}">${icon('plus', T('icon-button', g, 'icon-size'))}</button><span class="cap">${label(g)}</span></div>`).join('')}</div>`,
  }),
  'button-group': () => ({
    html: `<div class="stage"><div style="display:inline-flex;border-radius:${T('button-group', 'base', 'radius')};overflow:hidden;border:var(--g-border-width-1) solid var(--g-border-strong)">${['Day', 'Week', 'Month'].map((x, i) => `<button class="demo-btn" data-style="ghost" style="${btnColors('neutral', i === 1 ? 'toned' : 'outlined')};height:${T('button', 'size-36', 'height')};padding:0 ${T('button', 'size-36', 'padding-x')};border:0;border-radius:0;${i ? 'border-left:var(--g-border-width-1) solid var(--g-border-strong)' : ''}">${x}</button>`).join('')}</div></div>`,
  }),
  badge: (ctl) => {
    const ty = ctl.type ?? 'toned';
    return {
      controls: { type: ['toned', 'solid'], shape: ['rectangle', 'rounded'] },
      html: `<div class="stage">${groupsOf('badge', /^size-/).map((g) => `<div ${P('badge', { size: g.slice(5), shape: ctl.shape ?? 'rectangle', variant: ty }, 'Badge')}>${badge(g, 'brand', ty, ctl.shape === 'rounded', 'Badge')}<span class="cap">${label(g)}</span></div>`).join('')}</div>
        <div class="stage" style="border-top:var(--g-border-width-1) solid var(--g-border-subtle)">${Object.keys(CHIP).map((s) => `<div ${P('badge', { size: 'm', shape: ctl.shape ?? 'rectangle', variant: ty, intent: s }, s[0].toUpperCase() + s.slice(1))}>${badge('size-m', s, ty, ctl.shape === 'rounded', s[0].toUpperCase() + s.slice(1))}</div>`).join('')}</div>`,
    };
  },
  'count-badge': () => ({
    html: `<div class="stage">${groupsOf('count-badge').map((g) => `<div ${P('count-badge', { size: g.slice(5), count: '12' })}><span class="demo-badge" style="--bg:${v('background.brand-primary')};--fg:${v('text.on-color')};padding:0 ${T('count-badge', g, 'padding-x')};border-radius:${T('count-badge', g, 'radius')};font-size:var(--g-font-size-${{ 'size-s': 10, 'size-m': 12, 'size-l': 12, 'size-xl': 14 }[g]})">12</span><span class="cap">${label(g)}</span></div>`).join('')}</div>`,
  }),
  avatar: (ctl) => ({
    controls: { shape: ['circle', 'rounded'] },
    html: `<div class="stage">${groupsOf('avatar', /^size-/).map((g) => {
      const s = g.replace('size-', '');
      return `<div ${P('avatar', { size: s, shape: ctl.shape ?? 'circle', initials: 'JR' })}><span class="demo-avatar" style="width:${T('avatar', g, 'size')};height:${T('avatar', g, 'size')};border-radius:${ctl.shape === 'rounded' ? T('avatar', 'rounded-' + s, 'radius') : T('avatar', g, 'radius')};font-size:calc(${T('avatar', g, 'size')} * .4)">JR</span><span class="cap">${s}</span></div>`;
    }).join('')}</div>
      <div class="stage" style="border-top:var(--g-border-width-1) solid var(--g-border-subtle)">
        <div style="display:flex;gap:${T('avatar', 'group-spaced', 'gap')}">${['AK', 'BL', 'CM', 'DN'].map((x) => `<span class="demo-avatar" style="width:32px;height:32px;border-radius:var(--g-radius-full);font-size:12px">${x}</span>`).join('')}</div>
        <div style="display:flex">${['AK', 'BL', 'CM', 'DN'].map((x, i) => `<span class="demo-avatar" style="width:32px;height:32px;border-radius:var(--g-radius-full);font-size:12px;border:2px solid var(--g-background);${i ? `margin-left:${T('avatar', 'group-stacked', 'overlap')}` : ''}">${x}</span>`).join('')}</div>
      </div>`,
  }),
  input: () => ({ html: `<div class="stage" style="align-items:flex-start">${groupsOf('input').map((g) => `<div ${P('input', { size: g.slice(5), label: 'Label', placeholder: 'Placeholder', helperText: 'Helper text' })}>${field('input', g, { label: `Label · ${label(g)}` })}</div>`).join('')}</div>` }),
  textarea: () => ({ html: `<div class="stage" style="align-items:flex-start">${groupsOf('textarea').map((g) => `<div ${P('textarea', { size: g.slice(5), label: 'Paragraph', placeholder: 'Placeholder' })}>${field('textarea', g, { label: `Paragraph · ${label(g)}`, hint: '' })}</div>`).join('')}</div>` }),
  searchbar: () => ({
    html: `<div class="stage col">${groupsOf('searchbar').map((g) => `<div ${P('searchbar', { size: g.slice(5), placeholder: 'Search' })} class="demo-input" style="width:400px;padding:${T('searchbar', g, 'padding-y')} ${T('searchbar', g, 'padding-x')};gap:${T('searchbar', g, 'icon-gap')};border-radius:${T('searchbar', g, 'radius')}">${icon('search', T('searchbar', g, 'icon-size'))}<input placeholder="Search · ${label(g)}" aria-label="Search"></div>`).join('')}</div>`,
  }),
  checkbox: () => ({
    html: `<div class="stage">${groupsOf('checkbox').map((g) => `<label ${P('checkbox', { size: g.slice(5), checked: true, label: 'Checked' })} style="display:inline-flex;align-items:center;gap:${T('form-control', 'base', 'gap')}"><span class="demo-check" style="width:${T('checkbox', g, 'size')};height:${T('checkbox', g, 'size')};border-radius:${T('checkbox', g, 'radius')}">${icon('check', 'calc(' + T('checkbox', g, 'size') + ' * .7)')}</span>Checked · ${g.replace('size-', '')}</label><label ${P('checkbox', { size: g.slice(5), checked: false, label: 'Unchecked' })} style="display:inline-flex;align-items:center;gap:${T('form-control', 'base', 'gap')}"><span class="demo-check off" style="width:${T('checkbox', g, 'size')};height:${T('checkbox', g, 'size')};border-radius:${T('checkbox', g, 'radius')}"></span>Unchecked</label>`).join('')}</div>`,
  }),
  switch: () => ({
    html: `<div class="stage">${groupsOf('switch').map((g) => ['', 'off'].map((o) => `<label ${P('switch', { size: g.slice(5), checked: !o, label: o ? 'Off' : 'On' })} style="display:inline-flex;align-items:center;gap:${T('form-control', 'base', 'gap')}"><span class="demo-switch ${o}" style="width:${T('switch', g, 'width')};height:${T('switch', g, 'height')};--thumb:${T('switch', g, 'thumb-size')}"></span>${o ? 'Off' : 'On'} · ${g.replace('size-', '')}</label>`).join('')).join('')}</div>`,
  }),
  tabs: (ctl) => {
    const shape = ctl.shape ?? 'cornered';
    const sizes = groupsOf('tabs', /^filled-(s|m|l|xl)$/);
    return {
      controls: { shape: ['cornered', 'rounded'] },
      html: `<div class="stage col">${sizes.map((g) => `<div ${P('tabs', { size: g.slice(7), shape: shape, tabs: ['Overview', 'Activity', 'Settings'] })} style="display:flex;align-items:center;gap:var(--g-gap-4)"><div class="demo-tablist" role="tablist" style="padding:${T('tabs', 'list', 'padding')};gap:${T('tabs', 'list', 'gap')};border-radius:${shape === 'rounded' ? 'var(--g-radius-full)' : T('tabs', 'list', 'radius')}">${['Overview', 'Activity', 'Settings'].map((x, i) => `<button class="demo-tab" role="tab" aria-selected="${!i}" style="padding:${T('tabs', g, 'padding-y')} ${T('tabs', g, 'padding-x')};gap:${T('tabs', g, 'gap')};border-radius:${shape === 'rounded' ? T('tabs', 'filled-rounded', 'radius') : T('tabs', g, 'radius')};font-size:var(--g-font-size-${g.endsWith('-s') ? 12 : 14})">${icon('settings', T('tabs', g, 'icon-size'))}${x}</button>`).join('')}</div><span class="cap">${g.replace('filled-', '').toUpperCase()}</span></div>`).join('')}
      <div ${P('tabs', { size: 'm', variant: 'stroked', tabs: ['Overview', 'Activity', 'Settings'] })} class="demo-stroked" role="tablist">${['Overview', 'Activity', 'Settings'].map((x, i) => `<button class="demo-tab" role="tab" aria-selected="${!i}" style="padding:${T('tabs', 'stroked-m', 'padding-y')} ${T('tabs', 'stroked-m', 'padding-x')};gap:${T('tabs', 'stroked-m', 'gap')}">${icon('settings', T('tabs', 'stroked-m', 'icon-size'))}${x}</button>`).join('')}</div></div>`,
    };
  },
  tooltip: () => ({
    html: `<div class="stage"><div class="demo-tooltip" style="max-width:${T('tooltip', 'base', 'max-width')};padding:${T('tooltip', 'base', 'padding-y')} ${T('tooltip', 'base', 'padding-x')};border-radius:${T('tooltip', 'base', 'radius')};display:flex;flex-direction:column;gap:${T('tooltip', 'base', 'gap')}">
      <div><b>Tooltip title</b><div style="opacity:.85;font-size:var(--g-font-size-12)">Short supporting text that explains the control.</div></div>
      <div style="display:flex;gap:${T('tooltip', 'base', 'actions-gap')};justify-content:flex-end">${button('size-28', { type: 'neutral', style: 'toned', text: 'Skip', iconL: false })}${button('size-28', { text: 'Next', iconL: false })}</div></div></div>`,
  }),
  snackbar: () => ({
    html: `<div class="stage col">
      <div class="demo-snack" role="alert" style="width:min(100%, 720px);padding:${T('snackbar', 'base', 'padding-y')} ${T('snackbar', 'base', 'padding-x')};gap:${T('snackbar', 'base', 'gap')};border-radius:${T('snackbar', 'base', 'radius')}">
        <div style="flex:1;display:flex;gap:${T('inline-message', 'size-m', 'gap')};align-items:flex-start;color:var(--g-text-error)">${icon('alert', T('inline-message', 'size-m', 'icon-size'))}<div style="color:var(--g-text-primary)"><b>Payment failed</b><div class="muted">The card was declined. Try another card.</div></div></div>
        <div style="display:flex;align-items:center;gap:${T('snackbar', 'base', 'actions-gap')}"><div style="display:flex;gap:${T('snackbar', 'base', 'button-gap')}">${button('size-36', { type: 'neutral', style: 'ghost', text: 'Undo', iconL: false })}${button('size-36', { type: 'danger', text: 'Retry', iconL: false })}</div>${icon('close', T('snackbar', 'base', 'close-icon-size'))}</div>
      </div>
      <div class="demo-snack" style="width:min(100%, 720px);padding:${T('snackbar', 'base', 'padding-y')} ${T('snackbar', 'base', 'padding-x')} ${T('snackbar', 'base', 'padding-y')} ${T('snackbar', 'side-stroke', 'padding-left')};border-radius:${T('snackbar', 'side-stroke', 'radius-start')} ${T('snackbar', 'base', 'radius')} ${T('snackbar', 'base', 'radius')} ${T('snackbar', 'side-stroke', 'radius-start')};border-left:4px solid var(--g-support-error)"><b>Side stroke style</b></div></div>`,
  }),
  'inline-message': () => ({
    html: `<div class="stage col">${groupsOf('inline-message').map((g) => `<div ${P('inline-message', { size: g.slice(5), state: 'error', title: 'Something went wrong', description: 'Check the highlighted fields and try again.' })} style="display:flex;gap:${T('inline-message', g, 'gap')};align-items:flex-start"><span style="display:grid;place-items:center;width:${T('inline-message', g, 'icon-box')};height:${T('inline-message', g, 'icon-box')};color:var(--g-icon-error)">${icon('alert', T('inline-message', g, 'icon-size'))}</span><div style="display:flex;flex-direction:column;gap:${T('inline-message', g, 'text-gap')}"><b>Something went wrong · ${g.replace('size-', '').toUpperCase()}</b><span class="muted">Check the highlighted fields and try again.</span></div></div>`).join('')}</div>`,
  }),
  card: () => ({
    html: `<div class="stage" style="align-items:flex-start">
      <div class="demo-surface" style="width:300px;overflow:hidden;border-radius:${T('card', 'info', 'radius')}"><div style="height:140px;background:linear-gradient(135deg,var(--g-background-brand-subtle),var(--g-background-brand-accent))"></div>
        <div style="padding:${T('card', 'info', 'padding-y')} ${T('card', 'info', 'padding-x')};display:flex;flex-direction:column;gap:${T('card', 'info', 'gap')}"><div style="display:flex;gap:${T('card', 'tags', 'gap')}">${badge('size-s', 'brand', 'toned', false, 'Design')}${badge('size-s', 'info', 'toned', false, 'Docs')}</div><b>Info card</b><span class="muted">Image, tags, title and text with Figma spacing.</span></div></div>
      <div class="demo-surface" style="width:380px;padding:${T('card', 'callout', 'padding-y')} ${T('card', 'callout', 'padding-x')};border-radius:${T('card', 'callout', 'radius')};display:flex;flex-direction:column;gap:${T('card', 'callout', 'gap')}"><div style="display:flex;flex-direction:column;gap:${T('card', 'callout', 'content-gap')}"><b>Callout card</b><span class="muted">Use for a single call to action.</span></div><div>${button('size-32', { text: 'Get started', iconL: false })}</div></div></div>`,
  }),
  'metric-card': () => ({
    html: `<div class="stage"><div class="demo-surface" style="width:280px;padding:${T('metric-card', 'base', 'padding')};border-radius:${T('metric-card', 'base', 'radius')};display:flex;gap:${T('metric-card', 'base', 'gap')};align-items:center">
      <span style="display:grid;place-items:center;padding:${T('metric-card', 'icon-box', 'padding')};border-radius:${T('metric-card', 'icon-box', 'radius')};background:var(--g-icon-brand-primary-bg);color:var(--g-icon-brand-primary)">${icon('users', T('metric-card', 'icon-box', 'icon-size'))}</span>
      <div><div class="muted" style="font-size:var(--g-font-size-12)">Active users</div><div style="font-size:var(--g-font-size-24);font-weight:var(--g-font-weight-semibold)">12,480</div>
      <span style="display:inline-flex;padding:${T('metric-card', 'indicator', 'padding-y')} ${T('metric-card', 'indicator', 'padding-x')};gap:${T('metric-card', 'indicator', 'gap')};border-radius:${T('metric-card', 'indicator', 'radius')};background:var(--g-support-success-background);color:var(--g-text-success);font-size:var(--g-font-size-12)">▲ 8.2%</span></div></div></div>`,
  }),
  dialog: () => ({
    html: `<div class="stage" style="background:var(--g-background-overlay)"><div class="demo-surface" role="dialog" aria-label="Dialog" style="width:min(100%, ${T('dialog', 'base', 'width')});border-radius:${T('dialog', 'base', 'radius')};overflow:hidden">
      <div style="display:flex;align-items:center;gap:${T('dialog', 'header', 'gap')};padding:${T('dialog', 'header', 'padding-top')} ${T('dialog', 'header', 'padding-right')} ${T('dialog', 'header', 'padding-bottom')} ${T('dialog', 'header', 'padding-left')};border-bottom:var(--g-border-width-1) solid var(--g-border-subtle)"><b style="flex:1;font-size:var(--g-font-size-18)">Invite teammates</b>${icon('close', 'var(--g-icon-size-20)')}</div>
      <div style="padding:${T('dialog', 'body', 'padding-y')} ${T('dialog', 'body', 'padding-x')};display:flex;flex-direction:column;gap:${T('dialog', 'body', 'gap')}">${field('input', 'size-m', { label: 'Email', placeholder: 'name@company.com', hint: '' }).replace(/width:[^;"]+/, 'width:100%')}</div>
      <div style="display:flex;justify-content:flex-end;gap:${T('dialog', 'footer', 'gap')};padding:${T('dialog', 'footer', 'padding-y')} ${T('dialog', 'footer', 'padding-x')};border-top:var(--g-border-width-1) solid var(--g-border-subtle)">${button('size-40', { type: 'neutral', style: 'outlined', text: 'Cancel', iconL: false })}${button('size-40', { text: 'Send invite', iconL: false })}</div></div></div>`,
  }),
  'side-nav': () => ({
    html: `<div class="stage"><div class="demo-surface" style="width:${T('side-nav', 'base', 'width')};padding:${T('side-nav', 'base', 'padding-y')} ${T('side-nav', 'base', 'padding-x')};border-radius:var(--g-radius-lg);display:flex;flex-direction:column;gap:${T('side-nav', 'base', 'group-gap')}">
      <div style="padding:${T('side-nav', 'heading', 'padding-y')} 0;font-size:var(--g-font-size-12);color:var(--g-text-helper)">MAIN</div>
      ${['Dashboard', 'Projects', 'Settings'].map((x, i) => `<div class="demo-nav-item ${i === 1 ? 'on' : ''}" style="padding:${T('side-nav', 'item', 'padding')};gap:${T('side-nav', 'item', 'gap')};border-radius:${T('side-nav', 'item', 'radius')}">${icon(['home', 'file', 'settings'][i], T('side-nav', 'item', 'icon-size'))}${x}</div>`).join('')}
      ${['Overview', 'Reports'].map((x) => `<div class="demo-nav-item" style="padding:${T('side-nav', 'subitem', 'padding-y')} ${T('side-nav', 'subitem', 'padding-x')};gap:${T('side-nav', 'subitem', 'gap')};border-radius:${T('side-nav', 'subitem', 'radius')};margin-left:var(--g-gap-6)">${x}</div>`).join('')}
      <div style="padding:${T('side-nav', 'separator', 'padding-y')} 0"><div style="border-top:var(--g-border-width-1) solid var(--g-separator-subtle)"></div></div>
      <div class="demo-nav-item" style="padding:${T('side-nav', 'item', 'padding')};gap:${T('side-nav', 'item', 'gap')};border-radius:${T('side-nav', 'item', 'radius')}">${icon('bell', T('side-nav', 'item', 'icon-size'))}Notifications</div></div></div>`,
  }),
  table: () => ({
    html: `<div class="stage"><div style="width:min(100%,560px);border:var(--g-border-width-1) solid var(--g-border-subtle);border-radius:var(--g-radius-lg);overflow:hidden">
      <div class="demo-row" style="background:var(--g-layer-02);padding:${T('table', 'header', 'padding-y')} ${T('table', 'header', 'padding-x')};gap:${T('table', 'header', 'gap')};font-weight:var(--g-font-weight-medium)"><span style="flex:1">Name</span><span style="width:120px">Role</span></div>
      ${['Ana Kumar', 'Ben Lee', 'Chen Ma'].map((x, i) => `<div class="demo-row" style="height:${T('table', 'row', 'height')};padding:${T('table', 'row', 'padding-y')} ${T('table', 'row', 'padding-x')};gap:${T('table', 'row', 'gap')}"><span class="demo-avatar" style="width:32px;height:32px;border-radius:var(--g-radius-full);font-size:12px">${x.split(' ').map((s) => s[0]).join('')}</span><span style="flex:1">${x}</span><span style="width:120px">${badge('size-s', ['brand', 'info', 'neutral'][i], 'toned', false, ['Owner', 'Editor', 'Viewer'][i])}</span></div>`).join('')}</div></div>`,
  }),
  pagination: () => ({
    html: `<div class="stage"><div class="demo-surface" style="display:flex;align-items:center;justify-content:space-between;width:min(100%,720px);border-radius:var(--g-radius-lg)">
      <div style="padding:${T('pagination', 'section', 'padding-y')} ${T('pagination', 'section', 'padding-x')}" class="muted">1–10 of 240</div>
      <div style="display:flex;align-items:center;gap:${T('pagination', 'pages', 'gap')};padding:${T('pagination', 'section', 'padding-y')} ${T('pagination', 'section', 'padding-x')}">
        <button class="demo-btn" data-style="outlined" aria-label="Previous" style="${btnColors('neutral', 'outlined')};width:32px;height:32px;padding:0;border-radius:var(--g-radius-md)">${icon('left', 'var(--g-icon-size-16)')}</button>
        <div style="display:flex;gap:${T('pagination', 'pages', 'number-gap')}">${[1, 2, 3, '…', 24].map((n, i) => `<button class="demo-btn" data-style="ghost" style="${btnColors(i === 0 ? 'brand' : 'neutral', i === 0 ? 'toned' : 'ghost')};min-width:32px;height:32px;padding:0 var(--g-padding-p-2);border-radius:var(--g-radius-md)">${n}</button>`).join('')}</div>
        <button class="demo-btn" data-style="outlined" aria-label="Next" style="${btnColors('neutral', 'outlined')};width:32px;height:32px;padding:0;border-radius:var(--g-radius-md)">${icon('right', 'var(--g-icon-size-16)')}</button>
      </div></div></div>`,
  }),
  breadcrumb: () => ({
    html: `<div class="stage"><nav aria-label="Breadcrumb" style="display:flex;align-items:center;gap:${T('breadcrumb', 'base', 'gap')};color:var(--g-text-secondary)">${['Home', 'Projects', 'Grow DS'].map((x, i, a) => `<span style="display:inline-flex;align-items:center;gap:${T('breadcrumb', 'item', 'gap')};${i === a.length - 1 ? 'color:var(--g-text-primary);font-weight:var(--g-font-weight-medium)' : ''}">${x}${i === 1 ? icon('chevron', T('breadcrumb', 'item', 'icon-size')) : ''}</span>${i < a.length - 1 ? '<span>/</span>' : ''}`).join('')}</nav></div>`,
  }),
  accordion: () => ({
    html: `<div class="stage"><div style="width:min(100%,520px)">${['What is Grow?', 'Which platforms?', 'Where do tokens come from?'].map((q, i, a) => `<div class="demo-surface" style="padding:${T('accordion', 'item', 'padding')};display:flex;flex-direction:column;gap:${T('accordion', 'item', 'gap')};border-radius:${i === 0 ? `${T('accordion', 'item', 'radius')} ${T('accordion', 'item', 'radius')} 0 0` : i === a.length - 1 ? `0 0 ${T('accordion', 'item', 'radius')} ${T('accordion', 'item', 'radius')}` : '0'};${i ? 'border-top:0' : ''}"><div style="display:flex;align-items:center;gap:${T('accordion', 'item', 'title-gap')}"><b style="flex:1">${q}</b>${icon('chevron', T('accordion', 'item', 'icon-size'))}</div>${i === 0 ? '<span class="muted">The design system for every CodeStax product.</span>' : ''}</div>`).join('')}</div></div>`,
  }),
  stepper: () => ({
    html: `<div class="stage">${['Account', 'Company', 'Billing', 'Done'].map((x, i) => `<div style="display:flex;align-items:center;gap:${T('stepper', 'step', 'gap')};padding:0 ${T('stepper', 'step', 'padding-x')}"><span style="display:grid;place-items:center;width:${T('stepper', 'indicator', 'size')};height:${T('stepper', 'indicator', 'size')};border-radius:${T('stepper', 'indicator', 'radius')};font-size:var(--g-font-size-12);${i < 1 ? 'background:var(--g-background-brand-primary);color:var(--g-text-on-color)' : i === 1 ? 'border:2px solid var(--g-border-brand-solid);color:var(--g-text-brand-primary)' : 'border:2px solid var(--g-border-strong);color:var(--g-text-secondary)'}">${i < 1 ? I.check : i + 1}</span><span style="padding:0 ${T('stepper', 'label', 'padding-x')}">${x}</span></div>${i < 3 ? '<span style="width:40px;border-top:2px solid var(--g-border-subtle)"></span>' : ''}`).join('')}</div>`,
  }),
  otp: () => ({
    html: `<div class="stage"><div style="display:flex;gap:${T('otp', 'base', 'gap')}">${[4, 8, 1, ''].map((d) => `<div class="demo-input" style="width:48px;height:${T('input', 'size-l', 'height')};justify-content:center;border-radius:${T('input', 'size-l', 'radius')};color:var(--g-text-primary);font-size:var(--g-font-size-20)">${d}</div>`).join('')}</div></div>`,
  }),
  'file-upload': () => ({
    html: `<div class="stage col"><div style="width:${T('file-upload', 'dropzone', 'width')};padding:${T('file-upload', 'dropzone', 'padding')};gap:${T('file-upload', 'dropzone', 'gap')};border-radius:${T('file-upload', 'dropzone', 'radius')};border:${T('file-upload', 'dropzone', 'border-width')} dashed var(--g-border-strong);display:flex;flex-direction:column;align-items:center;background:var(--g-layer-01)"><span style="color:var(--g-icon-brand-primary)">${icon('upload', T('file-upload', 'dropzone', 'icon-size'))}</span><div style="display:flex;flex-direction:column;gap:${T('file-upload', 'dropzone', 'text-gap')};text-align:center"><b>Drop files or browse</b><span class="muted" style="font-size:var(--g-font-size-12)">PDF, PNG up to 10 MB</span></div></div>
      <div class="demo-surface" style="width:${T('file-upload', 'dropzone', 'width')};display:flex;align-items:center;gap:${T('file-upload', 'file', 'gap')};padding:var(--g-padding-p-3);border-radius:${T('file-upload', 'dropzone', 'radius')}"><span style="display:grid;place-items:center;width:${T('file-upload', 'file', 'icon-box')};height:${T('file-upload', 'file', 'icon-box')};padding:${T('file-upload', 'file', 'icon-box-padding')};border-radius:${T('file-upload', 'file', 'icon-box-radius')};background:var(--g-icon-brand-primary-bg);color:var(--g-icon-brand-primary)">${icon('file', 'var(--g-icon-size-16)')}</span><span style="flex:1">brand-guidelines.pdf</span>${icon('close', 'var(--g-icon-size-16)')}</div></div>`,
  }),
  'top-nav': () => ({
    html: `<div class="stage"><div class="demo-surface" style="width:100%;height:${T('top-nav', 'base', 'height')};padding:${T('top-nav', 'base', 'padding-y')} ${T('top-nav', 'base', 'padding-x')};display:flex;align-items:center;gap:${T('top-nav', 'base', 'gap')};border-radius:var(--g-radius-lg)">
      <b style="flex:1">FlowStax</b>
      <div class="demo-input" style="width:min(40%, ${T('top-nav', 'base', 'search-width')});padding:${T('searchbar', 'size-s', 'padding-y')} ${T('searchbar', 'size-s', 'padding-x')};gap:${T('searchbar', 'size-s', 'icon-gap')};border-radius:${T('searchbar', 'size-s', 'radius')}">${icon('search', T('searchbar', 'size-s', 'icon-size'))}<input placeholder="Search" aria-label="Search"></div>
      <div style="display:flex;align-items:center;gap:${T('top-nav', 'base', 'items-gap')}"><span style="padding:${T('top-nav', 'notification', 'padding')};border-radius:${T('top-nav', 'notification', 'radius')};display:inline-flex">${icon('bell', T('top-nav', 'notification', 'icon-size'))}</span><span style="display:flex;align-items:center;gap:${T('top-nav', 'user', 'gap')}"><span class="demo-avatar" style="width:32px;height:32px;border-radius:var(--g-radius-full);font-size:12px">JR</span>Jeevan</span></div></div></div>`,
  }),
  combobox: () => ({
    html: `<div class="stage"><div class="demo-surface" style="width:320px;padding:${T('combobox', 'panel', 'padding')};gap:${T('combobox', 'panel', 'gap')};border-radius:${T('combobox', 'panel', 'radius')};display:flex;flex-direction:column;box-shadow:0 8px 24px rgb(0 0 0 / .08)">${['Design', 'Engineering', 'Marketing'].map((x, i) => `<div class="demo-nav-item ${i === 0 ? 'on' : ''}" style="padding:${T('combobox', 'item', 'padding-y')} ${T('combobox', 'item', 'padding-x')};gap:${T('combobox', 'item', 'gap')};border-radius:${T('combobox', 'item', 'radius')}">${x}</div>`).join('')}</div></div>`,
  }),
  calendar: () => ({
    html: `<div class="stage"><div class="demo-surface" style="width:${T('calendar', 'base', 'width')};padding:${T('calendar', 'base', 'padding')};gap:${T('calendar', 'base', 'gap')};border-radius:${T('calendar', 'base', 'radius')};display:flex;flex-direction:column">
      <div style="display:flex;justify-content:space-between;align-items:center"><b>December 2026</b><span style="display:flex;gap:var(--g-gap-2)">${icon('left', 'var(--g-icon-size-16)')}${icon('right', 'var(--g-icon-size-16)')}</span></div>
      <div style="display:grid;grid-template-columns:repeat(7, ${T('calendar', 'day', 'size')});justify-content:space-between;font-size:var(--g-font-size-12)">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => `<span style="display:grid;place-items:center;height:28px;color:var(--g-text-helper)">${d}</span>`).join('')}${Array.from({ length: 31 }, (_, i) => `<span style="display:grid;place-items:center;width:${T('calendar', 'day', 'size')};height:${T('calendar', 'day', 'size')};border-radius:${T('calendar', 'day', 'radius')};${i === 14 ? 'border:1px solid var(--g-border-brand-solid);color:var(--g-text-brand-primary)' : i === 20 ? 'background:var(--g-background-brand-primary);color:var(--g-text-on-color)' : ''}">${i + 1}</span>`).join('')}</div></div></div>`,
  }),
  collapsible: () => ({
    html: `<div class="stage"><div style="width:350px;display:flex;flex-direction:column;gap:${T('collapsible', 'base', 'gap')}"><div style="display:flex;align-items:center;justify-content:space-between;gap:${T('collapsible', 'base', 'trigger-gap')};padding:0 ${T('collapsible', 'base', 'trigger-padding-x')}"><b>3 starred repositories</b>${icon('chevron', 'var(--g-icon-size-16)')}</div>${['grow/tokens', 'grow/vue', 'grow/flutter'].map((x) => `<div class="demo-surface mono" style="padding:var(--g-padding-p-3) var(--g-padding-p-4);border-radius:var(--g-radius-md)">${x}</div>`).join('')}</div></div>`,
  }),
  separator: () => ({ html: `<div class="stage"><span>Left</span><span style="height:${T('separator', 'vertical', 'length')};border-left:var(--g-border-width-1) solid var(--g-separator-strong)"></span><span>Right</span></div>` }),
  'form-control': () => demos.checkbox(),
};
const thumb = (c) => {
  try {
    const d = demos[c]?.({});
    if (!d) return `<span class="muted mono">${esc(c)}</span>`;
    // first stage only; fitted to the card by fitThumbs() after render
    const doc = new DOMParser().parseFromString(d.html, 'text/html');
    const stage = doc.querySelector('.stage');
    return `<div class="thumb-inner">${stage ? stage.innerHTML : d.html}</div>`;
  } catch {
    return '';
  }
};
function fitThumbs() {
  document.querySelectorAll('.thumb-inner').forEach((el) => {
    const box = el.parentElement;
    const z = Math.min(1, (box.clientWidth - 24) / el.scrollWidth, (box.clientHeight - 16) / el.scrollHeight);
    el.style.transform = `translate(-50%, -50%) scale(${z})`;
  });
}

// ---------------------------------------------------------------- component page
const ctlState = {};
pages.component = (slug) => {
  const m = meta[slug];
  const groups = components[slug];
  if (!m || !groups) return { crumbs: ['Components', slug], html: `<h1>${esc(slug)}</h1><p class="lead">No tokens for this component yet.</p>` };
  const ctl = (ctlState[slug] ??= {});
  const demo = demos[slug]?.(ctl);
  const allTokens = Object.entries(groups).flatMap(([g, ps]) => Object.entries(ps).map(([p, t]) => ({ g, p, t, flags: auditFor(slug, g, p) })));
  const nodes = m.sets.map((s) => `<a class="pill" href="${figmaUrl(s.node)}" target="_blank" rel="noopener">${I.figma} ${esc(s.name)}</a>`).join('');
  const selGroup = ctl.group && groups[ctl.group] ? ctl.group : Object.keys(groups)[0];
  const flagHtml = (flags) => flags.map((a) => `<span class="flag ${a.kind === 'off-scale' || a.kind === 'foreign-variable' ? 'err' : a.kind === 'unbound' ? 'info' : ''}" title="${esc(a.msg)}">${esc(a.kind)}</span>`).join(' ');

  const html = `
    <h1>${esc(m.title)}</h1>
    <p class="lead">${esc(m.description || `Layout tokens for ${m.title}, generated from Figma.`)}</p>
    <div class="meta">${nodes}<span class="pill">${Object.keys(groups).length} variants · ${allTokens.length} tokens</span>${m.audit.length ? `<a class="pill warn" href="#tokens">${m.audit.length} Figma value${m.audit.length > 1 ? 's' : ''} to fix</a>` : '<span class="pill ok">Figma fully bound</span>'}</div>

    ${demo ? `<h2>Preview</h2>
    <p class="muted">Hover any example and press the copy icon, or click it to see its code below. Vue and Flutter show the component API from the spec (packages are in progress); HTML works today with <code>grow.css</code>.</p>
    <div class="panel" id="preview">
      <div class="panel-head">${Object.entries(demo.controls ?? {}).map(([k, opts]) => `<div class="seg" role="group" aria-label="${esc(k)}">${opts.map((o) => `<button data-ctl="${esc(k)}" data-val="${esc(o)}" aria-pressed="${(ctl[k] ?? opts[0]) === o}">${esc(o)}</button>`).join('')}</div>`).join('')}<span class="spacer"></span>
        <div class="seg" role="group" aria-label="Code language">${Object.entries(LANGS).map(([k, l]) => `<button data-lang="${k}" aria-pressed="${codeLang === k}">${l}</button>`).join('')}</div></div>
      ${demo.html}
      <div class="code-panel">
        <div class="code-head"><span class="muted">${LANGS[codeLang]} · <b id="code-what"></b></span><span class="spacer"></span><button class="btn-copy" id="code-copy" type="button"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>Copy</button></div>
        <pre class="code" id="code-out"></pre>
      </div></div>` : ''}

    <h2>Anatomy</h2>
    <div class="panel">
      <div class="panel-head"><div class="seg" role="group" aria-label="Variant">${Object.keys(groups).map((g) => `<button data-group="${esc(g)}" aria-pressed="${g === selGroup}">${esc(g)}</button>`).join('')}</div></div>
      <div class="stage">${boxModel(slug, selGroup)}
        <div class="table-wrap" style="flex:1;min-width:280px"><table><tbody>${Object.entries(groups[selGroup]).map(([p, t]) => `<tr><td>${esc(p)}</td><td class="num">${esc(t.value)}</td><td class="mono muted">${esc(t.token ?? '—')}</td></tr>`).join('')}</tbody></table></div>
      </div>
      <div class="bm-legend" style="padding:0 var(--g-padding-p-4) var(--g-padding-p-4)"><span><i style="background:color-mix(in srgb, var(--g-support-pink) 35%, transparent)"></i>padding</span><span><i style="background:color-mix(in srgb, var(--g-support-violet) 40%, transparent)"></i>gap</span><span><i style="border:1px solid var(--g-border-strong)"></i>content / icon</span></div>
    </div>

    <h2 id="tokens">Tokens</h2>
    <p class="muted">Generated in <code>tokens/component/${esc(slug)}.json</code>. Values bound to Grow variables in Figma reference foundation tokens; flagged rows are corrected here and listed in the <a href="#/reports/audit">audit</a>.</p>
    <div class="table-wrap"><table><thead><tr><th>Variant</th><th>Property</th><th>CSS variable</th><th class="num">Value</th><th>Foundation token</th><th>Figma</th></tr></thead><tbody>
      ${allTokens.map(({ g, p, t, flags }) => `<tr><td>${esc(g)}</td><td>${esc(p)}</td><td>${copyBtn(`var(${cssVar(`${slug}.${g}.${p}`)})`, cssVar(`${slug}.${g}.${p}`))}</td><td class="num">${esc(t.value)}</td><td class="mono">${esc(t.token ?? '—')}</td><td><span class="mono muted">${esc(t.figma?.figma ?? '')}</span> ${flagHtml(flags)}<div class="muted">${esc(t.figma?.layer ?? '')}${t.figma?.field ? ' · ' + esc(t.figma.field) : ''}</div></td></tr>`).join('')}
    </tbody></table></div>

    <h2>Figma properties</h2>
    <p class="muted">Component props must use these names and values on every platform (AGENTS.md rule 6). Full data: <code>specs/${esc(slug)}/figma.json</code>.</p>
    ${m.sets.map((s) => `<h3>${esc(s.name)} <span class="muted">· ${s.variants} variants</span></h3><div class="table-wrap"><table><thead><tr><th>Property</th><th>Type / values</th></tr></thead><tbody>${Object.entries(s.properties).map(([k, val]) => `<tr><td>${esc(k)}</td><td>${Array.isArray(val) ? val.map((x) => `<code>${esc(x)}</code>`).join(' ') : `<span class="muted">${esc(val.toLowerCase())}</span>`}</td></tr>`).join('') || '<tr><td colspan="2" class="muted">No properties</td></tr>'}</tbody></table></div>`).join('')}
`;
  return { crumbs: ['Components', m.title], html };
};
function cssPropFor(p) {
  if (p === 'padding-y') return 'padding-block';
  if (p === 'padding-x') return 'padding-inline';
  if (/^padding|^gap$|^radius$|^height$|^width$|^min-width$|^min-height$|^max-width$/.test(p)) return p === 'radius' ? 'border-radius' : p;
  if (p === 'border-width') return 'border-width';
  if (p === 'size') return 'inline-size';
  return `--${p}`;
}

// ---------------------------------------------------------------- render
function render() {
  const r = route();
  const [kind, slug] = r.split('/');
  const page = kind === 'components' ? pages.component(slug) : (pages[r] ?? pages[''])();
  $('#page').innerHTML = page.html;
  $('#crumbs').innerHTML = page.crumbs.map((c, i, a) => (i === a.length - 1 ? `<b>${esc(c)}</b>` : `<span>${esc(c)}</span><span>/</span>`)).join('');
  $('#nav').innerHTML = navHtml($('#nav-filter').value);
  document.title = `${page.crumbs.at(-1)} · Grow Design System`;
  // component page controls
  $('#page').querySelectorAll('[data-ctl]').forEach((b) => (b.onclick = () => { (ctlState[slug] ??= {})[b.dataset.ctl] = b.dataset.val; keepScroll(render); }));
  $('#page').querySelectorAll('[data-group]').forEach((b) => (b.onclick = () => { (ctlState[slug] ??= {}).group = b.dataset.group; keepScroll(render); }));
  fitThumbs();
  if (kind === 'components') enhanceCopy(slug);
  $('#page').querySelectorAll('.toc [data-target]').forEach((b) => (b.onclick = () => document.getElementById(b.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })));
  // magnify the anatomy box so small paddings are visible
  $('#page').querySelectorAll('.bm').forEach((b) => {
    const padded = parseFloat(getComputedStyle(b).paddingLeft) + parseFloat(getComputedStyle(b).paddingTop) > 0;
    const z = padded ? Math.max(1, Math.min(3, 440 / b.offsetWidth, 160 / b.offsetHeight)) : 1;
    b.style.zoom = z.toFixed(2);
    const cap = b.nextElementSibling;
    if (cap && z > 1.05) cap.textContent += ` · shown ×${z.toFixed(1)}`;
  });
}
const keepScroll = (fn) => { const y = scrollY; fn(); scrollTo(0, y); };
addEventListener('hashchange', () => { render(); scrollTo(0, 0); $('.sidebar').classList.remove('open'); });
applyTheme();
render();
