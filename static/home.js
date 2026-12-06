/* Home page behaviour: mobile menu, scroll-spy, live search. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var leftBar = $('leftBar'), menuBtn = $('menu').getElementsByTagName('a')[0];
  var navLinks = [].slice.call($('navItem').getElementsByTagName('a'));
  var isMobile = function () { return document.documentElement.clientWidth <= 481; };
  $('year').textContent = new Date().getFullYear();

  // mobile menu
  var setMenu = function (open) { leftBar.style.left = open ? '0px' : '-249px'; };
  menuBtn.addEventListener('click', function (e) {
    e.preventDefault(); e.stopPropagation();
    setMenu(leftBar.offsetLeft !== 0);
  });
  document.addEventListener('click', function () {
    if (isMobile() && leftBar.offsetLeft === 0) setMenu(false);
  });

  // nav highlight: on click and on scroll
  var setActive = function (name) {
    navLinks.forEach(function (a) {
      a.className = a.getAttribute('href') === '#' + name ? 'active' : '';
    });
  };
  navLinks.forEach(function (a) {
    a.addEventListener('click', function () { setActive(a.getAttribute('href').slice(1)); });
  });
  var anchors = [].slice.call(document.querySelectorAll('a[name]'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.getAttribute('name')); });
    }, { rootMargin: '0px 0px -75% 0px' });
    anchors.forEach(function (a) { io.observe(a); });
  }

  // live search
  var input = $('search'), count = $('searchCount'), none = $('noResult');
  var boxes = [].slice.call(document.querySelectorAll('.box'));
  var items = [].slice.call(document.querySelectorAll('.box .item')).map(function (el) {
    return { link: el.parentNode, text: el.textContent.toLowerCase() };
  });
  var filter = function () {
    var q = input.value.trim().toLowerCase(), shown = 0;
    items.forEach(function (it) {
      var hit = !q || it.text.indexOf(q) !== -1;
      it.link.hidden = !hit;
      if (hit) shown++;
    });
    boxes.forEach(function (b) {
      b.hidden = !!q && !b.querySelector('a[href]:not([hidden]) .item');
    });
    count.textContent = q ? '匹配 ' + shown + ' 项' : '';
    none.hidden = !q || shown > 0;
  };
  input.addEventListener('input', filter);
  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement || {}).tagName;
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); input.focus(); }
    else if (e.key === 'Escape' && document.activeElement === input) { input.value = ''; filter(); input.blur(); }
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      var first = items.filter(function (it) { return !it.link.hidden; })[0];
      if (first && first.link.href) window.open(first.link.href, '_blank', 'noopener');
    }
  });
})();
