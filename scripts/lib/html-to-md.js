/* HTML to Markdown for the "For AI agents" copies (2026-12-04).

   Used by scripts/build-agent-files.js. A small, tolerant tree parser (the
   same shape as the one in build-search-index.js, plus implied closes for
   p, li, tr, td) and a block/inline Markdown writer tuned to this site's
   markup, so the build needs no HTML dependency.

   What the writer keeps: headings (with their id as {#id}), paragraphs,
   lists, tables (GFM; full-width "detail" rows go under the table), links
   as absolute URLs, every tab panel and accordion body (labelled with its
   tab or row name), and the source of every sourced claim (data-src,
   data-src-also, data-checked) as "(source: url, checked date)".

   What it drops: script, style, svg, forms and controls, nav, footer and
   the site header, aria-hidden subtrees, tablists (their labels move onto
   the panels), visually hidden text that only repeats visible text, and
   anything a page config lists in `exclude`. */
'use strict';

/* ---------------- parser ---------------- */
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style', 'textarea', 'template', 'noscript', 'title']);
const P_CLOSERS = new Set(['address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul']);

function parseHTML(src) {
  const root = { tag: '#root', attrs: {}, children: [], parent: null };
  let cur = root;
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)\/?>/g;
  let m, last = 0;
  while ((m = re.exec(src))) {
    if (RAW.has(cur.tag)) {
      // inside a raw-text element only its own closing tag counts
      if (m[1] && m[1].toLowerCase() === cur.tag) { cur = cur.parent; last = re.lastIndex; }
      continue;
    }
    if (m.index > last) cur.children.push({ tag: '#text', text: src.slice(last, m.index), parent: cur });
    last = re.lastIndex;
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) {
      const t = m[1].toLowerCase();
      let n = cur;
      while (n && n !== root && n.tag !== t) n = n.parent;
      if (n && n !== root) cur = n.parent;
      continue;
    }
    const tag = m[2].toLowerCase();
    /* implied end tags, the few the site relies on */
    if (P_CLOSERS.has(tag) && cur.tag === 'p') cur = cur.parent;
    if (tag === 'li' && cur.tag === 'li') cur = cur.parent;
    if ((tag === 'td' || tag === 'th') && (cur.tag === 'td' || cur.tag === 'th')) cur = cur.parent;
    if (tag === 'tr') { if (cur.tag === 'td' || cur.tag === 'th') cur = cur.parent; if (cur.tag === 'tr') cur = cur.parent; }
    const attrs = {};
    (m[3] || '').replace(/([\w:-]+)(?:\s*=\s*("([^"]*)"|'([^']*)'|[^\s"'>]+))?/g,
      (_, k, v, dq, sq) => { attrs[k.toLowerCase()] = dq != null ? dq : sq != null ? sq : (v || ''); return ''; });
    const node = { tag, attrs, children: [], parent: cur };
    cur.children.push(node);
    if (!VOID.has(tag) && !m[0].endsWith('/>')) cur = node;
  }
  if (last < src.length && !RAW.has(cur.tag)) cur.children.push({ tag: '#text', text: src.slice(last), parent: cur });
  return root;
}

function walk(node, fn) { if (fn(node) === false) return; (node.children || []).forEach((c) => walk(c, fn)); }
function findAll(node, pred) { const out = []; walk(node, (n) => { if (n !== node && n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function hasClass(n, c) { return !!(n && n.attrs && (' ' + (n.attrs.class || '') + ' ').includes(' ' + c + ' ')); }
function byId(root, id) { let hit = null; walk(root, (n) => { if (hit) return false; if (n.attrs && n.attrs.id === id) { hit = n; return false; } }); return hit; }

/* ---------------- text ---------------- */
const ENT = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ensp: ' ', emsp: ' ', thinsp: ' ', hairsp: ' ',
  middot: '·', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', sbquo: '‚', bdquo: '„',
  ndash: '–', mdash: '—', minus: '−', times: '×', divide: '÷', asymp: '≈', ge: '≥', le: '≤', ne: '≠', plusmn: '±',
  darr: '↓', uarr: '↑', rarr: '→', larr: '←', harr: '↔', bull: '•', deg: '°', euro: '€', pound: '£', yen: '¥',
  copy: '©', reg: '®', trade: '™', sect: '§', para: '¶', laquo: '«', raquo: '»', prime: '′', Prime: '″',
  eacute: 'é', egrave: 'è', ecirc: 'ê', agrave: 'à', aacute: 'á', acirc: 'â', ccedil: 'ç', ocirc: 'ô', ouml: 'ö', uuml: 'ü', auml: 'ä', iuml: 'ï', icirc: 'î',
  sup2: '²', sup3: '³', frac12: '½', frac14: '¼', frac34: '¾', infin: '∞', micro: 'µ', check: '✓',
};
function decode(s) {
  return String(s)
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&([a-zA-Z][a-zA-Z0-9]*);/g, (w, n) => (ENT[n] != null ? ENT[n] : ENT[n.toLowerCase()] != null ? ENT[n.toLowerCase()] : w));
}
const ws = (s) => s.replace(/[\s ]+/g, ' ');
const norm = (s) => ws(s).trim();
/* decorative glyphs the pages draw as text: chevrons, external-link arrows */
const DECOR = /[▸▾▴▶◂◀↗↘⌄]/g;
/* two runs from different elements meet with no whitespace: does the
   reader need a space? (a word or a sentence end, then a word) */
const elGap = (a, b) => a && b && !/\s$/.test(a) && !/^\s/.test(b) && !/^[.,;:!?)\]’”]/.test(b) && !(/^%/.test(b) && !/%$/.test(a)) && !/[($“‘#~≈<−+\-/]$/.test(a);
const needsGap = (a, b) => (/[\p{L}\p{N}]$/u.test(a) || /[.,;:!?)]$/.test(a)) && /^[\p{L}\p{N}$€£~≈<>]/u.test(b);

/* ---------------- classification ---------------- */
const BLOCK = new Set(['address', 'article', 'aside', 'blockquote', 'body', 'dd', 'details', 'dialog', 'div', 'dl', 'dt', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hgroup', 'hr', 'li', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'summary', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'ul', 'caption', 'html']);
const SKIP_TAGS = new Set(['script', 'style', 'svg', 'head', 'template', 'noscript', 'textarea', 'select', 'input', 'img', 'picture', 'video', 'audio', 'canvas', 'iframe', 'object', 'embed', 'source', 'track', 'form', 'dialog', 'nav', 'footer', 'button', 'label', 'colgroup', 'col', 'map', 'meta', 'link', 'title', 'hr']);
const HEADING = { h1: 2, h2: 2, h3: 3, h4: 4, h5: 5, h6: 5 };
/* visually hidden classes on these pages (each one's CSS clips to 1px) */
const VH = ['pvc-vh', 'bfc-sr', 'qi-sr', 'th-band-th', 'stk-vh', 'bnt-fstatus', 'lp-vh', 'sr-only', 'visually-hidden'];
const isVH = (n) => VH.some((c) => hasClass(n, c));

class Converter {
  constructor(src, opts) {
    this.opts = opts;
    this.origin = opts.origin;
    this.pageUrl = opts.pageUrl;
    this.root = parseHTML(src);
    this.blockCache = new Map();
    this.labels = new Map(); // panel node -> label
    this.tabOrder = new Map(); // panel node -> its tab's position
    this.labelTabs();
    this.out = []; // blocks: { type, text, level?, id? }
    this.sections = [];
    this.headings = [];
  }

  /* ---- exclusion ---- */
  excluded(n) {
    if (n.tag === '#text') return false;
    if (SKIP_TAGS.has(n.tag)) return true;
    const a = n.attrs || {};
    if (a['aria-hidden'] === 'true' && !this.labels.has(n)) return true;
    if (a.role === 'tablist') return true;
    if (hasClass(n, 'skip-link') || hasClass(n, 'vc-header')) return true;
    if (n.tag === 'header' && hasClass(n, 'vc-header')) return true;
    for (const sel of this.opts.exclude || []) {
      if (sel.startsWith('#') ? a.id === sel.slice(1) : hasClass(n, sel.slice(1))) return true;
    }
    return false;
  }

  /* ---- tabs: move each tab's label onto the panel it opens ---- */
  labelTabs() {
    const tabs = findAll(this.root, (n) => n.attrs.role === 'tab');
    const tabLabel = (t) => {
      const parts = [];
      walk(t, (x) => {
        if (x.tag === 'svg' || (x.attrs && x.attrs['aria-hidden'] === 'true' && x !== t) || x.tag === 'img') return false;
        if (x.tag === '#text') { const s = norm(decode(x.text)); if (s) parts.push(s); }
      });
      let s = parts.join(' ').replace(DECOR, '').replace(/\s+/g, ' ').trim();
      if (s.length > 90) s = s.slice(0, 89).replace(/\s+\S*$/, '') + '…';
      return s;
    };
    const controlled = new Map();
    tabs.forEach((t) => {
      const c = t.attrs['aria-controls'];
      if (c) controlled.set(c, (controlled.get(c) || 0) + 1);
    });
    tabs.forEach((t) => {
      const label = tabLabel(t);
      if (!label) return;
      const pos = t.parent ? t.parent.children.filter((x) => x.attrs && x.attrs.role === 'tab').indexOf(t) : 0;
      const setLabel = (node) => { this.labels.set(node, label); this.tabOrder.set(node, pos); };
      const c = t.attrs['aria-controls'];
      const panel = c ? byId(this.root, c) : null;
      if (panel) {
        const keys = Object.keys(t.attrs).filter((k) => k.startsWith('data-') && !k.startsWith('data-umami'));
        let hits = [];
        for (const k of keys) {
          hits = findAll(panel, (n) => n.attrs[k] === t.attrs[k]);
          // the topmost carrier only
          hits = hits.filter((h) => !hits.some((o) => o !== h && isAncestor(o, h)));
          if (hits.length) break;
        }
        if (hits.length) hits.forEach(setLabel);
        else if (controlled.get(c) === 1) setLabel(panel);
      }
      if (t.attrs.id) {
        findAll(this.root, (n) => n.attrs['aria-labelledby'] === t.attrs.id && n.attrs.role === 'tabpanel')
          .forEach(setLabel);
      }
    });
  }

  isBlock(n) {
    if (n.tag === '#text') return false;
    if (this.blockCache.has(n)) return this.blockCache.get(n);
    let b = BLOCK.has(n.tag);
    if (!b) b = (n.children || []).some((c) => !this.excluded(c) && this.isBlock(c));
    this.blockCache.set(n, b);
    return b;
  }

  /* visible text of a node, for the visually-hidden duplicate test */
  visibleText(n) {
    let s = '';
    const rec = (x) => {
      if (x.tag === '#text') { s += decode(x.text) + ' '; return; }
      if (this.excluded(x) || isVH(x)) return;
      x.children.forEach(rec);
    };
    rec(n);
    return norm(s).toLowerCase();
  }
  vhDuplicate(n) {
    let p = n.parent;
    while (p && p.parent && !this.isBlock(p)) p = p.parent;
    // climb one more level: a label often repeats its sibling block's text
    const scope = p && p.parent && p.parent.tag !== '#root' ? p.parent : p;
    const mine = norm(this.textRaw(n)).toLowerCase().replace(/[.:,;]+$/, '');
    if (!mine) return true;
    const vis = this.visibleText(scope || n);
    return vis.includes(mine);
  }
  textRaw(n) {
    let s = '';
    walk(n, (x) => { if (x.tag === 'svg' || x.tag === 'script' || x.tag === 'style') return false; if (x.tag === '#text') s += decode(x.text) + ' '; });
    return s;
  }

  abs(href) {
    if (!href) return '';
    href = decode(href).trim();
    if (/^(javascript|data|mailto|tel):/i.test(href)) return '';
    if (href.startsWith('#')) return this.pageUrl + href;
    if (href.startsWith('//')) return 'https:' + href;
    if (/^https?:/i.test(href)) return href;
    if (href.startsWith('/')) return this.origin + href;
    return this.origin + '/' + href.replace(/^\.\//, '');
  }

  claimNote(a) {
    const src = a['data-src'];
    if (!src) return null;
    const also = (a['data-src-also'] || '').split(/\s+/).filter(Boolean);
    const checked = a['data-checked'] ? ', checked ' + a['data-checked'] : '';
    if (src === 'owner') return { urls: [], text: '(source: the author' + checked + ')' };
    const urls = [src, ...also].map((u) => this.abs(u));
    return { urls, text: '(' + (urls.length > 1 ? 'sources: ' : 'source: ') + urls.join(', ') + checked + ')' };
  }

  /* ---- inline rendering: returns { text, notes } ---- */
  inline(n, ctx) {
    let text = '';
    const notes = [];
    let prevEl = false;
    const push = (s, fromEl) => {
      if (!s) return;
      if ((fromEl && prevEl) ? elGap(text, s) : ((fromEl || prevEl) && needsGap(text, s))) text += ' ';
      text += s;
    };
    for (const c of n.children || []) {
      if (c.tag === '#text') { push(ws(decode(c.text)), false); prevEl = false; continue; }
      if (c.tag === 'br') { text += ' '; prevEl = false; continue; }
      if (c.tag === 'img') {
        if (ctx.inLink && ctx.useAlt && c.attrs.alt) push(norm(decode(c.attrs.alt)), true);
        continue;
      }
      if (this.excluded(c) && !isAccordionHead(c)) continue;
      if (isVH(c) && this.vhDuplicate(c)) continue;
      const r = this.renderInlineEl(c, ctx);
      push(r.text, true);
      notes.push(...r.notes);
      prevEl = true;
    }
    return { text, notes };
  }
  renderInlineEl(c, ctx) {
    let r;
    if (c.tag === 'a' && !ctx.inLink && !ctx.plain) {
      const href = this.abs(c.attrs.href);
      let inner = this.inline(c, { ...ctx, inLink: true });
      let t = norm(inner.text).replace(DECOR, '').replace(/\s*→$/, '').trim();
      const alts = findAll(c, (x) => x.tag === 'img' && x.attrs.alt).map((x) => norm(decode(x.attrs.alt)));
      const opens = alts.map((x) => (x.match(/Opens ([^.]+)/) || [])[1]).filter(Boolean)[0];
      if (opens) t = opens.charAt(0).toUpperCase() + opens.slice(1);
      else if (!t && alts.length) {
        // an image-only link: its alt names it, when the alt is a name
        inner = this.inline(c, { ...ctx, inLink: true, useAlt: true });
        t = norm(inner.text).replace(DECOR, '').trim();
        if (t.length > 80) t = href.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
      }
      r = { text: t && href ? `[${escLink(t)}](${href})` : t, notes: inner.notes };
      if (inner.text && /^\s/.test(inner.text)) r.text = ' ' + r.text;
      if (inner.text && /\s$/.test(inner.text)) r.text += ' ';
    } else if (c.tag === 'code' && !ctx.plain) {
      const inner = this.inline(c, ctx);
      r = { text: '`' + norm(inner.text) + '`', notes: inner.notes };
    } else {
      r = this.inline(c, ctx);
    }
    const note = this.claimNote(c.attrs);
    if (note) r.notes = [...r.notes, note];
    if (c.attrs['data-tip'] && !norm(r.text)) r.text = norm(decode(c.attrs['data-tip']));
    return r;
  }

  /* ---- block output ---- */
  emit(block) { this.out.push(block); }
  flushPara(buf, ctx) {
    let t = norm(buf.text).replace(DECOR, '').replace(/\s+([,.;:!?])/g, '$1').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim();
    // a paragraph with no letter or digit is a glyph (₿, →): decoration
    if (!t || !/[\p{L}\p{N}]/u.test(t)) { buf.text = ''; buf.notes = []; return; }
    t = this.withNotes(t, buf.notes);
    this.emit({ type: 'p', text: t });
    buf.text = ''; buf.notes = [];
  }
  withNotes(t, notes) {
    const seen = new Set();
    for (const nt of notes) {
      if (seen.has(nt.text)) continue;
      seen.add(nt.text);
      // the text already names this source: no need to repeat it
      if (nt.urls.length && nt.urls.every((u) => t.includes(u))) continue;
      t += ' ' + nt.text;
    }
    return t;
  }

  /* render a block container's children */
  blocks(n, ctx) {
    const buf = { text: '', notes: [] };
    let prevEl = false;
    /* panels read in their tabs' order, even where the DOM keeps another */
    let kids = n.children || [];
    const slots = kids.map((c, i) => (this.tabOrder.has(c) ? i : -1)).filter((i) => i >= 0);
    if (slots.length > 1) {
      const sorted = slots.map((i) => kids[i]).sort((x, y) => this.tabOrder.get(x) - this.tabOrder.get(y));
      kids = kids.slice();
      slots.forEach((i, k) => { kids[i] = sorted[k]; });
    }
    for (const c of kids) {
      if (c.tag === '#text') {
        const s = ws(decode(c.text));
        if (prevEl && needsGap(buf.text, s)) buf.text += ' ';
        buf.text += s; prevEl = false; continue;
      }
      if (c.tag === 'br') { buf.text += ' '; continue; }
      if (this.excluded(c) && !isAccordionHead(c)) continue;
      if (isVH(c) && this.vhDuplicate(c)) continue;
      if (this.opts.hook) {
        const h = this.opts.hook(c, this);
        if (h) { this.flushPara(buf, ctx); h.forEach((b) => this.emit(b)); continue; }
      }
      if (c.tag === 'button') {
        // an accordion head: its text names the row that follows
        this.flushPara(buf, ctx);
        const t = norm(this.inline(c, { ...ctx, plain: true }).text).replace(DECOR, '').trim();
        if (t) this.emit({ type: 'label', text: t });
        continue;
      }
      if (!this.isBlock(c)) {
        const r = this.renderInlineEl(c, ctx);
        if (prevEl ? elGap(buf.text, r.text) : needsGap(buf.text, r.text)) buf.text += ' ';
        buf.text += r.text; buf.notes.push(...r.notes); prevEl = true;
        continue;
      }
      this.flushPara(buf, ctx);
      this.block(c, ctx);
      prevEl = false;
    }
    this.flushPara(buf, ctx);
  }

  block(n, ctx) {
    const a = n.attrs;
    const label = this.labels.get(n);
    if (label) this.emit({ type: 'label', text: 'Tab: ' + label });
    const start = this.out.length;
    const note = this.claimNote(a);
    /* a card (one heading inside): its id moves onto the heading */
    const isCard = !HEADING[n.tag] && findAll(n, (x) => HEADING[x.tag]).length === 1;
    const childCtx = a.id && isCard ? { ...ctx, pendingId: a.id, pendingOwner: n } : ctx;

    if (HEADING[n.tag]) {
      const t = norm(this.inline(n, { ...ctx, plain: true }).text).replace(DECOR, '').replace(/\s+([,.;:!?])/g, '$1').trim();
      if (t) {
        let id = a.id || '';
        if (!id && ctx.pendingId && !ctx.pendingOwner.usedId) { id = ctx.pendingId; ctx.pendingOwner.usedId = true; }
        this.emit({ type: 'h', level: HEADING[n.tag], text: t, id });
        this.headings.push({ tag: n.tag, text: t, id });
      }
    } else if (n.tag === 'ul' || n.tag === 'ol') {
      this.list(n, ctx);
    } else if (n.tag === 'table') {
      this.table(n, ctx);
    } else if (n.tag === 'summary') {
      const t = norm(this.inline(n, { ...ctx, plain: true }).text).replace(DECOR, '').trim();
      if (t) this.emit({ type: 'label', text: t });
    } else if (n.tag === 'blockquote') {
      const sub = this.sub(n, ctx);
      sub.forEach((b) => { if (b.type === 'p' || b.type === 'label') b.quote = true; this.emit(b); });
    } else if (n.tag === 'a') {
      // a card link that wraps whole blocks: its blocks, then where it points
      const href = this.abs(a.href);
      this.blocks(n, { ...childCtx, inLink: true });
      const parts = this.out.slice(start);
      if (parts.length > 1 && parts.every((b) => b.type === 'p') && parts.reduce((k, b) => k + b.text.length, 0) <= 220) {
        // a small card of short lines (a figure, a date, a caption): one line
        this.out.splice(start, parts.length, { type: 'p', text: parts.map((b) => b.text).join(' · ') + (href ? ` (link: ${href})` : '') });
      } else if (href && this.out.length > start) this.emit({ type: 'p', text: `Link: ${href}` });
    } else if (n.tag === 'dl') {
      // term: definition, one line per pair; a term with no value is a slot JS fills
      const lines = [];
      let term = null;
      const pairs = findAll(n, (x) => (x.tag === 'dt' || x.tag === 'dd') && !this.excluded(x));
      for (const c of pairs) {
        if (c.tag === 'dt') term = norm(this.inline(c, { ...ctx, plain: true }).text);
        else if (c.tag === 'dd') {
          const v = this.sub(c, ctx).map((b) => b.text).join(' ');
          if (v) lines.push('- ' + (term ? term + ': ' : '') + v);
          term = null;
        }
      }
      if (lines.length) this.emit({ type: 'raw', text: lines.join('\n') });
    } else {
      this.blocks(n, childCtx);
    }

    /* a card's short kicker lines (a date, a label) read after its title;
       section heads and heroes keep their order */
    if (isCard && (n.tag === 'a' || n.tag === 'article' || /card/.test(a.class || ''))) {
      const h = this.out.findIndex((b, i) => i >= start && b.type === 'h');
      const lead = h > start ? this.out.slice(start, h) : [];
      if (lead.length && lead.every((b) => b.type === 'p' && b.text.length <= 40)) {
        this.out.splice(start, lead.length);
        this.out.splice(start + 1, 0, { type: 'p', text: lead.map((b) => b.text).join(' · ') });
      }
    }

    if (note) {
      const last = this.out[this.out.length - 1];
      const block = this.out.slice(start).map((b) => b.text).join(' ');
      const named = note.urls.length && note.urls.every((u) => block.includes(u));
      if (this.out.length > start && !named) {
        // after the block's last paragraph; a list or table gets its own line
        if (last && last.type === 'p') last.text += ' ' + note.text;
        else this.emit({ type: 'p', text: note.text });
      }
    }
  }

  /* render a subtree into its own block list */
  sub(n, ctx, asContainer = true) {
    const saved = this.out;
    this.out = [];
    if (asContainer) this.blocks(n, ctx); else this.block(n, ctx);
    const res = this.out;
    this.out = saved;
    return res;
  }

  list(n, ctx) {
    const ordered = n.tag === 'ol';
    let i = 0;
    const lines = [];
    for (const li of n.children) {
      if (li.tag !== 'li' || this.excluded(li)) continue;
      if (isVH(li) && this.vhDuplicate(li)) continue;
      const parts = this.sub(li, ctx);
      if (!parts.length) continue;
      i += 1;
      const bullet = ordered ? `${i}. ` : '- ';
      const pad = ' '.repeat(bullet.length);
      const rendered = parts.map((b) => renderBlock(b)).filter(Boolean);
      // short label-only fragments of one item read as one line
      const flat = parts.every((b) => b.type === 'p' || b.type === 'label') && rendered.join(' ').length < 400;
      if (flat) lines.push(bullet + parts.map((b) => b.text).join(' · '));
      else lines.push(bullet + rendered.join('\n\n').split('\n').map((l, k) => (k ? (l ? pad + l : '') : l)).join('\n'));
    }
    if (lines.length) this.emit({ type: 'raw', text: lines.join('\n') });
  }

  table(n, ctx) {
    const rows = findAll(n, (x) => x.tag === 'tr' && closestTable(x) === n);
    const cellsOf = (tr) => tr.children.filter((c) => c.tag === 'td' || c.tag === 'th');
    let width = 0;
    rows.forEach((r) => { const w = cellsOf(r).reduce((s, c) => s + (+c.attrs.colspan || 1), 0); if (cellsOf(r).length > 1) width = Math.max(width, w); });
    const cellText = (c) => {
      const parts = this.sub(c, { ...ctx });
      let t = parts.map((b) => b.text).join(' ').replace(/\|/g, '\\|');
      if (!t) {
        const tips = findAll(c, (x) => x.attrs['data-tip']).map((x) => norm(decode(x.attrs['data-tip'])));
        if (c.attrs['data-tip']) tips.unshift(norm(decode(c.attrs['data-tip'])));
        t = tips.join(' · ');
      }
      return t;
    };
    const header = [];
    const body = [];
    const details = [];
    let lastMain = null;
    for (const r of rows) {
      if (this.excluded(r) && !isVH(r)) continue;
      const cells = cellsOf(r);
      if (!cells.length) continue;
      const inHead = r.parent && r.parent.tag === 'thead';
      if (cells.length === 1 && width > 1 && (+cells[0].attrs.colspan || 1) >= width - 0) {
        const parts = this.sub(cells[0], ctx);
        if (parts.length) details.push({ row: lastMain, parts });
        continue;
      }
      const texts = cells.map(cellText);
      if (inHead || (!header.length && !body.length && cells.every((c) => c.tag === 'th'))) {
        if (!header.length) header.push(...texts);
        continue;
      }
      body.push(texts);
      lastMain = { title: texts[0].replace(/\\\|/g, '|'), id: r.attrs.id || '' };
    }
    if (!body.length && !header.length && !details.length) return;
    const caption = findAll(n, (x) => x.tag === 'caption')[0];
    const capText = caption ? norm(this.inline(caption, { ...ctx, plain: true }).text) : (n.attrs['aria-label'] ? norm(decode(n.attrs['aria-label'])) : '');
    if (capText) this.emit({ type: 'label', text: 'Table: ' + capText });
    const cols = Math.max(header.length, ...body.map((r) => r.length), 1);
    if (body.length) {
      const head = header.length ? header : body.shift();
      const pad = (r) => { const x = r.slice(0, cols); while (x.length < cols) x.push(''); return x; };
      const lines = ['| ' + pad(head).join(' | ') + ' |', '|' + ' --- |'.repeat(cols)];
      body.forEach((r) => lines.push('| ' + pad(r).join(' | ') + ' |'));
      this.emit({ type: 'raw', text: lines.join('\n') });
    }
    for (const d of details) {
      const title = d.row ? `**${d.row.title}**${d.row.id ? ` {#${d.row.id}}` : ''}: ` : '';
      const [first, ...rest] = d.parts;
      this.emit({ type: first.type === 'h' ? 'p' : first.type, text: title + first.text });
      rest.forEach((b) => this.emit(b));
    }
  }

  run(startNode) {
    this.blocks(startNode || this.root, {});
    return this.out;
  }
}

/* an accordion row's head: a button that expands a region; its text names the row */
function isAccordionHead(n) { return n.tag === 'button' && n.attrs['aria-expanded'] != null; }
function isAncestor(a, b) { for (let x = b.parent; x; x = x.parent) if (x === a) return true; return false; }
function closestTable(n) { for (let x = n.parent; x; x = x.parent) if (x.tag === 'table') return x; return null; }
function escLink(t) { return t.replace(/\[/g, '\\[').replace(/\]/g, '\\]'); }

function renderBlock(b) {
  switch (b.type) {
    case 'h': return '#'.repeat(b.level) + ' ' + b.text + (b.id ? ` {#${b.id}}` : '');
    case 'label': return (b.quote ? '> ' : '') + '**' + b.text.replace(/\*\*/g, '') + '**';
    case 'p': return (b.quote ? '> ' : '') + b.text;
    default: return b.text;
  }
}

/* final pass: merge a bare section number into the heading after it, drop
   repeated paragraphs, and join */
function finish(blocks) {
  const out = [];
  const seenLong = new Set();
  for (const b of blocks) {
    const prev = out[out.length - 1];
    if (b.type === 'h' && prev && prev.type === 'p' && /^\d{1,2}$/.test(prev.text)) { out.pop(); b.text = prev.text + ' · ' + b.text; }
    if (b.type === 'p' && prev && prev.type === 'p' && prev.text === b.text) continue;
    if (b.type === 'label' && prev && prev.type === 'label' && prev.text === b.text) continue;
    if (b.type === 'p' && b.text.length >= 200) {
      if (seenLong.has(b.text)) continue;
      seenLong.add(b.text);
    }
    out.push(b);
  }
  return out.map(renderBlock).filter(Boolean).join('\n\n');
}

module.exports = { parseHTML, walk, findAll, hasClass, byId, decode, norm, Converter, renderBlock, finish };
