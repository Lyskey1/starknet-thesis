'use strict';
/* String-level edits to the pages' JSON-LD (2026-12-24).

   The static pages carry their structured data as one <script
   type="application/ld+json"> block, and other scripts and people edit the
   same files. Re-serialising a whole block would reformat it and turn a
   one-line date change into a rewrite of the block, so these helpers locate
   the exact text of one node or one member and replace only that, copying
   the block's own spacing when they insert. Each result is parsed again
   before it is returned: a broken block throws instead of being written. */

const skipWs = (t, i) => { while (i < t.length && /\s/.test(t[i])) i++; return i; };
function skipString(t, i) {
  i++;
  while (i < t.length) {
    if (t[i] === '\\') i += 2;
    else if (t[i] === '"') return i + 1;
    else i++;
  }
  throw new Error('ld-json: unterminated string');
}
function skipValue(t, i) {
  i = skipWs(t, i);
  const c = t[i];
  if (c === '"') return skipString(t, i);
  if (c === '{' || c === '[') {
    let depth = 0;
    while (i < t.length) {
      const ch = t[i];
      if (ch === '"') { i = skipString(t, i); continue; }
      if (ch === '{' || ch === '[') depth++;
      else if (ch === '}' || ch === ']') { depth--; if (depth === 0) return i + 1; }
      i++;
    }
    throw new Error('ld-json: unbalanced value');
  }
  const m = /^[^,}\]\s]+/.exec(t.slice(i));
  if (!m) throw new Error('ld-json: no value at ' + i);
  return i + m[0].length;
}
/* the top-level members of the object whose "{" is at `start` */
function members(t, start) {
  const out = [];
  let i = skipWs(t, start + 1);
  if (t[i] === '}') return { list: out, close: i };
  for (;;) {
    i = skipWs(t, i);
    const ks = i, ke = skipString(t, i);
    const key = JSON.parse(t.slice(ks, ke));
    i = skipWs(t, ke);
    if (t[i] !== ':') throw new Error('ld-json: expected ":"');
    const vs = skipWs(t, i + 1), ve = skipValue(t, vs);
    out.push({ key, ks, ke, vs, ve });
    i = skipWs(t, ve);
    if (t[i] === ',') { i++; continue; }
    if (t[i] === '}') return { list: out, close: i };
    throw new Error('ld-json: expected "," or "}"');
  }
}
/* the items of the array whose "[" is at `start` */
function items(t, start) {
  const out = [];
  let i = skipWs(t, start + 1);
  if (t[i] === ']') return out;
  for (;;) {
    const s = skipWs(t, i), e = skipValue(t, s);
    out.push({ s, e });
    i = skipWs(t, e);
    if (t[i] === ',') { i++; continue; }
    if (t[i] === ']') return out;
    throw new Error('ld-json: expected "," or "]"');
  }
}

const LD_RE = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g;

/* the nodes of a block: the @graph items, or the root object itself */
function nodes(body) {
  const root = skipWs(body, 0);
  if (body[root] !== '{') return [];
  const m = members(body, root);
  const g = m.list.find((x) => x.key === '@graph');
  const spans = g && body[g.vs] === '[' ? items(body, g.vs) : [{ s: root, e: skipValue(body, root) }];
  return spans.filter((sp) => body[sp.s] === '{').map((sp) => ({ ...sp, node: JSON.parse(body.slice(sp.s, sp.e)) }));
}

const pretty = (body) => body.includes('\n');
function serialize(value, body, indent) {
  if (!pretty(body)) return JSON.stringify(value);
  return JSON.stringify(value, null, 2).replace(/\n/g, '\n' + indent);
}

/* set `key` on the node spanning [s, e) of `body`; returns the new body */
function setMember(body, s, key, value, { onlyIfMissing = false } = {}) {
  const m = members(body, s);
  const hit = m.list.find((x) => x.key === key);
  if (hit && onlyIfMissing) return body;
  const lineStart = (i) => body.lastIndexOf('\n', i) + 1;
  if (hit) {
    const indent = (body.slice(lineStart(hit.ks), hit.ks).match(/^\s*/) || [''])[0];
    return body.slice(0, hit.vs) + serialize(value, body, indent) + body.slice(hit.ve);
  }
  const last = m.list[m.list.length - 1];
  if (!last) return body.slice(0, m.close) + JSON.stringify(key) + ':' + serialize(value, body, '') + body.slice(m.close);
  /* copy the separator and the key/value spacing of the last member */
  const prevEnd = m.list.length > 1 ? m.list[m.list.length - 2].ve : s + 1;
  const sepWs = body.slice(prevEnd, last.ks).replace(/^,/, '');
  const kv = body.slice(last.ke, last.vs);
  const indent = (sepWs.match(/[^\S\n]*$/) || [''])[0];
  return body.slice(0, last.ve) + ',' + sepWs + JSON.stringify(key) + kv + serialize(value, body, indent) + body.slice(last.ve);
}

/* replace the whole node spanning [s, e) */
function replaceNode(body, s, e, value) {
  const lineStart = body.lastIndexOf('\n', s) + 1;
  const indent = (body.slice(lineStart, s).match(/^\s*/) || [''])[0];
  return body.slice(0, s) + serialize(value, body, indent) + body.slice(e);
}

/* run `edit(body) -> body` on every JSON-LD block of `src`; each edited
   block must still parse */
function editBlocks(src, edit) {
  return src.replace(LD_RE, (all, a, body, c) => {
    const next = edit(body);
    if (next === body) return all;
    JSON.parse(next);
    return a + next + c;
  });
}

module.exports = { nodes, members, items, setMember, replaceNode, editBlocks, skipValue };
