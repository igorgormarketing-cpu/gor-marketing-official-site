/**
 * GOR-Bot — Smart Agency Assistant for GOR MARKETING
 * Cosmic 360° theme, WCAG 2.2 AA accessible, zero-CLS / zero-TBT deferred load
 */
(function () {
  if (document.getElementById('gor-bot-trigger')) return;

  var scriptEl = document.currentScript || document.querySelector('script[src*="gor-bot.js"]');
  var base = '';
  if (scriptEl) {
    var src = scriptEl.getAttribute('src') || '';
    if (src.indexOf('../../') === 0) base = '../../';
    else if (src.indexOf('../') === 0) base = '../';
  } else if (window.location.pathname.indexOf('/articles/') !== -1) {
    base = window.location.pathname.replace(/^.*\/articles\//, '').indexOf('/') !== -1 ? '../../' : '../';
  }

  var style = document.createElement('style');
  style.id = 'gor-bot-styles';
  style.textContent = ''
    + '#gor-bot-trigger{position:fixed;bottom:18px;left:80px;z-index:9400;display:inline-flex;align-items:center;gap:9px;height:46px;padding:0 15px 0 11px;border-radius:999px;border:1.5px solid rgba(56,189,248,0.72);background:linear-gradient(145deg,rgba(12,18,46,0.96),rgba(34,16,68,0.96));color:#f8fafc;font-family:"Heebo",system-ui,sans-serif;font-size:0.84rem;font-weight:800;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,0.55),0 0 18px rgba(56,189,248,0.28);transition:transform 0.16s ease,border-color 0.16s ease;}'
    + '#gor-bot-trigger:hover{transform:translateY(-2px);border-color:#f472b6;}'
    + '.gbot-orb{width:30px;height:30px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0284c7,#7e22ce,#db2777);box-shadow:0 0 12px rgba(56,189,248,0.5);position:relative;}'
    + '.gbot-orb-live{position:absolute;bottom:-1px;right:-1px;width:9px;height:9px;border-radius:50%;background:#34d399;border:2px solid #0c122e;}'
    + '#gor-bot-modal{position:fixed;bottom:74px;left:18px;z-index:9700;width:min(92vw,360px);max-height:74vh;display:none;flex-direction:column;background:rgba(9,14,34,0.98);border:1.5px solid rgba(56,189,248,0.55);border-radius:22px;box-shadow:0 24px 60px rgba(0,0,0,0.82);color:#f8fafc;direction:rtl;overflow:hidden;font-family:"Heebo",system-ui,sans-serif;}'
    + '#gor-bot-modal.active{display:flex;}'
    + '.gbot-head{display:flex;align-items:center;justify-content:space-between;padding:13px 16px;background:linear-gradient(135deg,rgba(3,105,161,0.45),rgba(126,34,206,0.45));border-bottom:1px solid rgba(255,255,255,0.12);}'
    + '.gbot-title{display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.95rem;}'
    + '.gbot-dot{width:9px;height:9px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399;}'
    + '.gbot-close{background:rgba(255,255,255,0.12);border:none;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:0.95rem;display:inline-flex;align-items:center;justify-content:center;}'
    + '.gbot-body{padding:14px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;max-height:320px;}'
    + '.gbot-msg{padding:10px 13px;border-radius:14px;font-size:0.86rem;line-height:1.55;max-width:90%;}'
    + '.gbot-msg.bot{background:rgba(56,189,248,0.13);border:1px solid rgba(56,189,248,0.3);align-self:flex-start;color:#f1f5f9;}'
    + '.gbot-msg.user{background:linear-gradient(135deg,#0369a1,#7e22ce);align-self:flex-end;color:#fff;}'
    + '.gbot-msg a{color:#7dd3fc;font-weight:700;text-decoration:underline;}'
    + '.gbot-quick{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px;}'
    + '.gbot-chip{background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.18);color:#e2e8f0;border-radius:999px;padding:6px 11px;font:inherit;font-size:0.75rem;font-weight:700;cursor:pointer;}'
    + '.gbot-chip:hover{background:rgba(56,189,248,0.24);border-color:#38bdf8;color:#fff;}'
    + '.gbot-foot{display:flex;gap:8px;padding:11px 14px;border-top:1px solid rgba(255,255,255,0.1);background:rgba(5,8,20,0.92);}'
    + '.gbot-input{flex:1;background:rgba(255,255,255,0.08);border:1px solid rgba(56,189,248,0.35);color:#fff;border-radius:12px;padding:8px 12px;font:inherit;font-size:0.84rem;}'
    + '.gbot-send{background:linear-gradient(135deg,#0369a1,#be185d);color:#fff;border:none;border-radius:12px;padding:0 14px;font:inherit;font-size:0.82rem;font-weight:800;cursor:pointer;}'
    + '@media(max-width:960px){#gor-bot-trigger{bottom:66px;left:14px;height:42px;padding:0 11px 0 8px;font-size:0.78rem;gap:7px;}.gbot-orb{width:26px;height:26px;}#gor-bot-modal{bottom:116px;left:10px;right:10px;width:auto;}}';
  document.head.appendChild(style);

  var trigger = document.createElement('button');
  trigger.id = 'gor-bot-trigger';
  trigger.type = 'button';
  trigger.setAttribute('aria-label', 'פתיחת הצ\'אט החכם GOR-Bot');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = ''
    + '<span class="gbot-orb" aria-hidden="true">'
    + '  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">'
    + '    <path d="M12 2v3" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>'
    + '    <circle cx="12" cy="2" r="1.4" fill="#fbbf24"/>'
    + '    <rect x="4" y="6.5" width="16" height="12" rx="4.5" fill="rgba(15,23,42,0.85)" stroke="#7dd3fc" stroke-width="1.8"/>'
    + '    <circle cx="9.2" cy="12" r="1.5" fill="#38bdf8"/>'
    + '    <circle cx="14.8" cy="12" r="1.5" fill="#f472b6"/>'
    + '    <path d="M9.5 15.5c.7.6 1.5.9 2.5.9s1.8-.3 2.5-.9" stroke="#e2e8f0" stroke-width="1.5" stroke-linecap="round"/>'
    + '  </svg>'
    + '  <span class="gbot-orb-live"></span>'
    + '</span>'
    + '<span>GOR AI</span>';

  var modal = document.createElement('div');
  modal.id = 'gor-bot-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'שיחה עם העוזר החכם GOR-Bot');
  modal.innerHTML = ''
    + '<div class="gbot-head">'
    + '  <div class="gbot-title"><span class="gbot-dot" aria-hidden="true"></span><span>GOR-Bot — העוזר של איגור</span></div>'
    + '  <button type="button" class="gbot-close" id="gor-bot-close" aria-label="סגור צ\'אט">✕</button>'
    + '</div>'
    + '<div class="gbot-body" id="gor-bot-body">'
    + '  <div class="gbot-msg bot">היי! אני <strong>GOR-Bot</strong>, העוזר של איגור ו-GOR MARKETING. במה אפשר לעזור לך היום?</div>'
    + '</div>'
    + '<div class="gbot-quick">'
    + '  <button type="button" class="gbot-chip" data-q="בניית אתר">🌐 בניית אתר</button>'
    + '  <button type="button" class="gbot-chip" data-q="קידום SEO וגוגל">📈 קידום SEO</button>'
    + '  <button type="button" class="gbot-chip" data-q="סוכני AI">🤖 סוכני AI</button>'
    + '  <button type="button" class="gbot-chip" data-q="דיבור עם איגור">💬 וואטסאפ לאיגור</button>'
    + '</div>'
    + '<form class="gbot-foot" id="gor-bot-form">'
    + '  <input type="text" class="gbot-input" id="gor-bot-input" placeholder="כתוב שאלה כאן..." aria-label="הודעה לצ\'אט בוט">'
    + '  <button type="submit" class="gbot-send" id="gor-bot-send-btn">שלח</button>'
    + '</form>';

  document.body.appendChild(trigger);
  document.body.appendChild(modal);

  var bodyEl = document.getElementById('gor-bot-body');
  var inputEl = document.getElementById('gor-bot-input');
  var closeBtn = document.getElementById('gor-bot-close');

  function toggleBot(open) {
    var shouldOpen = typeof open === 'boolean' ? open : !modal.classList.contains('active');
    modal.classList.toggle('active', shouldOpen);
    trigger.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    if (shouldOpen && inputEl) setTimeout(function () { inputEl.focus(); }, 120);
  }
  window.toggleGorBot = toggleBot;

  trigger.addEventListener('click', function () { toggleBot(); });
  closeBtn.addEventListener('click', function () { toggleBot(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) toggleBot(false);
  });

  function addMsg(html, cls) {
    var d = document.createElement('div');
    d.className = 'gbot-msg ' + cls;
    d.innerHTML = html;
    bodyEl.appendChild(d);
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }

  function replyFor(q) {
    var t = q.toLowerCase();
    var waBase = 'https://wa.me/972525155598?text=' + encodeURIComponent('היי איגור, הגעתי מ-GOR-Bot באתר לגבי: ' + q);
    if (t.indexOf('אתר') !== -1 || t.indexOf('נחיתה') !== -1) {
      return 'אנחנו בונים אתרי תדמית, חנויות ודפי נחיתה מהירים במיוחד. אפשר לראות פרטים ב-<a href="' + base + 'websites.html">עמוד בניית אתרים</a> או <a href="' + waBase + '" target="_blank" rel="noopener noreferrer">לפתוח שיחה עם איגור בוואטסאפ</a>.';
    }
    if (t.indexOf('seo') !== -1 || t.indexOf('גוגל') !== -1 || t.indexOf('קידום') !== -1 || t.indexOf('פרסום') !== -1) {
      return 'קידום אורגני (SEO & GEO למנועי AI) וניהול קמפיינים ממומנים (Google Ads / Meta) מבוססי ROI. כנס ל-<a href="' + base + 'seo-guide.html">מדריך SEO</a> או <a href="' + base + 'calculator-showcase.html">למחשבון ה-ROI</a>, או <a href="' + waBase + '" target="_blank" rel="noopener noreferrer">שלח הודעה ישירה לאיגור</a>.';
    }
    if (t.indexOf('ai') !== -1 || t.indexOf('בוט') !== -1 || t.indexOf('crm') !== -1 || t.indexOf('saas') !== -1) {
      return 'אנחנו מפתחים סוכני AI בוואטסאפ שעונים תוך שניות ומערכות CRM/SaaS מותאמות. תוכל לבדוק ב-<a href="' + base + 'ai.html">פתרונות AI</a> וב-<a href="' + base + 'apps.html">פורטפוליו SaaS</a>, או <a href="' + waBase + '" target="_blank" rel="noopener noreferrer">לדבר ישירות עם איגור</a>.';
    }
    return 'בשמחה! כדי שתקבל מענה מדויק ומהיר מאיגור (052-515-5598), לחץ כאן לפתיחה מיידית של השיחה: <a href="' + waBase + '" target="_blank" rel="noopener noreferrer">וואטסאפ ישיר עם איגור ←</a>';
  }

  function handleQuery(q) {
    var clean = (q || '').trim();
    if (!clean) return;
    var safe = clean.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    addMsg(safe, 'user');
    setTimeout(function () { addMsg(replyFor(clean), 'bot'); }, 220);
  }

  modal.querySelectorAll('.gbot-chip').forEach(function (c) {
    c.addEventListener('click', function () { handleQuery(c.getAttribute('data-q')); });
  });

  document.getElementById('gor-bot-form').addEventListener('submit', function (e) {
    e.preventDefault();
    handleQuery(inputEl.value);
    inputEl.value = '';
  });
})();
