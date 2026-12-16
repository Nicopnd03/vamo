(function () {
  var body = document.body;
  var phone = document.querySelector('.phone');
  var w = parseFloat(getComputedStyle(phone).getPropertyValue('--w'));
  var h = parseFloat(getComputedStyle(phone).getPropertyValue('--h'));

  var current = body.getAttribute('data-screen');
  document.querySelectorAll('.menu a[data-f]').forEach(function (a) {
    if (a.getAttribute('data-f') === current) a.classList.add('on');
  });

  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  body.classList.toggle('standalone', standalone);
  if (['Story', 'Etats'].indexOf(current) >= 0) body.classList.add('dark-top');

  function fit() {
    var vv = window.visualViewport;
    var vw = window.innerWidth, vh = vv ? Math.round(vv.height) : window.innerHeight;
    var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    var handheld = vw <= 560 || (coarse && Math.min(vw, vh) <= 500);
    body.classList.toggle('handheld', handheld);
    var s;
    if (handheld) {
      s = vw / w;
      phone.style.setProperty('--fit-h', Math.round(vh / s) + 'px');
      phone.style.setProperty('--h', Math.round(vh / s) + 'px');
    } else {
      phone.style.removeProperty('--fit-h');
      phone.style.setProperty('--h', h + 'px');
      s = Math.min(1, (vh - 48) / h, (vw - (vw >= 1100 ? 640 : 280)) / w);
    }
    phone.style.setProperty('--s', s.toFixed(4));
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', function () { setTimeout(fit, 250); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
  fit();

  document.querySelector('.mini').addEventListener('click', function () { body.classList.add('menu-open'); });
  document.querySelectorAll('.menu a[data-f]').forEach(function (a) { a.addEventListener('click', function () { body.classList.remove('menu-open'); }); });

  // First visit on a phone: show once where the screen switcher is.
  if (body.classList.contains('handheld')) {
    var seen = false;
    try { seen = sessionStorage.getItem('flano-hint') === '1'; sessionStorage.setItem('flano-hint', '1'); } catch (e) {}
    if (!seen) {
      var h = document.createElement('div'); h.className = 'hint-menu'; h.textContent = 'Touchez la barre en haut pour changer d\u2019écran';
      body.appendChild(h);
      setTimeout(function () { h.classList.add('on'); }, 600);
      setTimeout(function () { h.classList.remove('on'); }, 4200);
    }
  }

  // Installable as an app (offline cache).
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('../sw.js', { scope: '../' }).catch(function () {});
  }
  document.querySelector('.menu').addEventListener('click', function (e) {
    if (e.target === e.currentTarget) body.classList.remove('menu-open');
  });
})();
