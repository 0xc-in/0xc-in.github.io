/* Home page: render from TOOLS, live search, recent tools, theme toggle. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  $('year').textContent = new Date().getFullYear();

  var RKEY = 'recentTools';
  var getRecent = function () { try { return JSON.parse(localStorage.getItem(RKEY)) || []; } catch (e) { return []; } };
  var setRecent = function (v) { try { localStorage.setItem(RKEY, JSON.stringify(v)); } catch (e) {} };

  var card = function (t) {
    return '<a class="card" href="' + esc(t[3]) + '" data-k="' + esc(t[3]) + '" data-s="' + esc((t[1] + ' ' + t[2]).toLowerCase()) + '">' +
      '<span class="ico">' + t[0] + '</span><span class="txt"><div class="t">' + esc(t[1]) + '</div><div class="d">' + esc(t[2]) + '</div></span></a>';
  };
  var byUrl = {};
  $('tools').innerHTML = TOOLS.map(function (grp) {
    grp.items.forEach(function (t) { byUrl[t[3]] = t; });
    return '<section class="grp"><h2>' + esc(grp.g) + '</h2><div class="grid">' + grp.items.map(card).join('') + '</div></section>';
  }).join('');

  var renderRecent = function () {
    var list = getRecent().map(function (k) { return byUrl[k]; }).filter(Boolean);
    $('recentWrap').hidden = !list.length;
    $('recent').innerHTML = list.map(card).join('');
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('#tools .card');
    if (!a) return;
    var k = a.getAttribute('data-k');
    setRecent([k].concat(getRecent().filter(function (x) { return x !== k; })).slice(0, 6));
  });
  $('clearRecent').addEventListener('click', function () { setRecent([]); renderRecent(); });
  renderRecent();

  // search
  var q = $('q');
  var filter = function () {
    var v = q.value.trim().toLowerCase(), n = 0;
    document.querySelectorAll('[data-s]').forEach(function (el) {
      var hit = !v || el.getAttribute('data-s').indexOf(v) !== -1;
      el.hidden = !hit;
      if (hit && !el.closest('#recent')) n++;
    });
    document.querySelectorAll('.grp').forEach(function (g) { g.hidden = !g.querySelector('.card:not([hidden])'); });
    $('recentWrap').hidden = !!v || !getRecent().length;
    $('empty').hidden = !v || n > 0;
  };
  q.addEventListener('input', filter);
  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement || {}).tagName;
    if (e.key === '/' && tag !== 'INPUT') { e.preventDefault(); q.focus(); q.select(); }
    else if (e.key === 'Escape' && document.activeElement === q) { q.value = ''; filter(); q.blur(); }
  });
  q.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var first = document.querySelector('[data-s]:not([hidden])');
    if (first) first.click();
  });

  // theme
  $('theme').addEventListener('click', function () {
    var r = document.documentElement, dark = getComputedStyle(r).getPropertyValue('--bg').trim() === '#0f131a';
    r.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', r.dataset.theme); } catch (e) {}
  });
})();
