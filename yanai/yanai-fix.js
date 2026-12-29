/* GOR MARKETING — Unified Forms, Mobile Menu & UX Fix for yanai-ins.co.il (2026-12-28) */
(function () {
  'use strict';
  var SB_URL = 'https://flddxrssxeuahcvmnnbx.supabase.co/rest/v1/rpc/submit_yanai_lead';
  var SB_KEY = 'sb_publishable_pRNQtycrZ5YHQcfVQ4TU-w_svKNlIYY';
  var MAIL_URL = '/send-lead.php';

  // 1. Intercept ALL Elementor/static forms -> submit cleanly to Alon's GOR CRM (fixes 404 wp-admin/admin-ajax.php)
  function wireForms() {
    document.querySelectorAll('form').forEach(function (form) {
      if (form.dataset.gorWired) return;
      form.dataset.gorWired = '1';
      form.removeAttribute('action');

      // Fix invalid Elementor phone regex pattern
      form.querySelectorAll('input[pattern]').forEach(function (inp) {
        if (inp.getAttribute('pattern') && inp.getAttribute('pattern').indexOf('*-.') !== -1 || (inp.type === 'tel')) {
          inp.setAttribute('pattern', '[0-9()+\\-\\s]{9,15}');
        }
      });

      // Fix Step 1 validation on multi-step wizard (leave-details.html)
      form.querySelectorAll('.elementor-field-type-next button, button[type="button"]').forEach(function (nb) {
        if ((nb.textContent || '').indexOf('בדוק זכאות') !== -1 || (nb.textContent || '').indexOf('הבא') !== -1) {
          nb.addEventListener('click', function (ev) {
            var step = nb.closest('.elementor-field-type-step, .e-form__step');
            if (!step) return;
            var reqs = step.querySelectorAll('input[required], select[required]');
            for (var i = 0; i < reqs.length; i++) {
              if (!reqs[i].value.trim()) {
                ev.preventDefault();
                ev.stopImmediatePropagation();
                reqs[i].focus();
                reqs[i].style.borderColor = '#ef4444';
                return;
              }
            }
          }, true);
        }
      });

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();

        var nameEl = form.querySelector('input[name*="name"], input[placeholder*="שם"], input[type="text"]');
        var phoneEl = form.querySelector('input[type="tel"], input[placeholder*="טלפון"], input[placeholder*="נייד"], input[name*="phone"], input[name*="tel"]');
        // In legacy Elementor forms, phone input was named form_fields[email] — exclude phoneEl when locating real email field
        var emailEl = null;
        var emailCandidates = form.querySelectorAll('input[type="email"], input[placeholder*="דוא"], input[placeholder*="מייל"], input[name*="email"]');
        for (var ei = 0; ei < emailCandidates.length; ei++) {
          if (emailCandidates[ei] !== phoneEl && emailCandidates[ei] !== nameEl) {
            emailEl = emailCandidates[ei];
            break;
          }
        }
        var msgEl = form.querySelector('textarea, input[name*="message"], input[name*="note"]');

        var name = nameEl ? nameEl.value.trim() : '';
        var phone = phoneEl ? phoneEl.value.trim() : '';
        var email = emailEl ? emailEl.value.trim() : '';

        // Collect any extra wizard fields into notes
        var extras = [];
        form.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="checkbox"]), select, textarea').forEach(function (f) {
          if (f === nameEl || f === phoneEl || f === emailEl) return;
          var v = (f.value || '').trim();
          if (v) extras.push((f.placeholder || f.name || 'פרט') + ': ' + v);
        });
        if (msgEl && msgEl.value.trim()) extras.unshift(msgEl.value.trim());

        var statusEl = form.querySelector('.gor-form-status');
        if (!statusEl) {
          statusEl = document.createElement('div');
          statusEl.className = 'gor-form-status';
          statusEl.style.cssText = 'margin-top:12px;padding:12px 16px;border-radius:10px;font-weight:700;font-size:15px;text-align:center;';
          form.appendChild(statusEl);
        }

        if (name.length < 2 || phone.replace(/[^0-9]/g, '').length < 9) {
          statusEl.style.background = '#fef2f2';
          statusEl.style.color = '#b91c1c';
          statusEl.style.border = '1px solid #fca5a5';
          statusEl.textContent = 'נא להזין שם מלא ומספר טלפון תקין (9–10 ספרות).';
          return;
        }

        var btn = form.querySelector('button[type="submit"], input[type="submit"]');
        var origTxt = btn ? btn.textContent : '';
        if (btn) { btn.disabled = true; btn.textContent = 'שולח פנייה...'; }
        statusEl.style.background = '#eff6ff';
        statusEl.style.color = '#1d4ed8';
        statusEl.style.border = '1px solid #93c5fd';
        statusEl.textContent = 'שולח את הפרטים לאלון חן — ינאי סוכנות לביטוח...';

        try {
          var pagePath = location.pathname.replace(/^\//, '') || 'index.html';
          var notesText = extras.join(' | ');

          // Dual delivery in parallel: immediate email to Alon (Hostinger PHP) + GOR CRM (Supabase RPC)
          var mailPromise = fetch(MAIL_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: name,
              phone: phone,
              email: email,
              notes: notesText,
              page: pagePath
            })
          }).then(function (r) { return r.json().catch(function () { return { ok: false }; }); });

          var crmPromise = fetch(SB_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY },
            body: JSON.stringify({
              p_name: name,
              p_phone: phone,
              p_email: email,
              p_notes: notesText,
              p_page: pagePath
            })
          }).then(function (r) { return r.json().catch(function () { return { ok: false }; }); });

          var results = await Promise.allSettled([mailPromise, crmPromise]);
          var mailRes = results[0].status === 'fulfilled' ? results[0].value : null;
          var crmRes = results[1].status === 'fulfilled' ? results[1].value : null;
          var mailOk = !!(mailRes && mailRes.ok);
          var crmOk = !!(crmRes && crmRes.ok);

          if (!mailOk && !crmOk) throw new Error((crmRes && crmRes.error) || (mailRes && mailRes.error) || 'שגיאת שרת');

          if (window.dataLayer) window.dataLayer.push({ event: 'yanai_form_submit_success', lead_id: (crmRes && crmRes.lead_id) || '', mail_sent: mailOk });
          statusEl.style.background = '#ecfdf5';
          statusEl.style.color = '#065f46';
          statusEl.style.border = '1px solid #6ee7b7';
          statusEl.innerHTML = '✅ הפנייה התקבלה בהצלחה! אלון חן מינאי סוכנות לביטוח יחזור אליך בהקדם.<br><a href="https://wa.me/972506671700?text=' + encodeURIComponent('היי אלון, השארתי עכשיו פרטים באתר ינאי סוכנות לביטוח (' + name + ')') + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:8px;background:#25D366;color:#fff;padding:7px 16px;border-radius:999px;text-decoration:none;font-size:14px;">💬 מעבר מהיר לוואטסאפ</a>';
          form.reset();
        } catch (err) {
          statusEl.style.background = '#fef2f2';
          statusEl.style.color = '#b91c1c';
          statusEl.style.border = '1px solid #fca5a5';
          statusEl.textContent = 'אירעה תקלה זמנית בשליחה — ניתן לפנות ישירות בטלפון 073-7352444 או בוואטסאפ 050-6671700.';
        } finally {
          if (btn) { btn.disabled = false; btn.textContent = origTxt; }
        }
      }, true);
    });
  }

  // 2. Fix broken Elementor mobile hamburger menu (renders clean single icon + real slide-down drawer)
  function wireMobileMenu() {
    var toggles = document.querySelectorAll('.elementor-menu-toggle');
    if (!toggles.length) return;
    var drawer = document.getElementById('gorYanaiMobMenu');
    if (!drawer) {
      drawer = document.createElement('nav');
      drawer.id = 'gorYanaiMobMenu';
      drawer.setAttribute('aria-label', 'תפריט ניווט מובייל');
      drawer.style.cssText = 'display:none;position:fixed;top:64px;right:12px;left:12px;z-index:99999;background:#0f172a;border:1.5px solid #6b46c1;border-radius:16px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,0.45);direction:rtl;';
      var links = [
        ['דף הבית', 'index.html'],
        ['הוזלת ביטוחים', 'cost-reduction.html'],
        ['בדיקת תיק ביטוחי חינם', 'audit.html'],
        ['ביטוח בריאות', 'health-insurance-savings.html'],
        ['ביטוח משכנתא', 'mortgage-insurance.html'],
        ['מגזין ומאמרים', 'blog.html'],
        ['אודות אלון חן', 'about.html'],
        ['צור קשר', 'contact.html'],
        ['השארת פרטים מהירה', 'leave-details.html']
      ];
      drawer.innerHTML = links.map(function (l) {
        return '<a href="' + l[1] + '" style="display:block;padding:11px 12px;color:#f8fafc;text-decoration:none;font-weight:700;font-size:15px;border-bottom:1px solid rgba(255,255,255,0.1);">' + l[0] + '</a>';
      }).join('') + '<a href="tel:0737352444" style="display:block;margin-top:10px;text-align:center;background:#6b46c1;color:#fff;padding:10px;border-radius:999px;font-weight:800;text-decoration:none;">📞 חיוג מהיר: 073-7352444</a>';
      document.body.appendChild(drawer);
    }

    toggles.forEach(function (btn) {
      // Fix double icon (both X and hamburger showing simultaneously)
      var closeIc = btn.querySelector('.elementor-menu-toggle__icon--close, .eicon-close');
      var openIc = btn.querySelector('.elementor-menu-toggle__icon--open, .eicon-menu-bar');
      if (closeIc) closeIc.style.display = 'none';
      if (openIc) openIc.style.display = 'inline-flex';

      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        var isOpen = drawer.style.display === 'block';
        drawer.style.display = isOpen ? 'none' : 'block';
        btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        if (closeIc) closeIc.style.display = isOpen ? 'none' : 'inline-flex';
        if (openIc) openIc.style.display = isOpen ? 'inline-flex' : 'none';
      }, true);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { wireForms(); wireMobileMenu(); });
  } else {
    wireForms();
    wireMobileMenu();
  }
})();
