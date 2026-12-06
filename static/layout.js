/* Shared header/footer for every tool page. Edit here to change all pages.
   Opt out per page with <body data-no-layout>; pages that already have a
   <footer> keep their own footer. */
(function () {
  var year = new Date().getFullYear();
  var css =
    '.site-hdr{display:flex;align-items:center;gap:12px;padding:8px 16px;background:#24292f;color:#fff;font:14px/1.4 -apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}' +
    '.site-hdr a{color:#fff;text-decoration:none;font-weight:600}.site-hdr a:hover{text-decoration:underline}' +
    '.site-hdr .site-ttl{opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.site-ftr{clear:both;margin:24px 0 0;padding:14px 16px;text-align:center;color:#888;font:12px/1.6 -apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;border-top:1px solid #e5e5e5}' +
    '.site-ftr a{color:#666}@media print{.site-hdr,.site-ftr{display:none}}';

  function init() {
    var body = document.body;
    if (!body || body.hasAttribute('data-no-layout')) return;
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var hdr = document.createElement('div');
    hdr.className = 'site-hdr';
    var a = document.createElement('a');
    a.href = '/';
    a.textContent = '0xc.in';
    var t = document.createElement('span');
    t.className = 'site-ttl';
    t.textContent = document.title;
    hdr.appendChild(a);
    hdr.appendChild(t);
    body.insertBefore(hdr, body.firstChild);

    if (!document.querySelector('footer')) {
      var ftr = document.createElement('div');
      ftr.className = 'site-ftr';
      ftr.innerHTML = '© 2021–' + year + ' <a href="/">0xc.in</a>';
      body.appendChild(ftr);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
