(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (!toggle || !nav) return;

  function close() {
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'فتح القائمة');
  }

  toggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  });

  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  /* smooth-scroll aware nav: mark the section you are reading */
  var links = [].slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var pairs = links.map(function (a) {
    var el = document.querySelector(a.getAttribute('href'));
    return el ? [el, a] : null;
  }).filter(Boolean);

  if ('IntersectionObserver' in window && pairs.length) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('is-active'); });
        var hit = pairs.filter(function (p) { return p[0] === en.target; })[0];
        if (hit) hit[1].classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    pairs.forEach(function (p) { navObs.observe(p[0]); });
  }

  /* sections and cards rise in once, as they come into view */
  var revealTargets = [].slice.call(document.querySelectorAll(
    '.hero-inner > *, .section-head, .about-grid > *, .course, .book-card, .article, .lib-item, .contact-grid > *'
  ));
  revealTargets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 55 + 'ms';
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in'); });
  }
})();
