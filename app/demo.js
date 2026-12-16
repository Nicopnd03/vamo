/* Démo guidée — uniquement pour la maquette Flano.
   Parcours d'un nouvel utilisateur, étape par étape : c'est la personne qui passe à la suite. */
(function () {
  var KEY = 'flano-demo';
  var BEATS = [
    { page: 'Bienvenue', t: 'Bienvenue', say: 'Premier lancement de Flano. La promesse en une phrase : des sorties qui te ressemblent, des points à échanger, et jamais seul si tu n’en as pas envie.', run: [['focus', 'h1']] },
    { page: 'Inscription', t: 'Créer son compte', say: 'Un compte en 30 secondes : un pseudo, un e-mail, un mot de passe. Pas de genre demandé, et le prénom reste privé.', run: [['wait', 900], ['clickText', 'LunaDuCanal'], ['wait', 700], ['clickSel', '#email'], ['wait', 600], ['type', 'luna@flano.fr'], ['wait', 500], ['key', 'OK']] },
    { page: 'Permissions', t: 'Vérifier et autoriser', say: 'Flano vérifie l’e-mail avec un code, puis demande la localisation et les notifications en expliquant à quoi elles servent.', run: [['wait', 1200], ['clickText', 'Remplir le code'], ['wait', 1300], ['clickText', 'Continuer'], ['wait', 1600], ['focus', 'button']] },
    { page: 'Main', t: 'Le swipe', say: '18 cartes pour comprendre tes goûts. Trois gestes : pas pour moi, j’aime, c’est une passion. « C’est quoi ? » explique une activité qu’on ne connaît pas.', run: [['wait', 900], ['clickText', 'C\'est parti'], ['wait', 900], ['swipes', 5, 1500]] },
    { page: 'Main', t: 'Le swipe', say: 'On accélère pour la démo… Un vrai utilisateur met environ 30 secondes.', run: [['swipes', 13, 450]] },
    { page: 'Main', t: 'Quelques préférences', say: 'Dernière étape, facultative : quand, avec qui, quel budget, comment tu te déplaces. Plusieurs choix possibles.', run: [['wait', 800], ['clickText', 'Soirs de semaine'], ['wait', 600], ['clickText', 'Entre potes'], ['wait', 600], ['clickText', 'Moins de 15 €'], ['wait', 600], ['clickText', 'En transports']] },
    { page: 'Main', t: 'Ton profil de sortie', say: 'Ton profil en un mot, et ton mix d’envies. Il évolue ensuite avec chaque sortie.', run: [['clickText', 'Voir mon profil'], ['wait', 1600], ['scroll', 260]] },
    { page: 'Accueil', t: 'Sorties', say: 'L’écran principal : les activités et événements choisis pour toi. S’il pleut, les sorties à l’abri remontent toutes seules. Recherche, filtres, « En couple » et « Gratuit » restent discrets en haut.', run: [['wait', 1400], ['scroll', 320]] },
    { page: 'Accueil', t: 'Une sortie', say: 'Chaque sortie s’ouvre en grand : photos, prochaines dates, avis, puis réservation en 2 taps.', run: [['clickSel', '[aria-label^="Voir le détail"]'], ['wait', 1500], ['scroll', 420]] },
    { page: 'Quartier', t: 'Maintenant', say: 'Envie de sortir tout de suite ? Tout ce qui commence dans moins de 2 h, à quelques minutes à pied, souvent moins cher.', run: [['wait', 1400], ['scroll', 300]] },
    { page: 'Binome', t: 'Ensemble', say: 'Pas envie d’y aller seul ? Ensemble aide à trouver des partenaires de sortie. Identités vérifiées, toujours dans un lieu public.', run: [['wait', 1200], ['scroll', 420]] },
    { page: 'Binome', t: 'Rejoindre une sortie', say: 'On demande à venir. L’adresse reste masquée tant que l’organisateur n’a pas validé.', run: [['clickText', 'Demander à venir'], ['wait', 1600], ['scroll', 280]] },
    { page: 'Binome', t: 'C’est validé', say: 'Validé : l’adresse apparaît, la discussion du groupe s’ouvre 48 h avant, et on ajoute la sortie à son agenda en un geste.', run: [['clickText', 'Simuler la validation'], ['wait', 1300], ['clickText', 'Ajouter à l’agenda'], ['wait', 1600], ['clickText', 'Calendrier'], ['wait', 900], ['scroll', 500]] },
    { page: 'Apres', t: 'Le jour J', say: 'Le billet s’affiche. On le montre à l’entrée, même sans réseau.', run: [['wait', 1500], ['focus', '[role="img"]']] },
    { page: 'Apres', t: 'Validé', say: 'Scanné : les points sont crédités tout de suite. Le lendemain, Flano demande ton avis.', run: [['clickText', 'Simuler le scan']] },
    { page: 'Defis', t: 'Bons plans', say: 'Les points s’échangent contre des coupons chez les partenaires. Une fenêtre explique comment en profiter sur place.', run: [['wait', 1200], ['clickText', 'Échanger ·'], ['wait', 1200]] },
    { page: 'Profil', t: 'Ton profil', say: 'Ton ADN de sortie, ta progression, tes coupons et tes souvenirs, au même endroit.', run: [['wait', 1200], ['scroll', 420]] },
    { page: 'Reel', t: 'Tes souvenirs', say: 'Chaque mois, ton rewind en vidéo ou en carrousel. Ou les photos d’une seule sortie. Prêt à partager sur tes réseaux.', run: [['wait', 1400], ['clickText', 'Créer mes souvenirs'], ['wait', 2600]] }
  ];

  var params = new URLSearchParams(location.search);
  var store = { get: function () { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } }, set: function (v) { try { if (v === null) sessionStorage.removeItem(KEY); else sessionStorage.setItem(KEY, v); } catch (e) {} } };
  if (params.get('demo') === '1') { store.set('0'); history.replaceState(null, '', location.pathname); }
  var raw = store.get(); if (raw === null) return;
  var idx = parseInt(raw, 10) || 0;
  var page = document.body.getAttribute('data-screen');
  if (!BEATS[idx]) { store.set(null); return; }
  if (BEATS[idx].page !== page) { location.href = BEATS[idx].page + '.html'; return; }

  var running = false, stopped = false;
  var css = document.createElement('style');
  css.textContent = '.vd{position:fixed;z-index:99999;width:min(360px,calc(100vw - 20px));background:#16161A;color:#fff;border-radius:22px;padding:14px 16px;box-shadow:0 14px 40px rgba(0,0,0,.35);font:500 14px/1.45 Inter,system-ui,sans-serif;display:flex;flex-direction:column;gap:10px;transition:top .35s ease,bottom .35s ease,left .35s ease}' +
    '.vd-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.vd-k{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#FF8A66}' +
    '.vd-t{font:800 18px/1.15 "Bricolage Grotesque",sans-serif}.vd-x{border:none;background:rgba(255,255,255,.14);color:#fff;border-radius:999px;height:30px;padding:0 12px;font:700 12px Figtree,sans-serif;cursor:pointer}' +
    '.vd-bar{height:4px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden}.vd-bar i{display:block;height:4px;background:#FF5B2E}' +
    '.vd-nav{display:flex;justify-content:space-between;align-items:center;gap:10px}.vd-n{border:none;border-radius:14px;height:42px;padding:0 18px;font:800 14px Figtree,sans-serif;cursor:pointer;background:#FF5B2E;color:#16161A}.vd-n[disabled]{opacity:.45;cursor:default}.vd-hint{font-size:12px;color:#C9C9CF}' +
    '.vd-ring{outline:4px solid #FF5B2E!important;outline-offset:2px;border-radius:14px}' +
    '.vd.inline{position:relative;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;width:auto;padding:20px;border-radius:26px;font-size:15px}' +
    '.vd-end{position:fixed;inset:0;z-index:99999;background:rgba(22,22,26,.6);display:flex;align-items:center;justify-content:center}.vd-card{background:#F6F5F1;border-radius:26px;padding:24px;width:min(340px,calc(100vw - 30px));display:flex;flex-direction:column;gap:12px;text-align:center;font:500 15px/1.45 Figtree,sans-serif;color:#16161A}' +
    '.vd-card b{font:800 24px/1.1 "Bricolage Grotesque",sans-serif}.vd-card button,.vd-card a{height:50px;border-radius:16px;border:none;font:700 15px Figtree,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none}';
  document.head.appendChild(css);

  var beat = BEATS[idx];
  var box = document.createElement('div'); box.className = 'vd'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Démo guidée');
  box.innerHTML = '<div class="vd-top"><span class="vd-k">▶ Démo guidée · maquette</span><button class="vd-x" type="button">Quitter</button></div>' +
    '<div class="vd-t"></div><div class="vd-say" aria-live="polite"></div><div class="vd-bar"><i></i></div>' +
    '<div class="vd-nav"><span class="vd-hint"></span><button class="vd-n" type="button">Suivant →</button></div>';
  var ex = document.querySelector('.explain');
  var inline = ex && window.innerWidth >= 1100 && !document.body.classList.contains('handheld');
  if (inline) { box.classList.add('inline'); ex.querySelector('.bubble').style.display = 'none'; var cta = ex.querySelector('.demo-cta'); if (cta) cta.style.display = 'none'; ex.insertBefore(box, ex.firstChild); }
  else { document.body.appendChild(box); }
  var nextBtn = box.querySelector('.vd-n');
  box.querySelector('.vd-x').onclick = function () { stopped = true; store.set(null); box.remove(); };
  var tok = 0;
  nextBtn.onclick = function () { if (running) { tok++; running = false; place(null); var r = document.querySelectorAll('.vd-ring'); for (var q = 0; q < r.length; q++) r[q].classList.remove('vd-ring'); } go(idx + 1); };

  document.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' && document.body.contains(box)) { e.preventDefault(); nextBtn.click(); } });
  function paint() {
    box.querySelector('.vd-t').textContent = beat.t;
    box.querySelector('.vd-say').textContent = beat.say;
    box.querySelector('.vd-bar i').style.width = Math.round((idx + 1) / BEATS.length * 100) + '%';
    box.querySelector('.vd-hint').textContent = 'Étape ' + (idx + 1) + ' sur ' + BEATS.length;
    nextBtn.textContent = idx === BEATS.length - 1 ? 'Terminer' : 'Suivant →';
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function root() { return document.querySelector('.phone') || document.body; }
  function visible(e) { return e && e.offsetParent !== null; }
  function byText(t) {
    var els = Array.prototype.slice.call(root().querySelectorAll('button, a'));
    var hit = els.filter(function (e) { return (e.textContent || '').indexOf(t) >= 0 && visible(e); });
    hit.sort(function (a, b) { return a.textContent.length - b.textContent.length; });
    return hit[0];
  }
  /* Keep the bubble away from what matters: top of the screen when the target is low, bottom otherwise. */
  function place(target) {
    if (inline) return;
    var handheld = document.body.classList.contains('handheld');
    var vw = window.innerWidth, vh = window.innerHeight;
    box.style.left = box.style.right = box.style.top = box.style.bottom = '';
    if (!handheld && vw >= 900) {
      var ph = document.querySelector('.phone'); var pr = ph ? ph.getBoundingClientRect() : { right: vw / 2 };
      box.style.left = Math.min(vw - 380, pr.right + 24) + 'px'; box.style.top = '50%'; box.style.transform = 'translateY(-50%)'; return;
    }
    box.style.transform = 'translateX(-50%)'; box.style.left = '50%';
    var low = false;
    if (target) { var r = target.getBoundingClientRect(); low = (r.top + r.height / 2) > vh * 0.5; }
    if (low) { box.style.top = 'calc(env(safe-area-inset-top) + 12px)'; }
    else { box.style.bottom = handheld ? 'calc(env(safe-area-inset-bottom) + 92px)' : '16px'; }
  }
  async function press(el) {
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: 'smooth' }); await sleep(500);
    place(el);
    el.classList.add('vd-ring'); await sleep(650); el.classList.remove('vd-ring');
    el.click(); if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') { el.focus(); }
    await sleep(500);
  }
  function key(label) {
    var k = root().querySelector('button[aria-label="' + label + '"]');
    if (k) { try { k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); } catch (e) { k.dispatchEvent(new Event('pointerdown', { bubbles: true })); } }
  }
  function scroller() {
    var all = Array.prototype.slice.call(root().querySelectorAll('*'));
    var c = all.filter(function (e) { var cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 40 && visible(e); });
    c.sort(function (a, b) { return b.clientHeight - a.clientHeight; });
    return c[0];
  }
  async function run() {
    var my = ++tok; function live() { return !stopped && my === tok; }
    running = true; paint(); place(null);
    await sleep(900);
    for (var i = 0; i < beat.run.length && live(); i++) {
      var a = beat.run[i];
      if (a[0] === 'wait') { await sleep(a[1]); }
      else if (a[0] === 'focus') { var f = root().querySelector(a[1]); if (f) { place(f); f.classList.add('vd-ring'); await sleep(1400); f.classList.remove('vd-ring'); } }
      else if (a[0] === 'clickSel') { await press(root().querySelector(a[1])); }
      else if (a[0] === 'clickText') { await press(byText(a[1])); }
      else if (a[0] === 'type') { for (var c = 0; c < a[1].length && live(); c++) { key(a[1][c]); await sleep(180); } }
      else if (a[0] === 'key') { key(a[1]); await sleep(300); }
      else if (a[0] === 'scroll') { var s = scroller(); if (s) s.scrollBy({ top: a[1], behavior: 'smooth' }); await sleep(800); place(null); }
      else if (a[0] === 'swipes') {
        var seq = ['J\'aime', 'C\'est une passion', 'Pas intéressé', 'J\'aime'];
        for (var k = 0; k < a[1] && live(); k++) { var b = root().querySelector('[aria-label="' + seq[k % 4] + '"]'); if (!b) break; place(b); b.classList.add('vd-ring'); await sleep(Math.min(400, a[2] / 3)); b.classList.remove('vd-ring'); b.click(); await sleep(a[2]); }
      }
    }
    if (my !== tok) return;
    running = false; nextBtn.focus({ preventScroll: true });
  }
  function go(n) {
    if (n >= BEATS.length) return end();
    idx = n; store.set(String(idx)); beat = BEATS[idx];
    if (beat.page !== page) { location.href = beat.page + '.html'; return; }
    run();
  }
  function end() {
    store.set(null); box.remove();
    var o = document.createElement('div'); o.className = 'vd-end';
    o.innerHTML = '<div class="vd-card"><b>Voilà Flano !</b><span>Sortir plus, sortir mieux, et jamais seul si on n’en a pas envie.</span><a href="Bienvenue.html?demo=1" style="background:#FF5B2E;color:#16161A">Revoir la démo</a><button type="button" style="background:#16161A;color:#fff">Explorer librement</button><span style="font-size:12px;color:#5E5E66">Démo réservée à la maquette : elle n’existe pas dans l’application.</span></div>';
    document.body.appendChild(o);
    o.querySelector('button').onclick = function () { o.remove(); };
  }
  window.addEventListener('resize', function () { place(null); });
  run();
})();
