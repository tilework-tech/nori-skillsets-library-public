// Builds the notification preferences card for any point of the polish pass.
//
// The two ends are the real component's markup and CSS, captured from the
// fixture pages (ref/before-*.html before the pass, ref/after-*.html after it).
// The first state is the "before" document. Every later state is the "after"
// document with parts swapped in from "before" and a few `x-*` override
// classes that hold back an edit that has not happened yet.

export const BEFORE = {
  layout: 'cards', heads: 'old', copy: 'old', control: 'badge', count: 'raw', news: false, theme: 'light',
};

export const AFTER = {
  ...BEFORE, layout: 'group', heads: 'new', copy: 'new', control: 'switch', count: 'capped',
};

const ROWS = ['digest', 'mentions', 'news', 'direct'];

const templates = {};

const parse = (html) => {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstElementChild;
};

const text = async (path) => (await fetch(path)).text();

// Both versions use the same class names with plain, unscoped CSS. The "before"
// copy gets a `b-` prefix on every class, in its markup and in its selectors,
// so its elements keep their own styles wherever they are placed.
const CLASS = /\.(-?[_a-zA-Z][\w-]*)/g;
const asBeforeMarkup = (root) => {
  for (const el of [root, ...root.querySelectorAll('[class]')])
    el.className = [...el.classList].map((name) => `b-${name}`).join(' ');
  return root;
};

// Keeps the component's own rules and drops the fixture page's (body, html).
const componentRules = (args) => {
  const { css, before } = args;
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  return [...sheet.cssRules]
    .filter((rule) => rule.selectorText != null && !/\b(body|html)\b/.test(rule.selectorText))
    .map((rule) => {
      const selector = before ? rule.selectorText.replace(CLASS, '.b-$1') : rule.selectorText;
      return `${selector} { ${rule.style.cssText} }`;
    })
    .join('\n');
};

export const loadTemplates = async () => {
  const [before, after, beforeCss, afterCss] = await Promise.all([
    text('component/ref/before-light.html'),
    text('component/ref/after-light.html'),
    text('component/ref/before-light.css'),
    text('component/ref/after-light.css'),
  ]);
  templates.before = asBeforeMarkup(parse(before));
  templates.after = parse(after);

  const style = document.createElement('style');
  style.dataset.role = 'component-css';
  style.textContent = `${componentRules({ css: afterCss, before: false })}\n${componentRules({ css: beforeCss, before: true })}`;
  document.head.prepend(style);
};

const setText = (args) => {
  args.el.textContent = args.text;
};

// Keys shared by both versions, so the engine glides each part to its new place.
const tagParts = (args) => {
  const { root, p } = args;
  root.dataset.k = 'card';
  const tag = (selector, key) => {
    const el = root.querySelector(selector);
    if (el != null) el.dataset.k = key;
  };
  tag(`.${p}head`, 'header');
  tag(`.${p}title`, 'title');
  tag(`.${p}intro`, 'intro');
  tag(`.${p}foot`, 'footer');
  const [email, push] = root.querySelectorAll(`.${p}section-title`);
  email.dataset.k = 'email.title';
  push.dataset.k = 'push.title';
  root.querySelectorAll(`.${p}group`).forEach((group, index) => {
    group.dataset.k = `group.${index}`;
  });
  for (const id of ROWS) {
    const row = root.querySelector(`[data-id="${id}"]`);
    row.dataset.k = id;
    const part = (selector, suffix) => {
      const el = row.querySelector(selector);
      if (el != null) el.dataset.k = `${id}.${suffix}`;
    };
    part('.b-setting-name, .row-name', 'name');
    part('.b-setting-desc, .row-desc', 'desc');
    part('.b-count, .count', 'count');
    part('.b-badge', 'badge');
    part('.b-btn', 'btn');
    part('.switch', 'switch');
    part('.thumb', 'thumb');
  }
};

const buildBefore = () => {
  const root = templates.before.cloneNode(true);
  tagParts({ root, p: 'b-' });
  return root;
};

const buildAfter = (flags) => {
  const root = templates.after.cloneNode(true);
  const old = templates.before;
  const oldRow = (id) => old.querySelector(`[data-id="${id}"]`);

  if (flags.copy === 'old') {
    setText({ el: root.querySelector('.title'), text: old.querySelector('.b-title').textContent });
    setText({ el: root.querySelector('.intro'), text: old.querySelector('.b-intro').textContent });
    for (const id of ROWS) {
      setText({
        el: root.querySelector(`[data-id="${id}"] .row-desc`),
        text: oldRow(id).querySelector('.b-setting-desc').textContent,
      });
    }
  }
  if (flags.count === 'raw')
    setText({ el: root.querySelector('.count'), text: old.querySelector('.b-count').textContent });
  if (flags.control === 'badge') {
    for (const id of ROWS)
      root.querySelector(`[data-id="${id}"] .switch`).replaceWith(oldRow(id).querySelector('.b-actions').cloneNode(true));
  }
  if (flags.news) root.querySelector('[data-id="news"] .switch').classList.add('on');

  const holdBacks = {
    'x-oldheads': flags.heads === 'old',
    'x-oldcopy': flags.copy === 'old',
    'x-badges': flags.control === 'badge',
    'x-rawcount': flags.count === 'raw',
  };
  for (const [name, on] of Object.entries(holdBacks)) root.classList.toggle(name, on);
  tagParts({ root, p: '' });
  return root;
};

export const build = (flags) => (flags.layout === 'cards' ? buildBefore() : buildAfter(flags));

// The card has no scroll container.
export const scrollFor = () => () => 0;

export const fadesFor = () => ({ top: 0, bottom: 0 });
