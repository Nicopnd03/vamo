/* Mini moteur des maquettes du back-office Flano (pages statiques).
   Interprète {{chemin}}, <sc-for>, <sc-if>, onClick/onChange et le menu partagé. */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) { this.state = Object.assign({}, this.state, patch); if (this._render) this._render(); }
    renderVals() { return {}; }
  }

  function resolve(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    let v = scope;
    for (const k of path.split('.')) { if (v == null) return undefined; v = v[k]; }
    return v;
  }
  const ONLY = /^\s*\{\{([^}]+)\}\}\s*$/;
  function interp(str, scope) {
    return str.replace(/\{\{([^}]+)\}\}/g, (_, p) => { const v = resolve(p, scope); return v == null || v === false ? '' : String(v); });
  }

  function processNode(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(interp(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'sc-for') {
      const m = (node.getAttribute('list') || '').match(ONLY);
      const list = m ? resolve(m[1], scope) : [];
      const as = node.getAttribute('as');
      (list || []).forEach((item, i) => {
        const s = Object.create(scope); s[as] = item; s.$index = i;
        node.childNodes.forEach((c) => processNode(c, s, out));
      });
      return;
    }
    if (tag === 'sc-if') {
      const m = (node.getAttribute('value') || '').match(ONLY);
      if (m && resolve(m[1], scope)) node.childNodes.forEach((c) => processNode(c, scope, out));
      return;
    }
    if (tag === 'dc-import') {
      const name = node.getAttribute('name');
      const props = {};
      for (const a of node.attributes) if (!/^(name|hint-)/.test(a.name)) props[a.name] = interp(a.value, scope);
      const wrap = document.createElement('div');
      wrap.style.cssText = 'flex:0 0 auto;display:flex';
      renderComponent(window.DC_COMPONENTS[name], props, wrap);
      out.appendChild(wrap);
      return;
    }
    const el = document.createElement(tag === 'template' ? 'div' : tag);
    for (const a of node.attributes) {
      const n = a.name;
      if (n.startsWith('hint-')) continue;
      const m = a.value.match(ONLY);
      if (n.startsWith('on') && m) {
        const fn = resolve(m[1], scope);
        if (typeof fn === 'function') el.addEventListener(n.slice(2).toLowerCase(), (e) => { if (el.tagName === 'A') e.preventDefault(); fn(e); });
        continue;
      }
      if (m) {
        const v = resolve(m[1], scope);
        if (n === 'checked' || n === 'readonly' || n === 'disabled' || n === 'selected') { if (v) el.setAttribute(n, ''); el[n === 'readonly' ? 'readOnly' : n] = !!v; continue; }
        if (n === 'value') { el.setAttribute('value', v == null ? '' : String(v)); continue; }
        if (n.startsWith('aria-')) { el.setAttribute(n, String(!!v === v ? v : v ?? '')); continue; }
        if (v == null || v === false) continue;
        el.setAttribute(n, String(v));
        continue;
      }
      el.setAttribute(n, interp(a.value, scope));
    }
    if (el.tagName === 'A') {
      const h = el.getAttribute('href') || '';
      if (h.endsWith('.dc.html')) el.setAttribute('href', h.replace(/\.dc\.html$/, '.html'));
    }
    node.childNodes.forEach((c) => processNode(c, scope, el));
    out.appendChild(el);
  }

  function renderComponent(def, props, host) {
    const Cls = def.logic ? new Function('DCLogic', def.logic + '\n;return Component;')(DCLogic) : DCLogic;
    const inst = new Cls(props);
    inst.props = props;
    const tpl = document.createElement('template');
    tpl.innerHTML = def.html;
    inst._render = () => {
      const frag = document.createDocumentFragment();
      const vals = inst.renderVals() || {};
      tpl.content.childNodes.forEach((c) => processNode(c, vals, frag));
      host.replaceChildren(frag);
    };
    inst._render();
  }

  window.DCLogic = DCLogic;
  window.DC_COMPONENTS = window.DC_COMPONENTS || {};
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.getElementById('dc-page');
    const logic = document.getElementById('dc-logic');
    renderComponent({ html: page.innerHTML, logic: logic ? logic.textContent : '' }, {}, document.getElementById('dc-root'));
  });
})();
