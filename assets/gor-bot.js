/**
 * קובלסקי — המוח האנליטי והקולי של GOR MARKETING (www.gormarketing.com)
 * Hybrid Local Qwen GPU (₪0) + Automatic Cloud Fallback + Pleasant Male Hebrew TTS +
 * Mobile-Unlocked Single <audio> + Primary Hebrew Voice Input (Web Speech + MediaRecorder STT) +
 * Continuous WhatsApp-Style Voice Conversation + CRM Lead Capture
 * Cosmic 360° theme, WCAG 2.2 AA accessible, zero-CLS / zero-TBT deferred load
 */
(function () {
  'use strict';
  if (document.getElementById('gor-ai-fab')) return;

  if (window.__GOR_BOT_INITIALIZED__ || document.getElementById('gor-bot-trigger')) return;
  window.__GOR_BOT_INITIALIZED__ = true;
  var API_BASE = 'https://crm.gormarketing.com';
  var CHAT_ENDPOINT = API_BASE + '/.netlify/functions/kowalski-public';
  var LIVE_ENDPOINT = API_BASE + '/.netlify/functions/kowalski-live-session';
  var TTS_ENDPOINT = API_BASE + '/.netlify/functions/kowalski-public-tts';
  var STT_ENDPOINT = API_BASE + '/.netlify/functions/kowalski-public-stt';
  var LEAD_ENDPOINT = API_BASE + '/.netlify/functions/kowalski-lead';
  var WELCOME_AUDIO_URL = '/assets/kowalski-welcome.mp3?v=5';
  var WELCOME_AUDIO_FALLBACK = API_BASE + '/assets/kowalski-welcome.mp3?v=4';
  var SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  var GREETING_TEXT = 'ברוכים הבאים ל־GOR MARKETING. שמי קובלסקי, מוח אנליטי שפותח על ידי איגור במיוחד בשביל לתת לכם שירות שלא תוכלו לקבל בשום מקום אחר. איך אוכל לעזור לכם? שדרו אליי!';

  var history = [];
  var activeSpeakBtn = null;
  var activeBlobUrl = null;
  var autoSpeak = true;
  var continuousVoice = true;
  var isBusy = false;
  var welcomeSpoken = false;
  var welcomeStarting = false;
  var welcomeDismissed = false;
  var audioUnlocked = false;
  var isRecording = false;
  var activeRecog = null;
  var activeMediaRec = null;
  var activeMediaStream = null;
  var recordedChunks = [];
  var liveTranscript = '';
  var lastInputWasVoice = false;
  var livePc = null;
  var liveDc = null;
  var liveStream = null;
  var liveActive = false;
  var liveMuted = false;
  var liveTimerId = null;
  var liveStartedAt = 0;
  var liveBotDraftEl = null;
  var liveBotDraftText = '';
  var liveAudioCtx = null;
  var liveAnalyser = null;
  var liveMeterRaf = null;
  var liveReconnecting = false;
  var liveUsage = { turns: 0, inputTokens: 0, outputTokens: 0, totalTokens: 0 };

  // Dedicated <audio autoplay playsinline> strictly for Gemini Live WebRTC remote stream (never collides with welcome MP3 src!)
  var liveAudio = document.createElement('audio');
  liveAudio.id = 'gor-live-audio';
  liveAudio.autoplay = true;
  liveAudio.setAttribute('autoplay', '');
  liveAudio.setAttribute('playsinline', '');
  liveAudio.setAttribute('webkit-playsinline', '');
  liveAudio.style.display = 'none';
  document.body.appendChild(liveAudio);

  // Single persistent <audio playsinline> element — guarantees mobile iOS Safari & Android Chrome playback even after async fetch!
  var sharedAudio = document.createElement('audio');
  sharedAudio.id = 'gor-kw-audio';
  sharedAudio.setAttribute('playsinline', '');
  sharedAudio.setAttribute('webkit-playsinline', '');
  sharedAudio.preload = 'auto';
  sharedAudio.src = WELCOME_AUDIO_URL;
  try { sharedAudio.load(); } catch (_) {}
  sharedAudio.style.display = 'none';
  document.body.appendChild(sharedAudio);

  var style = document.createElement('style');
  style.id = 'gor-bot-styles';
  style.textContent = ''
    + '#gor-ai-fab{position:fixed;bottom:78px;left:18px;z-index:9990;width:54px;height:54px;padding:0;border-radius:50%;border:2px solid rgba(125,211,252,0.65);background:linear-gradient(135deg,#0284c7,#7e22ce,#db2777);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,0.58),0 0 22px rgba(56,189,248,0.5);transition:transform 0.16s ease,border-color 0.16s ease;}'
    + '#gor-ai-fab:hover{transform:translateY(-2px) scale(1.06);border-color:#fff;}'
    + '.gbot-orb-live{position:absolute;bottom:0;right:0;width:13px;height:13px;border-radius:50%;background:#34d399;border:2px solid #0c122e;box-shadow:0 0 8px #34d399;}'
    + '#gor-bot-bubble{position:fixed;bottom:142px;left:18px;z-index:9991;max-width:305px;background:rgba(11,18,44,0.97);border:1.5px solid rgba(56,189,248,0.72);border-radius:18px;padding:13px 14px 13px 32px;color:#f8fafc;direction:rtl;font-family:"Heebo",system-ui,sans-serif;font-size:0.84rem;line-height:1.48;box-shadow:0 18px 42px rgba(0,0,0,0.72),0 0 24px rgba(56,189,248,0.28);cursor:pointer;display:none;animation:gbotPop 0.25s ease;}'
    + '#gor-bot-bubble.show{display:block;}'
    + '#gor-bot-bubble-x{position:absolute;top:7px;left:8px;background:transparent;border:none;color:#94a3b8;font-size:15px;cursor:pointer;padding:2px 6px;}'
    + '.gbot-bub-acts{display:flex;gap:7px;margin-top:9px;flex-wrap:wrap;}'
    + '.gbot-bub-btn{background:linear-gradient(135deg,#0284c7,#7e22ce);border:1px solid rgba(125,211,252,0.78);color:#fff;border-radius:999px;padding:6px 12px;font:inherit;font-size:0.77rem;font-weight:800;cursor:pointer;animation:gbotPulse 2s infinite;}'
    + '.gbot-bub-btn.sec{background:rgba(255,255,255,0.11);border-color:rgba(255,255,255,0.28);animation:none;}'
    + '@keyframes gbotPulse{0%,100%{box-shadow:0 0 0 0 rgba(56,189,248,0.6)}50%{box-shadow:0 0 0 8px rgba(56,189,248,0)}}'
    + '@keyframes gbotRecPulse{0%,100%{box-shadow:0 0 0 0 rgba(244,63,94,0.75)}50%{box-shadow:0 0 0 10px rgba(244,63,94,0)}}'
    + '@keyframes gbotPop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}'
    + '#gor-bot-modal{position:fixed;bottom:76px;left:18px;z-index:9998;width:min(94vw,400px);max-height:80vh;display:none;flex-direction:column;background:rgba(9,14,34,0.98);border:1.5px solid rgba(56,189,248,0.62);border-radius:22px;box-shadow:0 24px 64px rgba(0,0,0,0.88);color:#f8fafc;direction:rtl;overflow:hidden;font-family:"Heebo",system-ui,sans-serif;}'
    + '#gor-bot-modal.active{display:flex;}'
    + '.gbot-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;background:linear-gradient(135deg,rgba(3,105,161,0.6),rgba(126,34,206,0.55));border-bottom:1px solid rgba(255,255,255,0.14);}'
    + '.gbot-title{display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.93rem;}'
    + '.gbot-sub{font-size:0.71rem;color:#bae6fd;font-weight:600;}'
    + '.gbot-dot{width:9px;height:9px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399;flex-shrink:0;}'
    + '.gbot-head-acts{display:flex;align-items:center;gap:5px;}'
    + '.gbot-auto-btn{background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);color:#e2e8f0;border-radius:999px;padding:4px 8px;font:inherit;font-size:0.71rem;font-weight:700;cursor:pointer;white-space:nowrap;}'
    + '.gbot-auto-btn.on{background:rgba(56,189,248,0.32);border-color:#7dd3fc;color:#fff;}'
    + '.gbot-close{background:rgba(255,255,255,0.14);border:none;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:0.95rem;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}'
    + '.gbot-body{padding:13px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;max-height:330px;min-height:175px;}'
    + '.gbot-msg{padding:10px 13px;border-radius:15px;font-size:0.86rem;line-height:1.55;max-width:92%;word-break:break-word;}'
    + '.gbot-msg.bot{background:rgba(56,189,248,0.13);border:1px solid rgba(56,189,248,0.34);align-self:flex-start;color:#f1f5f9;}'
    + '.gbot-msg.user{background:linear-gradient(135deg,#0369a1,#7e22ce);align-self:flex-end;color:#fff;}'
    + '.gbot-msg a{color:#7dd3fc;font-weight:700;text-decoration:underline;}'
    + '.gbot-tools{display:flex;align-items:center;gap:6px;margin-top:7px;}'
    + '.gbot-tts-btn{background:rgba(56,189,248,0.2);border:1px solid rgba(125,211,252,0.45);color:#e0f2fe;border-radius:999px;padding:4px 10px;font:inherit;font-size:0.74rem;font-weight:700;cursor:pointer;}'
    + '.gbot-tts-btn:hover{background:rgba(56,189,248,0.36);color:#fff;}'
    + '.gbot-quick{display:flex;flex-wrap:wrap;gap:6px;padding:0 13px 9px;}'
    + '.gbot-chip{background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.18);color:#e2e8f0;border-radius:999px;padding:5px 10px;font:inherit;font-size:0.73rem;font-weight:700;cursor:pointer;}'
    + '.gbot-chip:hover{background:rgba(56,189,248,0.24);border-color:#38bdf8;color:#fff;}'
    + '.gbot-lead-box{margin:0 13px 10px;padding:10px 12px;border-radius:14px;background:rgba(15,28,64,0.95);border:1px solid rgba(56,189,248,0.45);display:none;flex-direction:column;gap:7px;}'
    + '.gbot-lead-box.open{display:flex;}'
    + '.gbot-lead-box input{background:rgba(255,255,255,0.08);border:1px solid rgba(125,211,252,0.35);color:#fff;border-radius:9px;padding:7px 10px;font:inherit;font-size:0.84rem;}'
    + '.gbot-lead-box button{background:linear-gradient(135deg,#0284c7,#2563eb);border:none;color:#fff;border-radius:9px;padding:8px 12px;font:inherit;font-size:0.82rem;font-weight:800;cursor:pointer;}'
    + '.gbot-live-bar{display:none;align-items:center;justify-content:space-between;gap:8px;padding:9px 13px;background:linear-gradient(135deg,rgba(16,185,129,0.22),rgba(2,132,199,0.26));border-top:1px solid rgba(52,211,153,0.55);font-size:0.8rem;color:#ecfdf5;}'
    + '.gbot-live-bar.active{display:flex;}'
    + '.gbot-ldot{width:10px;height:10px;border-radius:50%;background:#34d399;flex-shrink:0;box-shadow:0 0 10px #34d399;animation:gbotPulse 1.4s infinite;}'
    + '.gbot-lbtn{background:rgba(255,255,255,0.14);color:#fff;border:1px solid rgba(255,255,255,0.26);border-radius:999px;padding:4px 9px;font:inherit;font-size:0.73rem;font-weight:800;cursor:pointer;}'
    + '.gbot-lbtn.end{background:#e11d48;border-color:#fda4af;}'
    + '.gbot-voice-bar{display:none;align-items:center;justify-content:space-between;gap:8px;padding:8px 13px;background:rgba(225,29,72,0.18);border-top:1px solid rgba(251,113,133,0.45);font-size:0.8rem;color:#ffe4e6;}'
    + '.gbot-voice-bar.active{display:flex;}'
    + '.gbot-vdot{width:10px;height:10px;border-radius:50%;background:#f43f5e;flex-shrink:0;animation:gbotRecPulse 1.1s infinite;}'
    + '.gbot-vtext{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;}'
    + '.gbot-vstop{background:#e11d48;color:#fff;border:none;border-radius:999px;padding:4px 10px;font:inherit;font-size:0.74rem;font-weight:800;cursor:pointer;}'
    + '.gbot-foot{display:flex;align-items:center;gap:7px;padding:10px 12px;border-top:1px solid rgba(255,255,255,0.12);background:rgba(5,8,20,0.96);}'
    + '.gbot-mic-btn{width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(125,211,252,0.75);background:linear-gradient(135deg,#0284c7,#7e22ce);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;font-size:1.15rem;box-shadow:0 0 16px rgba(56,189,248,0.4);transition:transform 0.14s ease;}'
    + '.gbot-mic-btn:hover{transform:scale(1.06);}'
    + '.gbot-mic-btn.rec{background:linear-gradient(135deg,#e11d48,#be123c);border-color:#fda4af;animation:gbotRecPulse 1.1s infinite;}'
    + '.gbot-input{flex:1;min-width:0;background:rgba(255,255,255,0.08);border:1px solid rgba(56,189,248,0.38);color:#fff;border-radius:12px;padding:9px 11px;font:inherit;font-size:0.86rem;outline:none;}'
    + '.gbot-send{background:linear-gradient(135deg,#0284c7,#7e22ce);color:#fff;border:none;border-radius:12px;padding:0 13px;height:40px;font:inherit;font-size:0.84rem;font-weight:800;cursor:pointer;flex-shrink:0;}'
    + '.gbot-send:disabled{opacity:0.55;cursor:default;}'
    + '@media(max-width:960px){'
    + '  #gor-ai-fab{bottom:78px;left:14px;width:54px;height:54px;}'
    + '  #gor-bot-bubble{bottom:86px;left:10px;right:auto;max-width:255px;padding:10px 12px;font-size:.78rem;line-height:1.4;}'
    + '  #gor-bot-modal{bottom:10px;left:10px;right:10px;width:auto;max-height:84vh;}'
    + '  .gbot-body{max-height:42vh;}'
    + '}';
  document.head.appendChild(style);

  // Floating button
  var trigger = document.createElement('button');
  trigger.id = 'gor-ai-fab';
  trigger.type = 'button';
  trigger.setAttribute('aria-label', 'שיחה קולית או כתובה עם קובלסקי — המוח האנליטי של GOR MARKETING');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = ''
    + '<svg width="27" height="27" viewBox="0 0 24 24" fill="none" aria-hidden="true">'
    + '  <path d="M12 2v3" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>'
    + '  <circle cx="12" cy="2" r="1.4" fill="#fbbf24"/>'
    + '  <rect x="4" y="6.5" width="16" height="12" rx="4.5" fill="rgba(15,23,42,0.88)" stroke="#7dd3fc" stroke-width="1.8"/>'
    + '  <circle cx="9.2" cy="12" r="1.5" fill="#38bdf8"/>'
    + '  <circle cx="14.8" cy="12" r="1.5" fill="#f472b6"/>'
    + '  <path d="M9.5 15.5c.7.6 1.6.9 2.5.9s1.8-.3 2.5-.9" stroke="#34d399" stroke-width="1.6" stroke-linecap="round"/>'
    + '</svg>'
    + '<span class="gbot-orb-live" aria-hidden="true"></span>';

  // Welcome bubble with primary Talk & Listen CTAs
  var bubble = document.createElement('div');
  bubble.id = 'gor-bot-bubble';
  bubble.innerHTML = '<button type="button" id="gor-bot-bubble-x" aria-label="סגור ברכה">✕</button>'
    + '<strong>ברוכים הבאים ל־GOR MARKETING 👋</strong><br>שמי <b>קובלסקי</b>, מוח אנליטי שפותח ע״י איגור במיוחד בשביל לתת לכם שירות שלא תוכלו לקבל בשום מקום אחר. איך אוכל לעזור לכם? <b>שדרו אליי!</b>'
    + '<div class="gbot-bub-acts">'
    + '  <button type="button" class="gbot-bub-btn" id="gor-bot-bub-talk">🎙️ דבר עם קובלסקי</button>'
    + '  <button type="button" class="gbot-bub-btn sec" id="gor-bot-bub-speak">🔊 שמע פתיח</button>'
    + '</div>';

  // Chat modal
  var modal = document.createElement('section');
  modal.id = 'gor-bot-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-label', 'שיחה עם קובלסקי — GOR MARKETING');
  modal.innerHTML = ''
    + '<div class="gbot-head">'
    + '  <div class="gbot-title"><span class="gbot-dot"></span><div><div>קובלסקי · GOR MARKETING</div><div class="gbot-sub">מוח אנליטי וקולי · פותח ע״י איגור</div></div></div>'
    + '  <div class="gbot-head-acts">'
    + '    <button type="button" class="gbot-auto-btn on" id="gor-bot-auto-voice" title="השתק או הפעל קול">🔊 קול</button>'
    + '    <button type="button" class="gbot-auto-btn on" id="gor-bot-cont-voice" title="שיחה קולית רציפה כמו וואטסאפ">🔄 רציף</button>'
    + '    <button type="button" class="gbot-close" id="gor-bot-close" aria-label="סגור צ\'אט">✕</button>'
    + '  </div>'
    + '</div>'
    + '<div class="gbot-body" id="gor-bot-body"></div>'
    + '<div class="gbot-lead-box" id="gor-bot-lead-box">'
    + '  <div style="font-size:0.8rem;font-weight:800;color:#7dd3fc">📞 השאר פרטים ואיגור יחזור אליך בהקדם:</div>'
    + '  <input type="text" id="gbot-lead-name" placeholder="שם מלא" autocomplete="name">'
    + '  <input type="tel" id="gbot-lead-phone" placeholder="טלפון (למשל 052-0000000)" autocomplete="tel">'
    + '  <input type="text" id="gbot-lead-interest" placeholder="במה נוכל לעזור? (אתר / SEO / קמפיינים / AI)">'
    + '  <div style="display:flex;gap:6px"><button type="button" id="gbot-lead-submit" style="flex:1">שלח פנייה ←</button><button type="button" id="gbot-lead-cancel" style="background:rgba(255,255,255,0.12)">ביטול</button></div>'
    + '</div>'
    + '<div class="gbot-quick" id="gor-bot-quick">'
    + '  <button type="button" class="gbot-chip" data-q="אשמח לשמוע על בניית אתר מהיר לעסק שלי">🌐 בניית אתר</button>'
    + '  <button type="button" class="gbot-chip" data-q="איך עובד אצלכם קידום אורגני SEO ו-AI?">📈 SEO ו-AI</button>'
    + '  <button type="button" class="gbot-chip" data-q="ספר לי על קמפיינים ממומנים והבאת לידים">🎯 קמפיינים</button>'
    + '  <button type="button" class="gbot-chip" data-q="מה זה BrickBrain Academy?">🧱 BrickBrain</button>'
    + '  <button type="button" class="gbot-chip" data-action="lead">📞 השאר פרטים</button>'
    + '  <a class="gbot-chip" href="https://wa.me/972525155598?text=%D7%94%D7%99%D7%99%20%D7%90%D7%99%D7%92%D7%95%D7%A8%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%93%D7%A8%D7%9A%20%D7%A7%D7%95%D7%91%D7%9C%D7%A1%D7%A7%D7%99%20%D7%91%D7%90%D7%AA%D7%A8%20GOR%20MARKETING" target="_blank" rel="noopener noreferrer" style="text-decoration:none">💬 וואטסאפ לאיגור</a>'
    + '</div>'
    + '<div class="gbot-live-bar" id="gor-bot-live-bar">'
    + '  <span class="gbot-ldot"></span>'
    + '  <span class="gbot-vtext" id="gor-bot-ltext">🟢 שיחה קולית חיה עם קובלסקי · 00:00</span>'
    + '  <div style="display:flex;gap:5px"><button type="button" class="gbot-lbtn" id="gor-bot-lmute">🎙️</button><button type="button" class="gbot-lbtn end" id="gor-bot-lend">סיום</button></div>'
    + '</div>'
    + '<div class="gbot-voice-bar" id="gor-bot-voice-bar">'
    + '  <span class="gbot-vdot"></span>'
    + '  <span class="gbot-vtext" id="gor-bot-vtext">מאזין לך בעברית... דבר עכשיו</span>'
    + '  <button type="button" class="gbot-vstop" id="gor-bot-vstop">⏹ שלח</button>'
    + '</div>'
    + '<form class="gbot-foot" id="gor-bot-form">'
    + '  <button type="button" class="gbot-mic-btn" id="gor-bot-mic-btn" title="לחץ ודבר אל קובלסקי בעברית" aria-label="הקלטת קול לשיחה עם קובלסקי">🎙️</button>'
    + '  <input type="text" class="gbot-input" id="gor-bot-input" placeholder="לחץ 🎙️ ודבר, או כתוב..." aria-label="הודעה לקובלסקי">'
    + '  <button type="submit" class="gbot-send" id="gor-bot-send-btn">שלח</button>'
    + '</form>';

  document.body.appendChild(trigger);
  document.body.appendChild(bubble);
  document.body.appendChild(modal);

  var bodyEl = document.getElementById('gor-bot-body');
  var inputEl = document.getElementById('gor-bot-input');
  var sendBtn = document.getElementById('gor-bot-send-btn');
  var micBtn = document.getElementById('gor-bot-mic-btn');
  var voiceBar = document.getElementById('gor-bot-voice-bar');
  var voiceTextEl = document.getElementById('gor-bot-vtext');
  var voiceStopBtn = document.getElementById('gor-bot-vstop');
  var liveBar = document.getElementById('gor-bot-live-bar');
  var liveTextEl = document.getElementById('gor-bot-ltext');
  var liveMuteBtn = document.getElementById('gor-bot-lmute');
  var liveEndBtn = document.getElementById('gor-bot-lend');
  var closeBtn = document.getElementById('gor-bot-close');
  var autoBtn = document.getElementById('gor-bot-auto-voice');
  var contBtn = document.getElementById('gor-bot-cont-voice');
  var leadBox = document.getElementById('gor-bot-lead-box');
  var bubSpeakBtn = document.getElementById('gor-bot-bub-speak');

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBotHtml(text) {
    return escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>')
      .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/(052-515-5598)/g, '<a href="https://wa.me/972525155598" target="_blank" rel="noopener noreferrer">$1</a>');
  }

  // Must be called synchronously inside a user tap/click to unlock iOS Safari & Android Chrome <audio> for async TTS playback!
  function unlockSharedAudioSilent() {
    if (audioUnlocked || !sharedAudio.paused) return;
    try {
      sharedAudio.src = SILENT_WAV;
      sharedAudio.volume = 0.01;
      var p = sharedAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          if (sharedAudio.src === SILENT_WAV) {
            sharedAudio.pause();
            sharedAudio.volume = 1;
          }
          audioUnlocked = true;
        }).catch(function () {
          sharedAudio.volume = 1;
        });
      } else {
        audioUnlocked = true;
        sharedAudio.volume = 1;
      }
    } catch (_) {
      sharedAudio.volume = 1;
    }
  }

  function stopVoice() {
    try {
      sharedAudio.pause();
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
    } catch (_) {}
    if (activeBlobUrl) {
      try { URL.revokeObjectURL(activeBlobUrl); } catch (_) {}
      activeBlobUrl = null;
    }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (_) {}
    if (activeSpeakBtn) {
      activeSpeakBtn.textContent = '🔊 השמע בקול';
      activeSpeakBtn = null;
    }
  }

  function maybeResumeVoiceLoop() {
    if (lastInputWasVoice && continuousVoice && autoSpeak && modal.classList.contains('active') && !isBusy && !isRecording) {
      setTimeout(function () {
        if (modal.classList.contains('active') && !isBusy && !isRecording && continuousVoice && sharedAudio.paused) {
          startVoiceInput();
        }
      }, 950);
    }
  }

  function gorNormalizeHebrewForSpeech(raw) {
    return String(raw || '')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/[*_~`#|>]/g, '')
      .replace(/₪\s?(\d+)/g, '$1 שקלים')
      .replace(/(\d+)\s*דק[׳']/g, '$1 דקות')
      .replace(/360°/g, 'שלוש מאות ושישים מעלות')
      .replace(/\bTWIN\b/gi, 'טְוִוין')
      .replace(/\bGOR\b/gi, 'גוֹר')
      .replace(/\bCRM\b/gi, 'סי אר אם')
      .replace(/\bSEO\b/gi, 'אס אי או')
      .replace(/\bPPC\b/gi, 'פי פי סי')
      .replace(/\bROI\b/gi, 'אר או איי')
      .replace(/\bAI\b/gi, 'איי איי')
      .replace(/\bSMS\b/gi, 'אס אמ אס')
      .replace(/\bWhatsApp\b/gi, 'וואטסאפ')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '')
      .replace(/[·•—–]/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  async function speakReply(text, btn, triggerLoopAfter) {
    text = gorNormalizeHebrewForSpeech(text);
    if (!text) return;
    if (activeSpeakBtn === btn && (!sharedAudio.paused || ('speechSynthesis' in window && window.speechSynthesis.speaking))) {
      stopVoice();
      return;
    }
    if (liveActive) {
      stopLiveCall(false);
    }
    stopVoice();
    activeSpeakBtn = btn;
    if (btn) btn.textContent = '⏳ מכין קול...';

    // 1. Primary: Igor's pleasant Male Israeli Hebrew Neural Voice (he-IL-AvriNeural +5%, -2Hz) via persistent unlocked <audio>
    try {
      var r = await fetch(TTS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text }),
      });
      if (r.ok && (r.headers.get('content-type') || '').indexOf('audio') !== -1) {
        var blob = await r.blob();
        activeBlobUrl = URL.createObjectURL(blob);
        sharedAudio.src = activeBlobUrl;
        sharedAudio.volume = 1;
        if (btn) btn.textContent = '⏹ עצור קול';
        sharedAudio.onended = function () {
          if (activeBlobUrl) {
            try { URL.revokeObjectURL(activeBlobUrl); } catch (_) {}
            activeBlobUrl = null;
          }
          if (btn) btn.textContent = '🔊 השמע בקול';
          activeSpeakBtn = null;
          if (triggerLoopAfter) maybeResumeVoiceLoop();
        };
        sharedAudio.onerror = function () {
          if (btn) btn.textContent = '🔊 השמע בקול';
          activeSpeakBtn = null;
        };
        await sharedAudio.play();
        audioUnlocked = true;
        return;
      }
    } catch (_) {}

    // 2. Graceful browser male Hebrew fallback if mobile blocked or hub offline
    try {
      if ('speechSynthesis' in window) {
        var clean = String(text || '')
          .replace(/[*_`#~|•]+/g, ' ')
          .replace(/https?:\/\/\S+/g, 'קישור')
          .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, '')
          .replace(/\s+/g, ' ')
          .trim();
        var u = new SpeechSynthesisUtterance(clean);
        u.lang = 'he-IL';
        var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        var heVoices = voices.filter(function (v) { return /he|iw/i.test(v.lang || ''); });
        var male = heVoices.find(function (v) { return /avri|asaf|male|גבר|אסף|אברי/i.test(v.name || ''); })
          || heVoices.find(function (v) { return !/hila|carmit|female|נקבה|הילה|כרמית/i.test(v.name || ''); })
          || heVoices[0];
        if (male) u.voice = male;
        u.rate = 1.40;
        u.pitch = male && /avri|asaf|male/i.test(male.name || '') ? 0.96 : 0.78;
        if (btn) btn.textContent = '⏹ מדבר...';
        u.onend = function () {
          if (btn) btn.textContent = '🔊 השמע בקול';
          activeSpeakBtn = null;
          if (triggerLoopAfter) maybeResumeVoiceLoop();
        };
        u.onerror = function () {
          if (btn) btn.textContent = '🔊 השמע בקול';
          activeSpeakBtn = null;
        };
        window.speechSynthesis.speak(u);
        return;
      }
    } catch (_) {}

    if (btn) btn.textContent = '🔊 השמע בקול';
    activeSpeakBtn = null;
  }

  function addMessage(text, role, isRawHtml) {
    var d = document.createElement('div');
    d.className = 'gbot-msg ' + role;
    var contentEl = document.createElement('div');
    if (isRawHtml) contentEl.innerHTML = text;
    else if (role === 'bot') contentEl.innerHTML = formatBotHtml(text);
    else contentEl.textContent = text;
    d.appendChild(contentEl);

    var speakBtn = null;
    if (role === 'bot' && !isRawHtml) {
      var tools = document.createElement('div');
      tools.className = 'gbot-tools';
      speakBtn = document.createElement('button');
      speakBtn.type = 'button';
      speakBtn.className = 'gbot-tts-btn';
      speakBtn.textContent = '🔊 השמע בקול';
      speakBtn.onclick = function () {
        unlockSharedAudioSilent();
        speakReply(text, speakBtn, false);
      };
      tools.appendChild(speakBtn);
      d.appendChild(tools);
    }

    bodyEl.appendChild(d);
    bodyEl.scrollTop = bodyEl.scrollHeight;
    return { el: d, speakBtn: speakBtn };
  }

  // Homepage-only once-per-session gate + blinking ready-mic CSS
  var KOWALSKI_WELCOME_SESSION_KEY = 'gor_kowalski_welcomed_v1';
  var isHomePath = (function () {
    var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
    return p === '/' || p === '/index.html' || p === '/index';
  })();
  var alreadyWelcomedSession = false;
  try { alreadyWelcomedSession = sessionStorage.getItem(KOWALSKI_WELCOME_SESSION_KEY) === '1'; } catch (_) {}
  if (!isHomePath || alreadyWelcomedSession) {
    welcomeSpoken = true;
    welcomeDismissed = true;
  }
  (function injectReadyMicStyle() {
    if (document.getElementById('gorMicReadyBlinkCSS')) return;
    var s = document.createElement('style');
    s.id = 'gorMicReadyBlinkCSS';
    s.textContent = '@keyframes gorMicReadyPulse{0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,0.85),0 0 18px rgba(16,185,129,0.9);transform:scale(1);}50%{box-shadow:0 0 0 12px rgba(16,185,129,0),0 0 26px rgba(52,211,153,1);transform:scale(1.1);}}#gor-bot-mic-btn.mic-ready-blink{background:linear-gradient(135deg,#10b981,#059669)!important;border-color:#6ee7b7!important;color:#fff!important;animation:gorMicReadyPulse 1.15s ease-in-out infinite!important;}';
    document.head.appendChild(s);
  })();

  function setMicReadyBlink(on) {
    if (!micBtn) return;
    micBtn.classList.toggle('mic-ready-blink', !!on);
    if (on) micBtn.title = '🎙️ אפשר להתחיל לדבר עכשיו — לחץ על המיקרופון!';
  }

  // Initial warm welcome message inside chat
  var initialMsg = addMessage(GREETING_TEXT, 'bot', false);

  function playWelcomeAudio(manualTrigger) {
    if (!manualTrigger && (!isHomePath || alreadyWelcomedSession || welcomeSpoken || welcomeStarting || welcomeDismissed || !autoSpeak)) {
      return Promise.resolve(false);
    }
    if (manualTrigger && !sharedAudio.paused && sharedAudio.src && sharedAudio.src.indexOf('kowalski-welcome') !== -1) {
      stopVoice();
      if (bubSpeakBtn) bubSpeakBtn.textContent = '🔊 שמע פתיח';
      return Promise.resolve(false);
    }

    welcomeStarting = true;
    stopVoice();
    setMicReadyBlink(false);

    // Open the bottom-left bot drawer alongside the homepage welcome greeting
    if (modal && !modal.classList.contains('active')) {
      modal.classList.add('active');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
      if (bubble) bubble.classList.remove('show');
    }

    if (!sharedAudio.src || sharedAudio.src.indexOf('kowalski-welcome') === -1) {
      sharedAudio.src = WELCOME_AUDIO_URL;
    }
    sharedAudio.volume = 1;
    try { sharedAudio.currentTime = 0; } catch (_) {}
    if (bubSpeakBtn) bubSpeakBtn.textContent = '⏹ קובלסקי מברך...';

    sharedAudio.onended = function () {
      welcomeStarting = false;
      trigger.classList.remove('speaking');
      if (bubSpeakBtn) bubSpeakBtn.textContent = '🔊 שמע שוב';
      var talkBtn = document.getElementById('gor-bot-bub-talk');
      if (talkBtn) talkBtn.textContent = '🎙️ לחץ כאן ודבר אליי עכשיו!';
      // Blink the green microphone inside the open bottom-left drawer to signal user can speak now
      setMicReadyBlink(true);
    };
    sharedAudio.onerror = function () {
      if (sharedAudio.src && sharedAudio.src.indexOf('netlify.app') === -1) {
        sharedAudio.src = WELCOME_AUDIO_FALLBACK;
        try { sharedAudio.play(); } catch (_) {}
        return;
      }
      welcomeStarting = false;
      if (bubSpeakBtn) bubSpeakBtn.textContent = '🔊 שמע פתיח';
    };

    var p;
    try {
      p = sharedAudio.play();
    } catch (_) {
      welcomeStarting = false;
      if (bubSpeakBtn) bubSpeakBtn.textContent = '🔊 שמע פתיח';
      return Promise.resolve(false);
    }

    if (p && typeof p.then === 'function') {
      return p.then(function () {
        audioUnlocked = true;
        welcomeSpoken = true;
        alreadyWelcomedSession = true;
        try { sessionStorage.setItem(KOWALSKI_WELCOME_SESSION_KEY, '1'); } catch (_) {}
        welcomeStarting = false;
        detachGestureUnlock();
        return true;
      }).catch(function () {
        welcomeStarting = false;
        if (bubSpeakBtn) bubSpeakBtn.textContent = '🔊 שמע פתיח';
        if (manualTrigger && initialMsg && initialMsg.speakBtn) {
          welcomeSpoken = true;
          detachGestureUnlock();
          speakReply('ברוכים הבאים לגור מרקטינג. שמי קובלסקי, מוח אנליטי שפותח על ידי איגור במיוחד בשביל לתת לכם שירות שלא תוכלו לקבל בשום מקום אחר. איך אוכל לעזור לכם? שדרו אליי!', initialMsg.speakBtn, false);
          return true;
        }
        return false;
      });
    }

    audioUnlocked = true;
    welcomeSpoken = true;
    welcomeStarting = false;
    detachGestureUnlock();
    return Promise.resolve(true);
  }

  function onFirstUserGesture(e) {
    if (welcomeSpoken || welcomeStarting || welcomeDismissed || !autoSpeak) {
      if (welcomeSpoken || welcomeDismissed) detachGestureUnlock();
      return;
    }
    var tid = e && e.target ? e.target.id : '';
    if (tid === 'gor-bot-bubble-x' || tid === 'gor-bot-auto-voice' || tid === 'gor-bot-close' || tid === 'gor-bot-bub-speak' || tid === 'gor-bot-bub-talk' || tid === 'gor-bot-mic-btn') {
      return;
    }
    trigger.classList.add('speaking');
    playWelcomeAudio(false).then(function (played) {
      if (!played) trigger.classList.remove('speaking');
    });
  }

  function detachGestureUnlock() {
    ['pointerdown', 'touchstart', 'click', 'touchend', 'keydown'].forEach(function (evt) {
      window.removeEventListener(evt, onFirstUserGesture, true);
    });
  }

  function attachGestureUnlock() {
    ['pointerdown', 'touchstart', 'click', 'touchend', 'keydown'].forEach(function (evt) {
      window.addEventListener(evt, onFirstUserGesture, true);
    });
  }

  // Attach immediately so first tap/click on mobile or desktop plays greeting & unlocks <audio>
  attachGestureUnlock();

  // ================= PHASE 1: GEMINI LIVE 1 REAL-TIME WEBRTC VOICE CALL (< 0.8s) =================
  function stopLiveCall(quiet) {
    var elapsedSec = liveStartedAt ? Math.max(0, Math.round((Date.now() - liveStartedAt) / 1000)) : 0;
    if (liveActive && elapsedSec > 0) {
      var estAgorot = Number(((elapsedSec / 60) * 8.3).toFixed(2));
      try {
        window.__gorLiveLastUsage = {
          durationSec: elapsedSec,
          turns: liveUsage.turns,
          inputTokens: liveUsage.inputTokens,
          outputTokens: liveUsage.outputTokens,
          totalTokens: liveUsage.totalTokens,
          estimatedAgorot: estAgorot,
          endedAt: new Date().toISOString(),
        };
      } catch (_) {}
    }
    liveActive = false;
    liveMuted = false;
    liveStartedAt = 0;
    if (liveTimerId) { clearInterval(liveTimerId); liveTimerId = null; }
    if (liveMeterRaf) { cancelAnimationFrame(liveMeterRaf); liveMeterRaf = null; }
    if (liveAudioCtx) {
      try { liveAudioCtx.close(); } catch (_) {}
      liveAudioCtx = null;
      liveAnalyser = null;
    }
    if (liveDc) {
      try { liveDc.send(JSON.stringify({ event_type: 'interaction.complete' })); } catch (_) {}
      try { liveDc.close(); } catch (_) {}
      liveDc = null;
    }
    if (livePc) {
      try { livePc.close(); } catch (_) {}
      livePc = null;
    }
    if (liveStream) {
      try { liveStream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
      liveStream = null;
    }
    try { liveAudio.pause(); liveAudio.srcObject = null; } catch (_) {}
    liveBotDraftEl = null;
    liveBotDraftText = '';
    if (liveBar) liveBar.classList.remove('active');
    if (liveMuteBtn) liveMuteBtn.textContent = '🎙️';
    micBtn.classList.remove('rec');
    micBtn.textContent = '🎙️';
    if (!quiet) {
      var subEl = modal.querySelector('.gbot-sub');
      if (subEl) subEl.textContent = 'מוח אנליטי וקולי · פותח ע״י איגור';
    }
  }

  function handleLiveServerEvent(ev) {
    if (!ev || !ev.event_type) return;
    if (ev.event_type === 'output.transcript.delta' && ev.text) {
      if (ev.source === 'model') {
        liveBotDraftText += ev.text;
        if (!liveBotDraftEl) {
          liveBotDraftEl = addMessage(liveBotDraftText, 'bot', false).el;
        } else {
          var inner = liveBotDraftEl.querySelector('div');
          if (inner) inner.innerHTML = formatBotHtml(liveBotDraftText);
          bodyEl.scrollTop = bodyEl.scrollHeight;
        }
      }
    } else if (ev.event_type === 'output.transcript.stop') {
      if (ev.source === 'user' && ev.text && ev.text.trim()) {
        addMessage('🎙️ ' + ev.text.trim(), 'user', false);
      } else if (ev.source === 'model') {
        liveBotDraftEl = null;
        liveBotDraftText = '';
      }
    } else if (ev.event_type === 'output.interrupted') {
      liveBotDraftEl = null;
      liveBotDraftText = '';
    } else if (ev.event_type === 'interaction.status_update') {
      var u = ev.usage || (ev.interaction && ev.interaction.usage) || null;
      if (u && typeof u === 'object') {
        liveUsage.turns += 1;
        liveUsage.inputTokens += Number(u.total_input_tokens || u.input_tokens || 0) || 0;
        liveUsage.outputTokens += Number(u.total_output_tokens || u.output_tokens || 0) || 0;
        liveUsage.totalTokens += Number(u.total_tokens || 0) || 0;
      }
    } else if (ev.event_type === 'interaction.requires_reconnection') {
      if (!liveReconnecting && liveActive) {
        liveReconnecting = true;
        if (liveTextEl) liveTextEl.textContent = '🔄 מרענן קו שיחה חיה...';
        stopLiveCall(true);
        tryStartLiveWebRTC().finally(function () {
          liveReconnecting = false;
        });
      }
    } else if (ev.event_type === 'function_call' && ev.name === 'capture_lead') {
      var args = ev.arguments || {};
      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: args.name || 'פנייה משיחה קולית חיה',
          phone: args.phone || '',
          interest: args.interest || 'שיחה קולית חיה באתר',
          notes: args.summary || ('עמוד: ' + location.pathname),
        }),
      }).then(function (r) {
        if (liveDc && liveDc.readyState === 'open') {
          liveDc.send(JSON.stringify({
            event_type: 'function_result',
            call_id: ev.call_id,
            name: 'capture_lead',
            is_error: !r.ok,
            result: r.ok ? { saved: true, message: 'הפנייה נשמרה ב-GOR CRM של איגור' } : { saved: false },
          }));
        }
      }).catch(function () {});
    }
  }

  async function tryStartLiveWebRTC() {
    if (typeof RTCPeerConnection === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return false;
    }
    try {
      var sessRes = await fetch(LIVE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page_url: location.pathname }),
      });
      var sess = await sessRes.json();
      if (!sess || !sess.ok || !sess.live_ready || !sess.interactionId || !sess.authToken) {
        return false;
      }

      stopVoice();
      stopVoiceInput(true);
      liveUsage = { turns: 0, inputTokens: 0, outputTokens: 0, totalTokens: 0 };
      liveActive = true;
      liveBar.classList.add('active');
      liveTextEl.textContent = '⏳ מתחבר לשיחה חיה עם קובלסקי...';
      micBtn.classList.add('rec');
      micBtn.textContent = '📞';

      var stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      liveStream = stream;

      var pc = new RTCPeerConnection();
      livePc = pc;
      stream.getTracks().forEach(function (t) { pc.addTrack(t, stream); });

      // Required by Google Live Interactions :webrtc SDP server (matches official @google/genai 3.12 InteractionWebRTCTransport!)
      if (typeof pc.addTransceiver === 'function') {
        try { pc.addTransceiver('video', { direction: 'recvonly' }); } catch (_) {}
      }

      var remoteAudioTracks = [];
      pc.addEventListener('track', function (ev) {
        if (ev.track && ev.track.kind === 'audio' && remoteAudioTracks.indexOf(ev.track) === -1) {
          remoteAudioTracks.push(ev.track);
          liveAudio.srcObject = new MediaStream(remoteAudioTracks);
          liveAudio.muted = false;
          liveAudio.volume = 1;
          liveAudio.play().catch(function () {});
          audioUnlocked = true;
        }
      });

      var dcOpenResolve = null;
      var dcOpenReject = null;
      var dcOpened = false;
      var dcOpenPromise = new Promise(function (resolve, reject) {
        dcOpenResolve = resolve;
        dcOpenReject = reject;
      });

      function bindLiveChannel(ch) {
        if (!ch) return;
        liveDc = ch;
        ch.onopen = function () {
          dcOpened = true;
          if (dcOpenResolve) dcOpenResolve();
        };
        ch.onmessage = function (m) {
          try { handleLiveServerEvent(JSON.parse(m.data)); } catch (_) {}
        };
        ch.onerror = function () {
          if (!dcOpened && dcOpenReject) dcOpenReject(new Error('DataChannel error'));
        };
        ch.onclose = function () { if (liveActive) stopLiveCall(false); };
        if (ch.readyState === 'open') {
          dcOpened = true;
          if (dcOpenResolve) dcOpenResolve();
        }
      }

      pc.addEventListener('datachannel', function (ev) {
        if (ev && ev.channel && (!ev.channel.label || ev.channel.label === 'events')) {
          bindLiveChannel(ev.channel);
        }
      });

      var dc = pc.createDataChannel('events');
      bindLiveChannel(dc);

      var offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      var offerSdp = (pc.localDescription && pc.localDescription.sdp) ? pc.localDescription.sdp : offer.sdp;

      var sdpRes = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/interactions/' + encodeURIComponent(sess.interactionId) + ':webrtc',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': sess.authToken,
          },
          body: JSON.stringify({ offer_sdp: offerSdp }),
        }
      );
      if (!sdpRes.ok) {
        var errBody = '';
        try { errBody = await sdpRes.text(); } catch (_) {}
        try { console.warn('[Kowalski Live] WebRTC SDP failed HTTP', sdpRes.status, errBody.slice(0, 200)); } catch (_) {}
        stopLiveCall(true);
        return false;
      }
      var sdpData = await sdpRes.json();
      if (!sdpData || !sdpData.answer_sdp) {
        stopLiveCall(true);
        return false;
      }

      await pc.setRemoteDescription({ type: 'answer', sdp: sdpData.answer_sdp });

      // Wait for the "events" RTCDataChannel to actually open (max 8s) before declaring Live Call active
      await Promise.race([
        dcOpenPromise,
        new Promise(function (_, reject) { setTimeout(function () { reject(new Error('WebRTC channel timeout')); }, 8000); }),
      ]);

      // Gentle soft chime so the visitor immediately hears the live line is open!
      try {
        var ChimeCtx = window.AudioContext || window.webkitAudioContext;
        if (ChimeCtx) {
          var cctx = new ChimeCtx();
          var osc = cctx.createOscillator();
          var gain = cctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(660, cctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(880, cctx.currentTime + 0.12);
          gain.gain.setValueAtTime(0.08, cctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, cctx.currentTime + 0.18);
          osc.connect(gain);
          gain.connect(cctx.destination);
          osc.start();
          osc.stop(cctx.currentTime + 0.19);
          setTimeout(function () { try { cctx.close(); } catch (_) {} }, 300);
        }
      } catch (_) {}

      // Live client-side voice-level indicator so user sees real-time confirmation that mic hears them!
      var userSpeakingNow = false;
      try {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          liveAudioCtx = new AudioCtx();
          var srcNode = liveAudioCtx.createMediaStreamSource(stream);
          liveAnalyser = liveAudioCtx.createAnalyser();
          liveAnalyser.fftSize = 256;
          srcNode.connect(liveAnalyser);
          var samples = new Uint8Array(liveAnalyser.frequencyBinCount);
          var meterTick = function () {
            if (!liveActive || !liveAnalyser) return;
            liveAnalyser.getByteTimeDomainData(samples);
            var sum = 0;
            for (var i = 0; i < samples.length; i++) {
              var v = (samples[i] - 128) / 128;
              sum += v * v;
            }
            var rms = Math.sqrt(sum / samples.length);
            userSpeakingNow = !liveMuted && rms > 0.035;
            liveMeterRaf = requestAnimationFrame(meterTick);
          };
          meterTick();
        }
      } catch (_) {}

      liveStartedAt = Date.now();
      var maxSec = sess.maxDurationSec || 240;
      var subEl = modal.querySelector('.gbot-sub');
      if (subEl) subEl.textContent = '🟢 שיחה חיה Gemini Live · זיהוי קול אוטומטי';
      liveTextEl.textContent = '🟢 מיקרופון פתוח — דבר חופשי בעברית · 00:00';
      liveTimerId = setInterval(function () {
        var sec = Math.floor((Date.now() - liveStartedAt) / 1000);
        var mm = String(Math.floor(sec / 60)).padStart(2, '0');
        var ss = String(sec % 60).padStart(2, '0');
        var prefix = liveMuted
          ? '🔇 מושתק · '
          : (userSpeakingNow ? '🎙️ שומע אותך... · ' : (liveBotDraftText ? '🔊 קובלסקי עונה... · ' : '🟢 מיקרופון פתוח — דבר חופשי · '));
        liveTextEl.textContent = prefix + mm + ':' + ss;
        if (sec >= maxSec) {
          stopLiveCall(false);
          addMessage('השיחה הקולית הסתיימה אוטומטית (מגבלת 4 דקות). אפשר להמשיך כאן בכתב או להשאיר פרטים לאיגור!', 'bot', false);
        }
      }, 300);

      return true;
    } catch (err) {
      try { console.warn('[Kowalski Live] fallback to classic STT:', err && err.message ? err.message : err); } catch (_) {}
      stopLiveCall(true);
      return false;
    }
  }

  if (liveEndBtn) liveEndBtn.addEventListener('click', function () { stopLiveCall(false); });
  if (liveMuteBtn) {
    liveMuteBtn.addEventListener('click', function () {
      if (!liveStream) return;
      liveMuted = !liveMuted;
      liveStream.getAudioTracks().forEach(function (t) { t.enabled = !liveMuted; });
      liveMuteBtn.textContent = liveMuted ? '🔇' : '🎙️';
    });
  }

  // ================= VOICE INPUT (LIVE WEBRTC PRIMARY + HEBREW STT FALLBACK) =================
  function setRecordingUI(active, statusMsg) {
    isRecording = active;
    micBtn.classList.toggle('rec', active);
    micBtn.textContent = active ? '⏹' : '🎙️';
    voiceBar.classList.toggle('active', active);
    if (statusMsg) voiceTextEl.textContent = statusMsg;
  }

  function stopVoiceInput(cancelOnly) {
    if (activeRecog) {
      var r = activeRecog;
      activeRecog = null;
      if (cancelOnly) {
        try { r.abort(); } catch (_) {}
      } else {
        try { r.stop(); } catch (_) {}
      }
    }
    if (activeMediaRec) {
      var mr = activeMediaRec;
      activeMediaRec = null;
      if (cancelOnly) recordedChunks = [];
      try { if (mr.state !== 'inactive') mr.stop(); } catch (_) {}
    }
    if (activeMediaStream) {
      try { activeMediaStream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
      activeMediaStream = null;
    }
    if (cancelOnly) setRecordingUI(false);
  }

  async function transcribeBlobFallback(blob) {
    setRecordingUI(true, '⏳ מתמלל את ההקלטה בעברית...');
    try {
      var base64 = await new Promise(function (resolve, reject) {
        var fr = new FileReader();
        fr.onloadend = function () {
          var res = String(fr.result || '');
          var idx = res.indexOf(',');
          resolve(idx >= 0 ? res.slice(idx + 1) : res);
        };
        fr.onerror = reject;
        fr.readAsDataURL(blob);
      });
      var resp = await fetch(STT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audio_base64: base64, mime_type: blob.type || 'audio/webm' }),
      });
      var data = await resp.json();
      setRecordingUI(false);
      if (data && data.ok && data.text && data.text.trim()) {
        handleQuery(data.text.trim(), true);
      } else {
        addMessage('לא שמעתי דיבור ברור — נסה שוב ללחוץ על 🎙️ ולדבר קרוב למיקרופון.', 'bot', false);
      }
    } catch (_) {
      setRecordingUI(false);
      addMessage('לא הצלחתי לתמלל כרגע — אפשר להקליד או לנסות שוב.', 'bot', false);
    }
  }

  function startMediaRecorderFallback() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      addMessage('הדפדפן הזה לא תומך בהקלטת קול. אפשר לפתוח ב־Chrome או Safari, או להקליד כאן שאלה.', 'bot', false);
      return;
    }
    setRecordingUI(true, '🎙️ מאשר מיקרופון...');
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      activeMediaStream = stream;
      recordedChunks = [];
      var mime = '';
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) mime = 'audio/webm;codecs=opus';
      else if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/mp4')) mime = 'audio/mp4';
      var mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      activeMediaRec = mr;
      mr.ondataavailable = function (e) { if (e.data && e.data.size > 0) recordedChunks.push(e.data); };
      mr.onstop = function () {
        if (activeMediaStream) {
          try { activeMediaStream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
          activeMediaStream = null;
        }
        var chunks = recordedChunks;
        recordedChunks = [];
        if (chunks.length > 0) {
          var blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
          if (blob.size > 600) {
            transcribeBlobFallback(blob);
            return;
          }
        }
        setRecordingUI(false);
      };
      mr.start();
      setRecordingUI(true, '🔴 מקליט בעברית... לחץ ⏹ לשליחה');
      // Auto-stop at 20s safety cap
      setTimeout(function () {
        if (activeMediaRec === mr && mr.state === 'recording') stopVoiceInput(false);
      }, 20000);
    }).catch(function () {
      setRecordingUI(false);
      addMessage('נדרש אישור גישה למיקרופון כדי לדבר עם קובלסקי בקול.', 'bot', false);
    });
  }

  function startVoiceInput() {
    if (isBusy) return;
    if (liveActive) {
      stopLiveCall(false);
      return;
    }
    if (isRecording) {
      stopVoiceInput(false);
      return;
    }

    stopVoice();
    unlockSharedAudioSilent();
    welcomeSpoken = true;
    detachGestureUnlock();

    tryStartLiveWebRTC().then(function (liveOk) {
      if (liveOk) return;
      startClassicVoiceInput();
    });
  }

  function startClassicVoiceInput() {
    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      startMediaRecorderFallback();
      return;
    }

    try {
      var recog = new SpeechRec();
      activeRecog = recog;
      liveTranscript = '';
      recog.lang = 'he-IL';
      recog.interimResults = true;
      recog.continuous = false;
      recog.maxAlternatives = 1;

      recog.onstart = function () {
        setRecordingUI(true, '🔴 מאזין לך בעברית... דבר עכשיו');
      };

      recog.onresult = function (ev) {
        var finalText = '';
        var interimText = '';
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          var chunk = ev.results[i][0] ? ev.results[i][0].transcript : '';
          if (ev.results[i].isFinal) finalText += chunk;
          else interimText += chunk;
        }
        if (finalText.trim()) liveTranscript = (liveTranscript + ' ' + finalText).trim();
        var shown = (liveTranscript + ' ' + interimText).trim();
        if (shown) voiceTextEl.textContent = '🎙️ "' + shown + '"';
      };

      recog.onerror = function (ev) {
        var err = ev && ev.error ? ev.error : '';
        activeRecog = null;
        setRecordingUI(false);
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          addMessage('יש לאשר גישה למיקרופון בדפדפן כדי לדבר עם קובלסקי.', 'bot', false);
        } else if (err === 'no-speech') {
          // Quiet timeout — no noisy error
        } else if (err !== 'aborted') {
          // Try MediaRecorder fallback seamlessly if native SpeechRec errored
          startMediaRecorderFallback();
        }
      };

      recog.onend = function () {
        activeRecog = null;
        var spoken = liveTranscript.trim();
        liveTranscript = '';
        setRecordingUI(false);
        if (spoken) {
          handleQuery(spoken, true);
        }
      };

      recog.start();
    } catch (_) {
      activeRecog = null;
      startMediaRecorderFallback();
    }
  }

  function toggleBot(open) {
    var shouldOpen = typeof open === 'boolean' ? open : !modal.classList.contains('active');
    modal.classList.toggle('active', shouldOpen);
    trigger.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    if (shouldOpen) {
      bubble.classList.remove('show');
      if (!welcomeSpoken && !welcomeStarting && autoSpeak) playWelcomeAudio(false);
      else unlockSharedAudioSilent();
      if (inputEl && window.innerWidth > 960) setTimeout(function () { inputEl.focus(); }, 120);
    } else {
      stopLiveCall(true);
      stopVoiceInput(true);
      stopVoice();
    }
  }
  window.toggleGorBot = toggleBot;

  trigger.addEventListener('click', function () { toggleBot(); });
  closeBtn.addEventListener('click', function () { toggleBot(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) toggleBot(false);
  });

  micBtn.addEventListener('click', function () { setMicReadyBlink(false); startVoiceInput(); });
  voiceStopBtn.addEventListener('click', function () { stopVoiceInput(false); });

  autoBtn.addEventListener('click', function () {
    autoSpeak = !autoSpeak;
    autoBtn.classList.toggle('on', autoSpeak);
    autoBtn.textContent = autoSpeak ? '🔊 קול' : '🔇 מושתק';
    if (!autoSpeak) {
      welcomeDismissed = true;
      detachGestureUnlock();
      stopVoice();
    } else {
      unlockSharedAudioSilent();
    }
  });

  contBtn.addEventListener('click', function () {
    continuousVoice = !continuousVoice;
    contBtn.classList.toggle('on', continuousVoice);
    contBtn.textContent = continuousVoice ? '🔄 רציף' : '⏸️ ידני';
  });

  // Homepage-only once-per-session welcome greeting
  if (isHomePath && !alreadyWelcomedSession && !welcomeSpoken && !welcomeStarting && !welcomeDismissed && autoSpeak) {
    trigger.classList.add('speaking');
    playWelcomeAudio(false).then(function (played) {
      if (!played) trigger.classList.remove('speaking');
    });
  }

  bubble.addEventListener('click', function (e) {
    var targetId = e.target && e.target.id;
    if (targetId === 'gor-bot-bubble-x') {
      welcomeDismissed = true;
      detachGestureUnlock();
      stopVoice();
      bubble.classList.remove('show');
      return;
    }
    if (targetId === 'gor-bot-bub-speak') {
      e.stopPropagation();
      playWelcomeAudio(true);
      return;
    }
    if (targetId === 'gor-bot-bub-talk') {
      e.stopPropagation();
      welcomeSpoken = true;
      detachGestureUnlock();
      unlockSharedAudioSilent();
      bubble.classList.remove('show');
      modal.classList.add('active');
      trigger.setAttribute('aria-expanded', 'true');
      startVoiceInput();
      return;
    }
    toggleBot(true);
  });

  async function handleQuery(q, fromVoice) {
    var clean = String(q || '').trim();
    if (!clean) return;

    // Native WebRTC Text Barge-in: when a Gemini Live call is active, send typed/chip text over DataChannel (zero 2-voice collision!)
    if (liveActive && liveDc && liveDc.readyState === 'open') {
      addMessage(clean, 'user', false);
      try {
        liveDc.send(JSON.stringify({
          event_type: 'input',
          mode: 'immediate',
          content: [{ type: 'text', text: clean }],
        }));
        return;
      } catch (_) {
        stopLiveCall(false);
      }
    }

    if (isBusy) return;
    isBusy = true;
    lastInputWasVoice = !!fromVoice;
    sendBtn.disabled = true;
    unlockSharedAudioSilent();

    addMessage((fromVoice ? '🎙️ ' : '') + clean, 'user', false);
    var typing = addMessage('קובלסקי חושב...', 'bot', true);

    try {
      var res = await fetch(CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          history: history.slice(-8),
          page_url: location.pathname,
        }),
      });
      var data = await res.json();
      typing.el.remove();

      var replyText = (data && data.reply)
        || 'אשמח לעזור! אפשר להשאיר כאן שם וטלפון או לפנות ישירות לאיגור בוואטסאפ 052-515-5598.';

      history.push({ role: 'user', content: clean });
      history.push({ role: 'assistant', content: replyText });
      if (history.length > 16) history = history.slice(-16);

      var added = addMessage(replyText, 'bot', false);
      var subEl = modal.querySelector('.gbot-sub');
      if (subEl) {
        if (data && data.engine === 'gemini-cloud-fast') subEl.textContent = '⚡ מוח אנליטי 24/7 · פותח ע״י איגור';
        else if (data && data.engine === 'local-qwen-gpu') subEl.textContent = '🟢 מוח אנליטי חי · פותח ע״י איגור';
        else if (data && data.engine === 'cloud-fallback') subEl.textContent = '☁️ מוח אנליטי בענן · פותח ע״י איגור';
      }
      if (data && data.fallback_open_lead) {
        leadBox.classList.add('open');
      }
      if (autoSpeak && added.speakBtn) {
        speakReply(replyText, added.speakBtn, !!fromVoice);
      }
    } catch (_) {
      typing.el.remove();
      addMessage('כרגע יש עומס זמני בקו. אפשר להשאיר פרטים בכפתור "השאר פרטים" למטה או לשלוח הודעה ישירה לאיגור בוואטסאפ: 052-515-5598.', 'bot', false);
    } finally {
      isBusy = false;
      sendBtn.disabled = false;
      if (inputEl && !fromVoice && window.innerWidth > 960) inputEl.focus();
    }
  }

  // Quick chips & lead form
  modal.querySelectorAll('.gbot-chip[data-q]').forEach(function (c) {
    c.addEventListener('click', function () {
      unlockSharedAudioSilent();
      handleQuery(c.getAttribute('data-q'), false);
    });
  });
  var leadTrigger = modal.querySelector('.gbot-chip[data-action="lead"]');
  if (leadTrigger) {
    leadTrigger.addEventListener('click', function () {
      leadBox.classList.toggle('open');
      if (leadBox.classList.contains('open')) {
        var nm = document.getElementById('gbot-lead-name');
        if (nm) nm.focus();
      }
    });
  }
  document.getElementById('gbot-lead-cancel').addEventListener('click', function () {
    leadBox.classList.remove('open');
  });
  document.getElementById('gbot-lead-submit').addEventListener('click', async function () {
    var btn = this;
    var name = (document.getElementById('gbot-lead-name').value || '').trim();
    var phone = (document.getElementById('gbot-lead-phone').value || '').trim();
    var interest = (document.getElementById('gbot-lead-interest').value || '').trim();
    if (!name || phone.replace(/\D/g, '').length < 7) {
      addMessage('נא למלא שם ומספר טלפון תקין כדי שנוכל לחזור אליך.', 'bot', false);
      return;
    }
    btn.disabled = true;
    btn.textContent = 'שולח...';
    try {
      var r = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, phone: phone, interest: interest, notes: 'עמוד: ' + location.pathname }),
      });
      if (r.ok) {
        leadBox.classList.remove('open');
        document.getElementById('gbot-lead-name').value = '';
        document.getElementById('gbot-lead-phone').value = '';
        document.getElementById('gbot-lead-interest').value = '';
        addMessage('תודה ' + name + '! הפרטים שלך נרשמו ישירות אצל איגור ב־GOR MARKETING ונחזור אליך בהקדם. אם דחוף, אפשר גם לשלוח וואטסאפ ישיר ל־052-515-5598.', 'bot', false);
      } else {
        addMessage('לא הצלחתי לשמור כרגע — אפשר לפנות ישירות בוואטסאפ ל־052-515-5598.', 'bot', false);
      }
    } catch (_) {
      addMessage('שגיאת רשת זמנית — אפשר לפנות ישירות בוואטסאפ ל־052-515-5598.', 'bot', false);
    } finally {
      btn.disabled = false;
      btn.textContent = 'שלח פנייה ←';
    }
  });

  document.getElementById('gor-bot-form').addEventListener('submit', function (e) {
    e.preventDefault();
    unlockSharedAudioSilent();
    var val = inputEl.value;
    inputEl.value = '';
    handleQuery(val, false);
  });
})();
