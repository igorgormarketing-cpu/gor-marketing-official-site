(function () {
  if (document.getElementById('sideHud')) return;

  var scriptEl = document.currentScript || document.querySelector('script[src*="gor-pro-hud.js"]');
  var base = '';
  if (scriptEl && scriptEl.getAttribute('data-base') !== null) {
    base = scriptEl.getAttribute('data-base');
  } else {
    var p = window.location.pathname;
    if (p.indexOf('/articles/') !== -1) {
      base = p.match(/\/articles\/[^/]+\//) ? '../../' : '../';
    }
  }

  var path = window.location.pathname.toLowerCase();
  function isActive(target) {
    return path.endsWith('/' + target.toLowerCase()) || path === target.toLowerCase();
  }

  function cubeHtml(cls) {
    var img = '<img src="' + base + 'assets/pro/gor_logo_transparent.png" alt="">';
    return '<span class="gor-cube-3d ' + (cls || '') + '" aria-hidden="true">'
      + '<span class="gor-cube-face gor-cf-front">' + img + '</span>'
      + '<span class="gor-cube-face gor-cf-back">' + img + '</span>'
      + '<span class="gor-cube-face gor-cf-right">' + img + '</span>'
      + '<span class="gor-cube-face gor-cf-left">' + img + '</span>'
      + '<span class="gor-cube-face gor-cf-top">' + img + '</span>'
      + '<span class="gor-cube-face gor-cf-bottom">' + img + '</span>'
      + '</span>';
  }

  var html = ''
    + '<a href="' + base + 'index.html" class="side-brand" dir="ltr">'
    + '  ' + cubeHtml('gor-cube-sm')
    + '  <span>GOR <span class="logo-gold">MARKETING</span></span>'
    + '</a>'
    + '<div class="side-quick-actions">'
    + '  <a href="tel:0525155598" class="quick-pill" dir="ltr"><span>052-515-5598</span><span>📞</span></a>'
    + '  <a href="' + base + 'calculator-showcase.html" class="quick-pill pink">🧮 מחשבון ROI</a>'
    + '  <a href="https://wa.me/972525155598?text=%D7%94%D7%99%D7%99%20%D7%90%D7%99%D7%92%D7%95%D7%A8%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%95%D7%97%D7%97" target="_blank" rel="noopener noreferrer" class="quick-wa">💬 וואטסאפ ישיר לאיגור</a>'
    + '</div>'
    + '<div class="side-group">'
    + '  <div class="side-label">ניווט ראשי</div>'
    + '  <a class="side-link' + (isActive('index.html') ? ' active' : '') + '" href="' + base + 'index.html"><span>דף הבית — ספירלה 360°</span><span>🏠</span></a>'
    + '  <a class="side-link' + (isActive('about.html') ? ' active' : '') + '" href="' + base + 'about.html"><span>אודות איגור ו-GOR</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('case-studies.html') ? ' active' : '') + '" href="' + base + 'case-studies.html"><span>מקרי בוחן ותוצאות</span><span>↗</span></a>'
    + '</div>'
    + '<div class="side-group">'
    + '  <div class="side-label">שירותי 360°</div>'
    + '  <a class="side-link' + (isActive('websites.html') ? ' active' : '') + '" href="' + base + 'websites.html"><span>בניית אתרים ודפי נחיתה</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('seo-guide.html') ? ' active' : '') + '" href="' + base + 'seo-guide.html"><span>מדריך SEO המלא 2026</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('sem-guide.html') ? ' active' : '') + '" href="' + base + 'sem-guide.html"><span>פרסום ממומן Google Ads</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('meta-ads-guide.html') ? ' active' : '') + '" href="' + base + 'meta-ads-guide.html"><span>פרסום במטא וטיקטוק</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('ai.html') ? ' active' : '') + '" href="' + base + 'ai.html"><span>סוכני AI ואוטומציות</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('graphics.html') ? ' active' : '') + '" href="' + base + 'video-sound-graphics.html"><span>🎬 וידאו, סאונד וגרפיקה 3D</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('youtube.html') ? ' active' : '') + '" href="' + base + 'youtube.html"><span>▶ ערוץ YouTube וסרטונים</span><span>↗</span></a>'
    + '</div>'
    + '<div class="side-group">'
    + '  <div class="side-label">מוצרי הפיתוח שלנו</div>'
    + '  <a class="side-link' + (isActive('apps.html') ? ' active' : '') + '" href="' + base + 'apps.html"><span>📱 אפליקציות (TWIN • באטלר AI)</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('games.html') ? ' active' : '') + '" href="' + base + 'games.html"><span>🎮 משחקים 3D (BrickBrain)</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('software.html') ? ' active' : '') + '" href="' + base + 'software.html"><span>💻 תוכנות (ג׳יבריש • Radar)</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('project-gor-crm.html') ? ' active' : '') + '" href="' + base + 'project-gor-crm.html"><span>👑 מערכת GOR CRM &amp; AI</span><span>↗</span></a>'
    + '  <a class="side-link' + (isActive('case-studies.html') ? ' active' : '') + '" href="' + base + 'case-studies.html"><span>🚀 כל פרויקטי הפיתוח</span><span>↗</span></a>'
    + '  <a class="side-link" href="' + base + 'articles/index.html"><span>כל 23 המדריכים והמאמרים</span><span>★</span></a>'
    + '  <a class="side-link" href="' + base + 'sitemap.html"><span>מפת אתר • נגישות AA</span><span>↗</span></a>'
    + '</div>';

  var aside = document.createElement('aside');
  aside.className = 'hud-side-nav';
  aside.id = 'sideHud';
  aside.setAttribute('aria-label', 'ניווט ראשי קבוע');
  aside.innerHTML = html;

  var fab = document.createElement('button');
  fab.className = 'mobile-menu-fab';
  fab.type = 'button';
  fab.innerHTML = '☰ תפריט ניווט';
  fab.onclick = function () {
    aside.classList.toggle('mobile-open');
  };

  document.body.appendChild(aside);
  document.body.appendChild(fab);

  if (!document.querySelector('.top-left-logo')) {
    var logoPill = document.createElement('a');
    logoPill.className = 'top-left-logo';
    logoPill.href = base + 'index.html';
    logoPill.setAttribute('aria-label', 'דף הבית GOR MARKETING');
    logoPill.innerHTML = cubeHtml('');
    document.body.appendChild(logoPill);
  }

  // Inject Compact Glass Strip Footer (Option 1) on all inner pages
  if (!document.body.classList.contains('gor-spiral-home') && !document.querySelector('.gor-compact-footer')) {
    var f = document.createElement('footer');
    f.className = 'gor-compact-footer';
    f.innerHTML = ''
      + '<div style="font-weight:800;color:#fff;" dir="ltr">GOR <span style="color:#fbbf24;">MARKETING</span> © 2026</div>'
      + '<div class="gf-links">'
      + '  <a href="' + base + 'websites.html">אתרים</a>'
      + '  <a href="' + base + 'seo-guide.html">SEO</a>'
      + '  <a href="' + base + 'apps.html">אפליקציות</a>'
      + '  <a href="' + base + 'games.html">משחקים</a>'
      + '  <a href="' + base + 'software.html">תוכנות</a>'
      + '  <a href="' + base + 'project-gor-crm.html">CRM</a>'
      + '  <a href="' + base + 'articles/index.html">מאמרים</a>'
      + '  <a href="' + base + 'sitemap.html">מפת אתר</a>'
      + '  <a href="' + base + 'accessibility.html" style="color:#34d399;">נגישות AA</a>'
      + '  <a href="' + base + 'privacy.html">פרטיות</a>'
      + '</div>'
      + '<a href="tel:0525155598" style="font-size:0.86rem;color:#7dd3fc;font-weight:800;">052-515-5598</a>';
    document.body.appendChild(f);
  }

  // Lazy-load upgraded GOR-Bot on inner pages without hurting initial FPS/PageSpeed
  var botLoaded = false;
  function loadGorBot() {
    if (window.GOR_DISABLE_AUTO_BOT || window.__GOR_BOT_INITIALIZED__ || botLoaded || document.getElementById('gor-bot-trigger') || document.getElementById('gor-ai-fab')) return;
    botLoaded = true;
    var s = document.createElement('script');
    s.src = base + 'assets/gor-bot.js?v=20261229_unified';
    s.defer = true;
    document.body.appendChild(s);
  }
  ['touchstart', 'scroll', 'mousemove', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, loadGorBot, { passive: true, once: true });
  });
  if ('requestIdleCallback' in window) { requestIdleCallback(loadGorBot, { timeout: 3000 }); }
  else { setTimeout(loadGorBot, 1200); }
})();
