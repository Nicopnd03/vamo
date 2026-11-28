/* Démo guidée automatique — uniquement pour la maquette Vamo */
(function () {
  var KEY = 'vamo-demo';
  var STEPS = [
    { page: 'Bienvenue', run: [['say', 'Bienvenue dans Vamo ! L’appli qui donne envie de sortir, pensée d’abord pour Paris.'], ['wait', 4200]] },
    { page: 'Main', run: [['say', 'Le swipe : 18 cartes pour comprendre tes goûts, en 30 secondes.'], ['wait', 1600], ['clickText', 'C\'est parti'], ['wait', 700], ['swipes', 18], ['wait', 900], ['say', 'Dernière étape, 4 questions facultatives… puis ton profil de sortie, en un mot.'], ['clickText', 'Voir mon profil'], ['wait', 3800], ['scroll', 420], ['wait', 2600]] },
    { page: 'Accueil', run: [['say', 'Sorties : des idées choisies pour toi, avec filtres, météo et sorties en couple.'], ['wait', 3200], ['click', '[aria-label^="Voir le détail"]'], ['say', 'Chaque sortie : photos, prochaines dates, avis et réservation en 2 taps.'], ['wait', 2600], ['scroll', 520], ['wait', 2600]] },
    { page: 'Quartier', run: [['say', 'Maintenant : ce qui commence dans moins d’une heure, à quelques minutes à pied, à prix cassé.'], ['wait', 3000], ['scroll', 380], ['wait', 2400]] },
    { page: 'Apres', run: [['say', 'Le jour J : ton billet s’affiche, on le scanne à l’entrée.'], ['wait', 3400], ['clickText', 'Simuler le scan'], ['say', 'Validé ! Les points sont crédités tout de suite.'], ['wait', 3200]] },
    { page: 'Binome', run: [['say', 'Ensemble : trouve des partenaires pour ne pas aller seul à une sortie.'], ['wait', 3400], ['clickText', 'Expo photo à la MEP'], ['say', 'Côté organisateur : tu choisis qui vient. L’adresse ne part qu’aux personnes acceptées.'], ['wait', 3200], ['clickText', 'Accepter'], ['wait', 1400], ['clickExact', 'Discussion'], ['say', 'La discussion s’ouvre 48 h avant et se ferme 24 h après, avec « Je suis bien rentré » épinglé.'], ['scroll', 420], ['wait', 4200]] },
    { page: 'Defis', run: [['say', 'Bons plans : 10 coupons par jour, et des lieux qui boostent tes points.'], ['wait', 3000], ['scroll', 400], ['wait', 2400]] },
    { page: 'Profil', run: [['say', 'Ton profil : ton ADN de sortie, tes niveaux, tes trophées et tes quartiers.'], ['wait', 3000], ['scroll', 460], ['wait', 2600]] },
    { page: 'Reel', run: [['say', 'Tes souvenirs en vidéo ou en carrousel, prêts à partager sur tes réseaux.'], ['wait', 2200], ['clickText', 'Créer mes souvenirs'], ['wait', 3600]] }
  ];
  var params = new URLSearchParams(location.search);
  var store = { get: function () { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } }, set: function (v) { try { if (v === null) sessionStorage.removeItem(KEY); else sessionStorage.setItem(KEY, v); } catch (e) {} } };
  if (params.get('demo') === '1') { store.set('0'); history.replaceState(null, '', location.pathname); }
  var idx = store.get(); if (idx === null) return;
  idx = parseInt(idx, 10);
  var page = document.body.getAttribute('data-screen');
  var stopped = false;

  var css = document.createElement('style');
  css.textContent = '.vd{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99999;width:min(370px,calc(100vw - 20px));background:#16161A;color:#fff;border-radius:20px;padding:12px 14px 12px;box-shadow:0 14px 40px rgba(0,0,0,.35);font:500 14px/1.4 Inter,system-ui,sans-serif;display:flex;flex-direction:column;gap:8px}' +
    '.vd-top{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#FF8A66}' +
    '.vd-x{border:none;background:rgba(255,255,255,.14);color:#fff;border-radius:999px;height:30px;padding:0 12px;font:700 12px Inter,sans-serif;cursor:pointer}' +
    '.vd-bar{height:4px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden}.vd-bar i{display:block;height:4px;background:#FF5B2E;transition:width .4s}' +
    '.vd-say{min-height:40px}.vd-ring{outline:4px solid #FF5B2E!important;outline-offset:2px;border-radius:14px;transition:outline .2s}' +
    '.vd-end{position:fixed;inset:0;z-index:99999;background:rgba(22,22,26,.6);display:flex;align-items:center;justify-content:center}.vd-card{background:#F6F5F1;border-radius:26px;padding:24px;width:min(340px,calc(100vw - 30px));display:flex;flex-direction:column;gap:12px;text-align:center;font:500 15px/1.45 Inter,sans-serif;color:#16161A}' +
    '.vd-card b{font:800 24px/1.1 "Bricolage Grotesque",sans-serif}.vd-card button,.vd-card a{height:50px;border-radius:16px;border:none;font:700 15px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none}' +
    'body.handheld .vd{bottom:calc(env(safe-area-inset-bottom) + 92px)}';
  document.head.appendChild(css);

  var box = document.createElement('div'); box.className = 'vd'; box.setAttribute('role', 'status');
  box.innerHTML = '<div class="vd-top"><span>▶ Démo guidée · maquette · ' + (idx + 1) + '/' + STEPS.length + '</span><button class="vd-x" type="button">Quitter</button></div><div class="vd-say"></div><div class="vd-bar"><i style="width:' + Math.round(idx / STEPS.length * 100) + '%"></i></div>';
  document.body.appendChild(box);
  var sayEl = box.querySelector('.vd-say');
  box.querySelector('.vd-x').onclick = function () { stopped = true; store.set(null); box.remove(); };

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function root() { return document.querySelector('.phone') || document.body; }
  function byText(t, exact) {
    var els = Array.prototype.slice.call(root().querySelectorAll('button, a'));
    var hit = els.filter(function (e) { var s = (e.textContent || '').trim(); return exact ? s === t : s.indexOf(t) >= 0; });
    return hit.filter(function (e) { return e.offsetParent !== null; })[0] || hit[0];
  }
  async function press(el) {
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: 'smooth' }); await sleep(450);
    el.classList.add('vd-ring'); await sleep(420); el.classList.remove('vd-ring');
    el.click(); await sleep(500);
  }
  function scroller() {
    var all = Array.prototype.slice.call(root().querySelectorAll('*'));
    var c = all.filter(function (e) { var cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 40 && e.offsetParent !== null; });
    c.sort(function (a, b) { return b.clientHeight - a.clientHeight; });
    return c[0];
  }
  async function run() {
    await sleep(1100);
    var step = STEPS[idx];
    if (!step) return end();
    if (step.page !== page) { location.href = step.page + '.html'; return; }
    for (var i = 0; i < step.run.length; i++) {
      if (stopped) return;
      var a = step.run[i];
      if (a[0] === 'say') { sayEl.textContent = a[1]; }
      else if (a[0] === 'wait') { await sleep(a[1]); }
      else if (a[0] === 'click') { await press(root().querySelector(a[1])); }
      else if (a[0] === 'clickText') { await press(byText(a[1], false)); }
      else if (a[0] === 'clickExact') { await press(byText(a[1], true)); }
      else if (a[0] === 'scroll') { var s = scroller(); if (s) s.scrollBy({ top: a[1], behavior: 'smooth' }); await sleep(600); }
      else if (a[0] === 'swipes') {
        var seq = ['J\'aime', 'C\'est une passion', 'Pas intéressé', 'J\'aime'];
        for (var k = 0; k < a[1] && !stopped; k++) { var b = root().querySelector('[aria-label="' + seq[k % 4] + '"]'); if (!b) break; b.click(); await sleep(520); }
      }
    }
    if (stopped) return;
    idx += 1;
    if (idx >= STEPS.length) return end();
    store.set(String(idx));
    location.href = STEPS[idx].page + '.html';
  }
  function end() {
    store.set(null); box.remove();
    var o = document.createElement('div'); o.className = 'vd-end';
    o.innerHTML = '<div class="vd-card"><b>Voilà Vamo !</b><span>Sortir plus, sortir mieux, et jamais seul si on n’en a pas envie.</span><a href="Bienvenue.html?demo=1" style="background:#FF5B2E;color:#16161A">Revoir la démo</a><button type="button" style="background:#16161A;color:#fff">Explorer librement</button><span style="font-size:12px;color:#5E5E66">Démo réservée à la maquette : elle n’existe pas dans l’application.</span></div>';
    document.body.appendChild(o);
    o.querySelector('button').onclick = function () { o.remove(); };
  }
  run();
})();
