/* موقع الشيخ محمد علي أبو حذيفة — سلوك الصفحة */
(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  function closeNav() {
    document.body.classList.remove('nav-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'فتح القائمة');
    }
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* تعليم القسم الذي تقرأه في القائمة */
  var links = [].slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var pairs = links.map(function (a) {
    var el = document.querySelector(a.getAttribute('href'));
    return el ? [el, a] : null;
  }).filter(Boolean);

  if ('IntersectionObserver' in window && pairs.length) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.remove('is-active');
          l.removeAttribute('aria-current');
        });
        var hit = pairs.filter(function (p) { return p[0] === en.target; })[0];
        if (hit) {
          hit[1].classList.add('is-active');
          hit[1].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    pairs.forEach(function (p) { navObs.observe(p[0]); });
  }

  /* ظهور تدريجي خفيف للأقسام (المحتوى يظل ظاهرًا بدون جافاسكربت) */
  var targets = [].slice.call(document.querySelectorAll(
    '.hero-copy > *, .hero-portrait, .section-head, .about-text > *, .id-card, .card, .course, .article, .book-card, .lib-empty, .contact-copy > *, .contact-list'
  ));
  if (!targets.length) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 3) * 60 + 'ms';
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -4% 0px', threshold: 0.05 });

  targets.forEach(function (el) { io.observe(el); });

  /* شبكة أمان: أي عنصر لم يظهر بعد ثانيتين يُعرض */
  window.setTimeout(function () {
    targets.forEach(function (el) { el.classList.add('in'); });
  }, 2500);
})();
