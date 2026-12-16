/* Flano prototype runtime — small template renderer for the exported screens.
   Each screen holds a <template id="dc-tpl"> with {{holes}}, <sc-if> and <sc-for>,
   plus a <script type="text/x-dc"> that defines `class Component extends DCLogic`. */
(function () {
  'use strict';

  var pending = false;
  var app = null;

  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  }
  DCLogic.prototype.setState = function (o) {
    if (typeof o === 'function') o = o(this.state, this.props);
    this.state = Object.assign({}, this.state, o || {});
    schedule();
  };
  DCLogic.prototype.forceUpdate = function () { schedule(); };
  window.DCLogic = DCLogic;

  function schedule() {
    if (pending) return;
    pending = true;
    // Render after the current event has finished bubbling, so a re-render
    // never swaps a node that is still on the event path.
    setTimeout(function () { pending = false; render(); }, 0);
  }

  /* ---------- value lookup ---------- */
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function lookup(path, scope) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.');
    var cur;
    for (var s = scope; s; s = s.__parent) {
      if (Object.prototype.hasOwnProperty.call(s.vars, parts[0])) { cur = s.vars[parts[0]]; break; }
    }
    for (var i = 1; i < parts.length && cur != null; i++) cur = cur[parts[i]];
    return cur;
  }

  function toText(v) {
    if (v === null || v === undefined || v === false || v === true) return '';
    return String(v);
  }

  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) { return toText(lookup(p, scope)); });
  }

  function fixAssets(v) {
    if (typeof v !== 'string') return v;
    return v.replace(/img\/([0-9a-f]{32})(?!\.jpg)/g, 'img/$1.jpg');
  }

  /* ---------- template -> virtual nodes ---------- */
  function build(nodes, scope, out) {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.nodeType === 3) {
        var t = n.nodeValue;
        if (t.indexOf('{{') !== -1) t = interp(t, scope);
        out.push({ text: t });
      } else if (n.nodeType === 1) {
        var tag = n.tagName.toLowerCase();
        if (tag === 'sc-if') {
          var cond = attrValue(n.getAttribute('value') || '', scope);
          if (cond) build(n.childNodes, scope, out);
        } else if (tag === 'sc-for') {
          var list = attrValue(n.getAttribute('list') || '', scope) || [];
          var as = n.getAttribute('as') || 'item';
          for (var k = 0; k < list.length; k++) {
            var vars = { $index: k };
            vars[as] = list[k];
            build(n.childNodes, { vars: vars, __parent: scope }, out);
          }
        } else {
          var v = { tag: tag, attrs: {}, events: {}, children: [] };
          for (var a = 0; a < n.attributes.length; a++) {
            var at = n.attributes[a];
            var name = at.name;
            if (name.indexOf('hint-') === 0) continue;
            if (name.length > 2 && name.slice(0, 2) === 'on') {
              var fn = attrValue(at.value, scope);
              if (typeof fn === 'function') v.events[name.slice(2)] = fn;
              continue;
            }
            v.attrs[name] = fixAssets(attrValue(at.value, scope));
          }
          build(n.childNodes, scope, v.children);
          out.push(v);
        }
      }
    }
    return out;
  }

  function attrValue(raw, scope) {
    var m = WHOLE.exec(raw);
    if (m) return lookup(m[1], scope);
    if (raw.indexOf('{{') !== -1) return interp(raw, scope);
    return raw;
  }

  /* ---------- patch real DOM ---------- */
  var SVG_NS = 'http://www.w3.org/2000/svg';
  function create(v, inSvg) {
    if (v.text !== undefined) return document.createTextNode(v.text);
    var svg = inSvg || v.tag === 'svg';
    var el = svg ? document.createElementNS(SVG_NS, v.tag) : document.createElement(v.tag);
    el.__dcEvents = {};
    update(el, v, svg);
    return el;
  }

  function sameKind(el, v) {
    if (v.text !== undefined) return el.nodeType === 3;
    return el.nodeType === 1 && el.tagName.toLowerCase() === v.tag;
  }

  function update(el, v, svg) {
    var old = el.__dcAttrs || {};
    var name;
    for (name in old) {
      if (!(name in v.attrs)) {
        el.removeAttribute(name);
        if (name === 'value') el.value = '';
      }
    }
    for (name in v.attrs) {
      var val = v.attrs[name];
      if (name === 'value' && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT')) {
        var s = toText(val);
        if (el.value !== s) el.value = s;
        continue;
      }
      if (name === 'checked' && el.tagName === 'INPUT') { el.checked = !!val && val !== 'false'; continue; }
      if (val === false || val === null || val === undefined) {
        if (el.hasAttribute(name)) el.removeAttribute(name);
      } else {
        var str = val === true ? '' : String(val);
        if (el.getAttribute(name) !== str) el.setAttribute(name, str);
      }
    }
    el.__dcAttrs = v.attrs;
    // events: one stable listener per type that calls the latest handler
    var evs = el.__dcEvents || (el.__dcEvents = {});
    for (name in v.events) {
      if (!evs[name]) {
        (function (type) {
          el.addEventListener(type, function (e) {
            var h = el.__dcEvents[type];
            if (type === 'click' && el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault();
            if (h) h(e);
          });
        })(name);
      }
      evs[name] = v.events[name];
    }
    for (name in evs) if (!(name in v.events)) evs[name] = null;
    patchChildren(el, v.children, svg && v.tag !== 'foreignobject');
  }

  function patchChildren(parent, vkids, svg) {
    var kids = parent.childNodes;
    for (var i = 0; i < vkids.length; i++) {
      var v = vkids[i];
      var el = kids[i];
      if (el && sameKind(el, v)) {
        if (v.text !== undefined) { if (el.nodeValue !== v.text) el.nodeValue = v.text; }
        else update(el, v, svg || v.tag === 'svg');
      } else {
        var fresh = create(v, svg);
        if (el) parent.replaceChild(fresh, el); else parent.appendChild(fresh);
      }
    }
    while (parent.childNodes.length > vkids.length) parent.removeChild(parent.lastChild);
  }

  /* ---------- boot ---------- */
  function render() {
    var vals = app.comp.renderVals() || {};
    var vnodes = build(app.tpl.content.childNodes, { vars: vals, __parent: null }, []);
    patchChildren(app.root, vnodes, false);
  }

  function readProps(script) {
    var props = {};
    try {
      var spec = JSON.parse(script.getAttribute('data-props') || '{}');
      Object.keys(spec).forEach(function (k) {
        if (k.charAt(0) !== '$' && spec[k] && 'default' in spec[k]) props[k] = spec[k]['default'];
      });
    } catch (e) { /* no props */ }
    var q = new URLSearchParams(location.search);
    q.forEach(function (val, key) {
      props[key] = val === 'true' ? true : val === 'false' ? false : val;
    });
    return props;
  }

  function boot() {
    var tpl = document.getElementById('dc-tpl');
    var script = document.querySelector('script[type="text/x-dc"]');
    var root = document.getElementById('dc-root');
    var Component = new Function('DCLogic', script.textContent + '\n;return Component;')(DCLogic);
    var comp = new Component(readProps(script));
    if (!comp.state) comp.state = {};
    app = { tpl: tpl, root: root, comp: comp };
    render();
    if (typeof comp.componentDidMount === 'function') comp.componentDidMount();
    window.addEventListener('pagehide', function () {
      if (typeof comp.componentWillUnmount === 'function') comp.componentWillUnmount();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
