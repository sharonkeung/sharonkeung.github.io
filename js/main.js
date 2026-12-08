// Mobile menu toggle
(function () {
  var btn = document.querySelector('.menu-btn');
  var links = document.querySelector('.nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();

// Rolling tagline: constant speed (about 50px per second) and tap to pause/resume
(function () {
  var strip = document.querySelector('.praise');
  if (!strip) return;
  var track = strip.querySelector('.praise-track');
  var list = strip.querySelector('.praise-list');
  var SPEED = 50; // pixels per second

  function setDuration() {
    var width = list.getBoundingClientRect().width;
    if (width > 0) track.style.setProperty('--praise-duration', (width / SPEED) + 's');
  }
  setDuration();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setDuration);
  window.addEventListener('resize', setDuration);

  strip.addEventListener('click', function () {
    strip.classList.toggle('is-paused');
  });
  strip.addEventListener('blur', function () {
    strip.classList.remove('is-paused');
  });
})();
