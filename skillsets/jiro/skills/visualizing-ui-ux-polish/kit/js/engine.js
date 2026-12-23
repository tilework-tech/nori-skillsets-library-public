// Magic-move engine. Each state of the component is mounted off screen with the
// real component CSS; every painted element is measured and copied out as one
// absolutely positioned layer. A frame between two states is a pure function
// of (from, to, progress): shared layers glide, changed content cross-fades,
// new layers rise in and removed layers fade out.

const REPLACED = new Set(['svg', 'select', 'img', 'input', 'textarea']);

const STYLE_PROPS = [
  'display', 'position', 'top', 'right', 'bottom', 'left', 'boxSizing',
  'width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight',
  'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
  'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
  'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
  'borderTopStyle', 'borderRightStyle', 'borderBottomStyle', 'borderLeftStyle',
  'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor',
  'borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius',
  'backgroundColor', 'backgroundImage', 'backgroundSize', 'backgroundPosition', 'backgroundRepeat',
  'boxShadow', 'opacity', 'color',
  'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'fontVariantNumeric', 'fontFeatureSettings',
  'fontKerning', 'fontOpticalSizing', 'fontVariationSettings', 'fontStretch',
  'lineHeight', 'letterSpacing', 'wordSpacing', 'textTransform', 'textAlign', 'textIndent',
  'textDecorationLine', 'textDecorationColor', 'textOverflow', 'textRendering', 'whiteSpace',
  'wordBreak', 'overflowWrap', 'overflowX', 'overflowY', 'verticalAlign',
  'flexDirection', 'flexWrap', 'flexGrow', 'flexShrink', 'flexBasis',
  'alignItems', 'alignSelf', 'alignContent', 'justifyContent', 'justifyItems', 'justifySelf',
  'rowGap', 'columnGap', 'gridTemplateColumns', 'gridTemplateRows', 'gridColumnStart', 'gridColumnEnd',
  'webkitLineClamp', 'webkitBoxOrient', 'transform', 'transformOrigin',
  'fill', 'stroke', 'strokeWidth', 'strokeLinecap', 'strokeLinejoin',
  'appearance', 'listStyleType', 'visibility', 'webkitFontSmoothing',
];

const BOX_COLORS = ['backgroundColor', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor'];
const BOX_LENGTHS = [
  'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
  'borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius',
];

export const clamp01 = (value) => Math.min(1, Math.max(0, value));
export const lerp = (from, to, p) => from + (to - from) * p;
export const ease = (p) => {
  const x = clamp01(p);
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
};
const smooth = (p) => {
  const x = clamp01(p);
  return x * x * (3 - 2 * x);
};

// Reads rgb()/rgba() and color(srgb ...) (what color-mix() computes to).
const parseColor = (value) => {
  const rgb = /^rgba?\(([^)]+)\)$/.exec(value);
  if (rgb != null) {
    const parts = rgb[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return [parts[0], parts[1], parts[2], parts[3] ?? 1];
  }
  const srgb = /^color\(srgb ([^)]+)\)$/.exec(value);
  if (srgb != null) {
    const parts = srgb[1].split(/[\s/]+/).filter(Boolean).map(Number);
    return [parts[0] * 255, parts[1] * 255, parts[2] * 255, parts[3] ?? 1];
  }
  return null;
};

const mixColor = (from, to, p) => {
  const a = parseColor(from);
  const b = parseColor(to);
  if (a == null || b == null) return p < 0.5 ? from : to;
  // A fully transparent end takes the other end's hue, so the fade stays clean.
  const start = a[3] === 0 ? [b[0], b[1], b[2], 0] : a;
  const end = b[3] === 0 ? [a[0], a[1], a[2], 0] : b;
  const channel = (n) => lerp(start[n], end[n], p);
  return `rgba(${channel(0)}, ${channel(1)}, ${channel(2)}, ${channel(3)})`;
};

const hasOwnText = (el) =>
  [...el.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '');

const visibleColor = (value) => {
  const color = parseColor(value);
  return color == null || color[3] > 0;
};

const hasPaint = (cs) =>
  visibleColor(cs.backgroundColor) ||
  cs.backgroundImage !== 'none' ||
  cs.boxShadow !== 'none' ||
  ['Top', 'Right', 'Bottom', 'Left'].some(
    (side) =>
      parseFloat(cs[`border${side}Width`]) > 0 &&
      cs[`border${side}Style`] !== 'none' &&
      visibleColor(cs[`border${side}Color`]),
  );

const copyStyles = (args) => {
  const { source, target } = args;
  const cs = getComputedStyle(source);
  for (const prop of STYLE_PROPS) target.style[prop] = cs[prop];
  target.style.transition = 'none';
  target.style.animation = 'none';
  for (const attribute of [...target.attributes]) {
    if (attribute.name === 'class' || attribute.name === 'id' || attribute.name.startsWith('data-'))
      target.removeAttribute(attribute.name);
  }
};

const cloneOf = (args) => {
  const { el, deep } = args;
  const clone = el.cloneNode(deep);
  copyStyles({ source: el, target: clone });
  if (deep) {
    const sources = el.querySelectorAll('*');
    const targets = clone.querySelectorAll('*');
    sources.forEach((source, index) => copyStyles({ source, target: targets[index] }));
  }
  if (el.tagName === 'SELECT') clone.value = el.value;
  Object.assign(clone.style, {
    position: 'absolute', left: '0', top: '0', right: 'auto', bottom: 'auto',
    margin: '0', transform: 'none', opacity: '1',
  });
  return clone;
};

const lineRects = (args) => {
  const { el, base } = args;
  const range = document.createRange();
  range.selectNodeContents(el);
  const lines = [];
  for (const rect of range.getClientRects()) {
    if (rect.width < 1) continue;
    const last = lines[lines.length - 1];
    if (last != null && Math.abs(last.y - (rect.top - base.top)) < 4) {
      last.w = Math.max(last.x + last.w, rect.right - base.left) - last.x;
      continue;
    }
    lines.push({ x: rect.left - base.left, y: rect.top - base.top, w: rect.width, h: rect.height });
  }
  return lines;
};

// Mounts one state in the host and measures it. `scroll` returns the offset
// for the state's scroll container.
export const snapshot = (args) => {
  const { host, root, theme, scroll, scrollSelector } = args;
  document.documentElement.dataset.theme = theme;
  host.replaceChildren(root);
  // A component with no scroll container is measured whole.
  const body = scrollSelector == null ? null : root.querySelector(scrollSelector);
  const maxScroll = body == null ? 0 : Math.max(0, body.scrollHeight - body.clientHeight);
  if (body != null) body.scrollTop = scroll({ root, body, maxScroll });
  const base = host.getBoundingClientRect();
  const relative = (el) => {
    const rect = el.getBoundingClientRect();
    return { x: rect.left - base.left, y: rect.top - base.top, w: rect.width, h: rect.height };
  };
  const layers = new Map();
  const rects = new Map();
  const counters = new Map();
  let order = 0;

  const walk = (ctx) => {
    const { el, section, inBody, opacity } = ctx;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const rect = relative(el);
    const tag = el.tagName.toLowerCase();
    const leaf = REPLACED.has(tag) || hasOwnText(el) || el.dataset.leaf != null;
    const effective = opacity * parseFloat(cs.opacity);
    const nextSection = el.dataset.sec ?? section;
    if (el.dataset.k != null)
      rects.set(el.dataset.k, { ...rect, radius: parseFloat(cs.borderTopLeftRadius) || 0, lines: lineRects({ el, base }) });
    if ((leaf || hasPaint(cs)) && rect.w > 0 && rect.h > 0) {
      let key = el.dataset.k;
      if (key == null) {
        const stem = `${nextSection}/${tag}.${el.classList[0] ?? ''}`;
        const count = counters.get(stem) ?? 0;
        counters.set(stem, count + 1);
        key = `${stem}#${count}`;
      }
      if (layers.has(key)) throw new Error(`Duplicate layer key "${key}"`);
      const node = cloneOf({ el, deep: leaf });
      // The layer's size is the measured border box, whatever box-sizing the component uses.
      node.style.boxSizing = 'border-box';
      if (leaf) Object.assign(node.style, { width: `${rect.w}px`, height: `${rect.h}px` });
      else Object.assign(node.style, { width: '100%', height: '100%' });
      const box = {};
      for (const prop of [...BOX_COLORS, ...BOX_LENGTHS, 'boxShadow']) box[prop] = cs[prop];
      // A side with no border still computes to the text colour; treat it as
      // clear so a border that grows in does not flash dark.
      for (const side of ['Top', 'Right', 'Bottom', 'Left'])
        if (parseFloat(cs[`border${side}Width`]) === 0) box[`border${side}Color`] = 'rgba(0, 0, 0, 0)';
      // A stacking z-index (the description tooltip) lifts the layer above later siblings.
      const lift = Number.parseInt(cs.zIndex, 10);
      layers.set(key, {
        key, order: order++ + (Number.isNaN(lift) || el === root ? 0 : lift * 1000), leaf, rect, node, box,
        region: inBody ? 'body' : 'chrome',
        opacity: effective,
        signature: node.outerHTML,
        lines: leaf && !REPLACED.has(tag) ? lineRects({ el, base }) : [],
      });
    }
    if (leaf) return;
    for (const child of el.children)
      walk({ el: child, section: nextSection, inBody: inBody || el === body, opacity: effective });
  };
  walk({ el: root, section: '', inBody: false, opacity: 1 });

  const result = {
    layers, rects, maxScroll, theme,
    bodyRect: relative(body ?? host),
    scrollTop: body == null ? 0 : body.scrollTop,
  };
  host.replaceChildren();
  return result;
};

const place = (args) => {
  const { wrapper, x, y, w, h, opacity, z } = args;
  const style = wrapper.style;
  style.transform = `translate(${x}px, ${y}px)${args.extra ?? ''}`;
  if (w != null) {
    style.width = `${w}px`;
    style.height = `${h}px`;
  }
  style.opacity = String(opacity);
  style.zIndex = String(Math.round(z * 2));
  style.filter = args.blur != null && args.blur > 0.05 ? `blur(${args.blur}px)` : '';
};

const wrapperFor = (args) => {
  const wrapper = document.createElement('div');
  wrapper.className = 'mm-layer';
  wrapper.appendChild(args.node.cloneNode(true));
  if (args.node.tagName === 'SELECT') wrapper.firstChild.value = args.node.value;
  return wrapper;
};

// Builds the DOM for one transition once; `update(p)` then only writes styles.
export const pair = (args) => {
  const { from, to, fades } = args;
  const view = document.createElement('div');
  view.className = 'mm-view';
  const chrome = document.createElement('div');
  chrome.className = 'mm-region';
  const body = document.createElement('div');
  body.className = 'mm-region';
  view.append(chrome, body);
  const updaters = [];
  const keys = new Set([...from.layers.keys(), ...to.layers.keys()]);

  for (const key of keys) {
    const a = from.layers.get(key);
    const b = to.layers.get(key);
    const region = (b ?? a).region === 'body' ? body : chrome;
    if (a != null && b != null && a.signature === b.signature) {
      const wrapper = wrapperFor({ node: b.node });
      region.appendChild(wrapper);
      updaters.push((p) =>
        place({
          wrapper, z: b.order,
          x: lerp(a.rect.x, b.rect.x, p), y: lerp(a.rect.y, b.rect.y, p),
          w: lerp(a.rect.w, b.rect.w, p), h: lerp(a.rect.h, b.rect.h, p),
          opacity: lerp(a.opacity, b.opacity, p),
        }),
      );
    } else if (a != null && b != null && !a.leaf && !b.leaf) {
      // A box keeps one layer and interpolates its own paint.
      const wrapper = wrapperFor({ node: b.node });
      const node = wrapper.firstChild;
      region.appendChild(wrapper);
      updaters.push((p) => {
        for (const prop of BOX_COLORS) node.style[prop] = mixColor(a.box[prop], b.box[prop], p);
        for (const prop of BOX_LENGTHS)
          node.style[prop] = `${lerp(parseFloat(a.box[prop]), parseFloat(b.box[prop]), p)}px`;
        node.style.boxShadow = p < 0.5 ? a.box.boxShadow : b.box.boxShadow;
        place({
          wrapper, z: b.order,
          x: lerp(a.rect.x, b.rect.x, p), y: lerp(a.rect.y, b.rect.y, p),
          w: lerp(a.rect.w, b.rect.w, p), h: lerp(a.rect.h, b.rect.h, p),
          opacity: lerp(a.opacity, b.opacity, p),
        });
      });
    } else {
      const moving = a != null && b != null;
      if (a != null) {
        const wrapper = wrapperFor({ node: a.node });
        region.appendChild(wrapper);
        updaters.push((p) => {
          const gone = moving ? smooth(p) : smooth(p / 0.45);
          const target = b ?? a;
          place({
            wrapper, z: a.order + 0.5,
            x: lerp(a.rect.x, target.rect.x, p), y: lerp(a.rect.y, target.rect.y, p),
            w: a.rect.w, h: a.rect.h,
            opacity: a.opacity * (1 - gone),
            blur: moving ? gone * 1.2 : 0,
            extra: moving ? '' : ` scale(${lerp(1, 0.97, gone)})`,
          });
        });
      }
      if (b != null) {
        const wrapper = wrapperFor({ node: b.node });
        region.appendChild(wrapper);
        updaters.push((p) => {
          const shown = moving ? smooth(p) : smooth((p - 0.35) / 0.65);
          const source = a ?? b;
          place({
            wrapper, z: b.order,
            x: lerp(source.rect.x, b.rect.x, p),
            y: lerp(source.rect.y, b.rect.y, p) + (moving ? 0 : (1 - shown) * 6),
            w: b.rect.w, h: b.rect.h,
            opacity: b.opacity * shown,
            blur: moving ? (1 - shown) * 1.2 : 0,
          });
        });
      }
    }
  }

  const update = (p) => {
    for (const run of updaters) run(p);
    const top = lerp(from.bodyRect.y, to.bodyRect.y, p);
    const bottom = lerp(from.bodyRect.y + from.bodyRect.h, to.bodyRect.y + to.bodyRect.h, p);
    const fadeTop = lerp(fades.from.top, fades.to.top, p);
    const fadeBottom = lerp(fades.from.bottom, fades.to.bottom, p);
    const mask = `linear-gradient(to bottom, transparent ${top}px, #000 ${top + fadeTop}px, #000 ${bottom - fadeBottom}px, transparent ${bottom}px)`;
    body.style.maskImage = mask;
    body.style.webkitMaskImage = mask;
  };
  return { view, update };
};
