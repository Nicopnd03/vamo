(function () {
  var body = document.body;
  var phone = document.querySelector('.phone');
  var w = parseFloat(getComputedStyle(phone).getPropertyValue('--w'));
  var h = parseFloat(getComputedStyle(phone).getPropertyValue('--h'));

  var current = body.getAttribute('data-screen');
  document.querySelectorAll('.menu a[data-f]').forEach(function (a) {
    if (a.getAttribute('data-f') === current) a.classList.add('on');
  });

  function fit() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var handheld = vw <= 560;
    body.classList.toggle('handheld', handheld);
    var s;
    if (handheld) {
      s = vw / w;
      phone.style.setProperty('--fit-h', Math.round(vh / s) + 'px');
      phone.style.setProperty('--h', Math.round(vh / s) + 'px');
    } else {
      phone.style.removeProperty('--fit-h');
      phone.style.setProperty('--h', h + 'px');
      s = Math.min(1, (vh - 48) / h, (vw - 260) / w);
    }
    phone.style.setProperty('--s', s.toFixed(4));
  }
  window.addEventListener('resize', fit);
  fit();

  document.querySelector('.mini').addEventListener('click', function () { body.classList.add('menu-open'); });
  document.querySelector('.menu').addEventListener('click', function (e) {
    if (e.target === e.currentTarget) body.classList.remove('menu-open');
  });
})();
