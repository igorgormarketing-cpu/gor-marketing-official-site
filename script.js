// ==========================================================================
// GOR MARKETING - OFFICIAL CORE INTERACTIVE SCRIPT
// ==========================================================================

function initGorMarketingInteractive() {

    // ========================================================
    // GOR Analytics & Conversion Event Engine (GTM / GA4 / Meta)
    // ========================================================
    window.trackGorEvent = function(eventName, params = {}) {
        const payload = {
            event: eventName,
            page_title: document.title,
            page_location: window.location.href,
            timestamp: new Date().toISOString(),
            ...params
        };

        // 1. Google Tag Manager DataLayer
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(payload);

        // 2. Google Analytics 4 gtag
        if (typeof gtag === 'function') {
            gtag('event', eventName, params);
        }

        // 3. Meta / Facebook Pixel fbq
        if (typeof fbq === 'function') {
            fbq('trackCustom', eventName, params);
        }

        // Console debug in dev
        // console.log('[GOR Analytics]', eventName, payload);
    };

    // Auto-track WhatsApp Clicks
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', () => {
            window.trackGorEvent('whatsapp_lead_click', {
                destination: 'whatsapp',
                button_text: link.innerText.trim().substring(0, 40)
            });
        });
    });

    // Auto-track App Launches & Downloads
    document.querySelectorAll('a[href*="gormarketing.netlify.app"], .btn-app-action').forEach(link => {
        link.addEventListener('click', () => {
            window.trackGorEvent('saas_app_action', {
                target_url: link.getAttribute('href'),
                action_text: link.innerText.trim().substring(0, 40)
            });
        });
    });

    // 1. Reveal Animations on Scroll
    // Scroll reveal optimized to pure CSS (0ms JS overhead)

    // 2. Reviews Carousel Logic
    const track = document.getElementById('review-carousel');
    if (track && track.children.length > 0) {
        const slides = Array.from(track.children);
        let index = 0;

        function moveCarousel() {
            const slideWidth = slides[0].getBoundingClientRect().width + 16;
            index++;
            let visibleItems = 5;
            if (window.innerWidth <= 768) visibleItems = 1;
            else if (window.innerWidth <= 1200) visibleItems = 3;

            if (index > slides.length - visibleItems) {
                index = 0;
            }
            track.style.transform = `translateX(${index * slideWidth}px)`;
        }
        // Interval removed
    }

                // 3. Interactive Target Lead Goal & Marketing Budget Simulator (Realistic Business & Marketing Benchmark Matrix)
    const channelPresets = {
        omnichannel: {
            name: 'מערך 360° משולב (Omnichannel)',
            badge: '🚀 מערך 360° משולב (Omnichannel)',
            icon: 'fa-cubes',
            color: '#00f2fe',
            baseCpl: 85,
            convMultiplier: 1.25,
            aiBoostFactor: 0.35,
            insight: 'האסטרטגיה המובילה של GOR MARKETING: שילוב סינרגטי בין כוונת רכישה מגוגל, חשיפה ברשתות חברתיות, וסגירה מיידית ב-GOR CRM ובסוכני AI.'
        },
        google_ads: {
            name: 'גוגל חיפוש וממומן (Google Ads)',
            badge: '🎯 גוגל חיפוש וממומן (Google Ads)',
            icon: 'fab fa-google',
            color: '#EA4335',
            baseCpl: 110,
            convMultiplier: 1.35,
            aiBoostFactor: 0.30,
            insight: 'פניות בעלות כוונת רכישה גבוהה ביותר ("High Search Intent"). לקוחות שמחפשים פתרון ברגע זה ומגיעים בשלים לשיחת סגירה.'
        },
        google_seo: {
            name: 'קידום אורגני (SEO Top Rank)',
            badge: '📈 קידום אורגני (SEO Top Rank)',
            icon: 'fa-magnifying-glass-chart',
            color: '#34A853',
            baseCpl: 65,
            convMultiplier: 1.20,
            aiBoostFactor: 0.25,
            insight: 'נכס דיגיטלי מניב לאורך זמן. עלות משוקללת נמוכה שממשיכה לייצר פניות איכותיות באופן שוטף ללא תלות בתשלום יומי לקליקים.'
        },
        meta_ads: {
            name: 'מטא (Facebook & Instagram)',
            badge: '📢 קמפיין מטא (Facebook & IG)',
            icon: 'fa-bullhorn',
            color: '#0081FB',
            baseCpl: 75,
            convMultiplier: 0.95,
            aiBoostFactor: 0.40,
            insight: 'טירגוט התנהגותי מדויק ונפח פניות רחב. אידיאלי למיתוג, שירותים מקומיים ומוצרים עם קהל יעד מוגדר.'
        },
        tiktok_ads: {
            name: 'טיקטוק ממומן (TikTok Ads)',
            badge: '📱 טיקטוק ממומן (TikTok Ads)',
            icon: 'fab fa-tiktok',
            color: '#00f2fe',
            baseCpl: 55,
            convMultiplier: 0.85,
            aiBoostFactor: 0.45,
            insight: 'חשיפה ויראלית בווידאו קצר עם עלות חשיפה (CPM) זולה המייצרת נפח פניות גבוה ומהיר.'
        },
        youtube: {
            name: 'פרסום וידאו ביוטיוב (YouTube Ads)',
            badge: '🎬 פרסום וידאו (YouTube Ads)',
            icon: 'fab fa-youtube',
            color: '#FF0000',
            baseCpl: 90,
            convMultiplier: 1.15,
            aiBoostFactor: 0.35,
            insight: 'סרטוני עומק וערך שבונים סמכות מקצועית ואמון עמוק. הלקוחות מגיעים מחוממים ובשלים לעסקאות פרימיום.'
        },
        instagram: {
            name: 'אינסטגרם ומיתוג ויזואלי',
            badge: '✨ אינסטגרם ומיתוג ויזואלי',
            icon: 'fab fa-instagram',
            color: '#E1306C',
            baseCpl: 70,
            convMultiplier: 0.95,
            aiBoostFactor: 0.35,
            insight: 'מיתוג פרימיום ויזואלי המושך לקוחות שמעריכים איכות ומעלה את שווי העסקה הממוצע.'
        },
        native_news: {
            name: 'כתבות תוכן וטאבולה (Native Ads)',
            badge: '📰 תוכן ממומן (Native Ads)',
            icon: 'fa-newspaper',
            color: '#00bcd4',
            baseCpl: 130,
            convMultiplier: 1.10,
            aiBoostFactor: 0.30,
            insight: 'כתבות תוכן מעמיקות באתרי החדשות הגדולים. אידיאלי לעסקאות מורכבות (High-Ticket) ומחקר צרכני מעמיק.'
        },
        whatsapp_retention: {
            name: 'מועדון לקוחות וואטסאפ ושימור',
            badge: '💬 מועדון לקוחות וסוכני AI',
            icon: 'fab fa-whatsapp',
            color: '#25D366',
            baseCpl: 25,
            convMultiplier: 2.20,
            aiBoostFactor: 0.40,
            insight: 'ערוץ הרווחיות המקסימלית: פנייה ללקוחות קיימים עם מעל 95% אחוזי פתיחה וסוכני AI שמבצעים מכירה חוזרת.'
        }
    };

    // Realistic Ticket Scaling Models
    function getDealMultiplier(dealVal) {
        if (dealVal <= 2000) return 0.70;
        if (dealVal <= 4000) return 0.85;
        if (dealVal <= 8000) return 1.00;
        if (dealVal <= 15000) return 1.30;
        if (dealVal <= 30000) return 1.70;
        return 2.10;
    }

    function getDealBaseConversion(dealVal) {
        if (dealVal <= 2000) return 0.14;   // 14%
        if (dealVal <= 4000) return 0.10;   // 10%
        if (dealVal <= 8000) return 0.075;  // 7.5%
        if (dealVal <= 15000) return 0.050; // 5.0%
        if (dealVal <= 30000) return 0.035; // 3.5%
        return 0.025;                       // 2.5%
    }

    // SEO Position Matrix Data
    const seoPosConfig = {
        current: {
            unranked: { label: 'אתר חדש / מיקום 50+', factor: 1.40, timeMin: 5, timeMax: 7, effortText: 'בניית תשתית מקיפה, 8-12 מאמרים וקישורים חזקים' },
            page3_5: { label: 'עמודים 3-5 (21-50)', factor: 1.20, timeMin: 4, timeMax: 6, effortText: 'אופטימיזציית תוכן, שיפור טכני וחיזוק פרופיל קישורים' },
            page2: { label: 'עמוד 2 (11-20)', factor: 1.00, timeMin: 3, timeMax: 4, effortText: 'דחיפת מילות מפתח, שיפור Core Web Vitals וקישורים סמכותיים' },
            page1_bottom: { label: 'תחתית עמוד 1 (7-10)', factor: 0.85, timeMin: 2, timeMax: 3, effortText: 'אופטימיזציית On-Page ממוקדת והרחבת סמכות דומיין' }
        },
        target: {
            top3: { label: '🥇 מקומות 1-3 (פודיום גוגל)', baseCpl: 65, ctr: '~32% (מקומות 1-3)', convMultiplier: 1.35, note: 'כיבוש שלישיית הצמרת של גוגל: מייצר מעל 60% מכלל התנועה והפניות האורגניות בתחום.' },
            top6: { label: '🥈 מקומות 4-6 (עמוד 1 מרכזי)', baseCpl: 75, ctr: '~14% (מקומות 4-6)', convMultiplier: 1.20, note: 'נוכחות יציבה במרכז העמוד הראשון של גוגל עם זרימת לידים שוטפת.' },
            top10: { label: '🥉 מקומות 7-10 (חדירה לעמוד 1)', baseCpl: 90, ctr: '~6% (מקומות 7-10)', convMultiplier: 1.10, note: 'חדירה ראשונית לעמוד התוצאות הראשון של גוגל.' },
            top3_maps: { label: '🗺️ מקומות 1-3 + Google Maps', baseCpl: 55, ctr: '~38% (פודיום + מפות)', convMultiplier: 1.45, note: 'שליטה לוקאלית מלאה: תוצאה אורגנית עליונה יחד עם נוכחות בולטת ב-Google Maps.' }
        }
    };

    // Social Media Growth Config
    const socialGrowthConfig = {
        strategy: {
            hybrid: { label: 'שילוב 8-12 פוסטים + מאיץ ממומן', costPerFollower: 2.5, postText: '8-12 פוסטים/חודש', timeText: '7-14 ימים', note: 'האסטרטגיה המנצחת: שילוב סמכות ומיתוג עם מאיץ ממומן זעיר להשגת עוקבים מדויקים ומהירים.' },
            organic_only: { label: 'אורגני בלבד (ללא מימון)', costPerFollower: 0, postMultiplier: 0.25, timeText: '4-8 שבועות', note: 'פעילות אורגנית טהורה: 20-30 פוסטים/רילס איכותיים לשיתוף בקבוצות וקהילות.' },
            boost_heavy: { label: 'מאיץ ממומן אגרסיבי', costPerFollower: 3.5, postText: '4-6 פוסטים ממוקדים', timeText: '3-7 ימים', note: 'צמיחה מואצת: קמפיין ממומן ממוקד המקפיץ את מספר העוקבים והחשיפה בזמן שיא.' }
        }
    };

    let activeChannelKey = 'omnichannel';

    const targetLeadsInput = document.getElementById('calc-target-leads-input');
    const targetLeadsSlider = document.getElementById('calc-target-leads');
    const titleLeadsDisp = document.getElementById('calc-title-leads-disp');
    const gridLeadsLabel = document.getElementById('calc-grid-leads-label');

    const dealInput = document.getElementById('calc-deal-input');
    const dealSlider = document.getElementById('calc-deal');
    const aiBoostCheckbox = document.getElementById('calc-ai-boost');

    const channelBtns = document.querySelectorAll('.calc-channel-btn');
    const channelBadge = document.getElementById('calc-current-channel-badge');

    // SEO Rank Target Elements
    const seoRankWrapper = document.getElementById('calc-seo-rank-wrapper');
    const seoCurrentPosSelect = document.getElementById('calc-seo-current-pos');
    const seoTargetPosSelect = document.getElementById('calc-seo-target-pos');
    const seoCtrValDisp = document.getElementById('calc-seo-ctr-val');
    const seoTimelineValDisp = document.getElementById('calc-seo-timeline-val');
    const seoEffortValDisp = document.getElementById('calc-seo-effort-val');

    // Social Media Growth Elements
    const socialGrowthWrapper = document.getElementById('calc-social-growth-wrapper');
    const socialFollowersTargetSelect = document.getElementById('calc-social-followers-target');
    const socialStrategySelect = document.getElementById('calc-social-strategy');
    const socialPostsValDisp = document.getElementById('calc-social-posts-val');
    const socialBoostValDisp = document.getElementById('calc-social-boost-val');
    const socialTimeValDisp = document.getElementById('calc-social-time-val');

    // Quick preset pills
    const leadPills = document.querySelectorAll('#calc-lead-pills .calc-pill');
    const dealPills = document.querySelectorAll('#calc-deal-pills .calc-pill');

    // Results elements
    const resRequiredBudget = document.getElementById('calc-res-required-budget');
    const resCplBadge = document.getElementById('calc-res-cpl-badge');
    const resRevenue = document.getElementById('calc-res-revenue');
    const resDeals = document.getElementById('calc-res-deals');
    const resRoas = document.getElementById('calc-res-roas');
    const resTimeSaved = document.getElementById('calc-res-time');
    const resProfit = document.getElementById('calc-res-profit');
    const resInsight = document.getElementById('calc-res-insight');
    const calcCtaBtn = document.getElementById('calc-cta-btn');
    const reversePlatformsGrid = document.getElementById('calc-reverse-platforms-grid');

    function applyChannel(channelKey) {
        if (!channelPresets[channelKey]) channelKey = 'omnichannel';
        activeChannelKey = channelKey;

        channelBtns.forEach(btn => {
            if (btn.getAttribute('data-channel') === channelKey) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        const preset = channelPresets[channelKey];
        if (channelBadge) {
            channelBadge.innerHTML = '<span style="color: ' + preset.color + ';"><i class="' + (preset.icon.includes('fa-') ? (preset.icon.startsWith('fab') ? preset.icon : 'fas ' + preset.icon) : 'fas fa-check') + '"></i> ' + preset.badge + '</span>';
        }

        // Show/hide sub-config panels
        if (seoRankWrapper) {
            seoRankWrapper.style.display = (channelKey === 'google_seo') ? 'block' : 'none';
        }
        if (socialGrowthWrapper) {
            socialGrowthWrapper.style.display = (channelKey === 'meta_ads' || channelKey === 'tiktok_ads' || channelKey === 'instagram') ? 'block' : 'none';
        }

        updateCalculator();
    }

    function renderReversePlatformCards(targetLeads, dealVal, isAiBoost) {
        if (!reversePlatformsGrid) return;
        let html = '';
        const dealMult = getDealMultiplier(dealVal);
        const baseTicketConv = getDealBaseConversion(dealVal);

        Object.keys(channelPresets).forEach(key => {
            const p = channelPresets[key];
            let baseCplVal = p.baseCpl;
            
            if (key === 'google_seo' && seoTargetPosSelect && seoPosConfig.target[seoTargetPosSelect.value]) {
                baseCplVal = seoPosConfig.target[seoTargetPosSelect.value].baseCpl;
            }

            const rawCpl = Math.round(baseCplVal * dealMult);
            const effCpl = isAiBoost ? Math.round(rawCpl * 0.85) : rawCpl;
            const reqBudget = Math.round(targetLeads * effCpl);

            const chConv = baseTicketConv * (p.convMultiplier || 1.0);
            const effConv = chConv * (isAiBoost ? (1 + (p.aiBoostFactor || 0.35)) : 1.0);
            const deals = Math.max(1, Math.round(targetLeads * effConv));
            const isSelected = key === activeChannelKey ? 'selected' : '';

            html += '<div class="calc-platform-cost-card ' + isSelected + '" onclick="window.selectReversePlatform(\'' + key + '\')">' +
                    '<div class="calc-platform-header"><i class="' + (p.icon.includes('fa-') ? (p.icon.startsWith('fab') ? p.icon : 'fas ' + p.icon) : 'fas fa-check') + '" style="color: ' + p.color + '"></i> ' + p.name + '</div>' +
                    '<div class="calc-platform-budget-val">₪' + reqBudget.toLocaleString('he-IL') + '</div>' +
                    '<div class="calc-platform-cpl-label">~₪' + effCpl + ' לליד (' + deals + ' עסקאות)</div>' +
                    '</div>';
        });
        reversePlatformsGrid.innerHTML = html;
    }

    window.selectReversePlatform = function(key) {
        applyChannel(key);
    };

    function updateCalculator() {
        const preset = channelPresets[activeChannelKey] || channelPresets.omnichannel;
        const targetLeads = targetLeadsInput ? Math.max(1, parseInt(targetLeadsInput.value, 10) || 1) : (targetLeadsSlider ? parseInt(targetLeadsSlider.value, 10) : 100);
        const dealVal = dealInput ? Math.max(100, parseInt(dealInput.value, 10) || 100) : (dealSlider ? parseInt(dealSlider.value, 10) : 6000);
        const isAiBoost = aiBoostCheckbox ? aiBoostCheckbox.checked : true;

        if (titleLeadsDisp) titleLeadsDisp.textContent = targetLeads.toLocaleString('he-IL');
        if (gridLeadsLabel) gridLeadsLabel.textContent = targetLeads.toLocaleString('he-IL') + ' לידים';

        // 1. Dynamic Deal Scaling & Base CPL
        const dealMult = getDealMultiplier(dealVal);
        let baseCpl = preset.baseCpl;
        let channelConvMultiplier = preset.convMultiplier || 1.0;
        let channelInsight = preset.insight;

        // SEO Custom Rank Calculation
        let seoCurInfo = null;
        let seoTgtInfo = null;
        if (activeChannelKey === 'google_seo' || activeChannelKey === 'omnichannel') {
            const curPosKey = seoCurrentPosSelect ? seoCurrentPosSelect.value : 'page2';
            const tgtPosKey = seoTargetPosSelect ? seoTargetPosSelect.value : 'top3';
            seoCurInfo = seoPosConfig.current[curPosKey] || seoPosConfig.current.page2;
            seoTgtInfo = seoPosConfig.target[tgtPosKey] || seoPosConfig.target.top3;

            if (activeChannelKey === 'google_seo') {
                baseCpl = Math.round(seoTgtInfo.baseCpl * seoCurInfo.factor);
                channelConvMultiplier = seoTgtInfo.convMultiplier;
                channelInsight = 'יעד מיקום ' + seoTgtInfo.label + ': ' + seoTgtInfo.note;
            }

            if (seoCtrValDisp) seoCtrValDisp.textContent = seoTgtInfo.ctr;
            if (seoTimelineValDisp) seoTimelineValDisp.textContent = seoCurInfo.timeMin + '-' + seoCurInfo.timeMax + ' חודשים';
            if (seoEffortValDisp) seoEffortValDisp.textContent = seoCurInfo.effortText;
        }

        // Social Media Custom Growth Calculation
        let socialTargetVal = 100;
        let socialStratInfo = null;
        if (activeChannelKey === 'meta_ads' || activeChannelKey === 'tiktok_ads' || activeChannelKey === 'instagram') {
            socialTargetVal = socialFollowersTargetSelect ? parseInt(socialFollowersTargetSelect.value, 10) : 100;
            const stratKey = socialStrategySelect ? socialStrategySelect.value : 'hybrid';
            socialStratInfo = socialGrowthConfig.strategy[stratKey] || socialGrowthConfig.strategy.hybrid;

            const boostBudget = Math.round(socialTargetVal * socialStratInfo.costPerFollower);
            const postsDisplay = stratKey === 'organic_only' ? Math.max(15, Math.round(socialTargetVal * 0.22)) + ' פוסטים/רילס' : (socialStratInfo.postText || '8-12 פוסטים');

            if (socialPostsValDisp) socialPostsValDisp.textContent = postsDisplay;
            if (socialBoostValDisp) socialBoostValDisp.textContent = boostBudget > 0 ? '~₪' + boostBudget.toLocaleString('he-IL') : '₪0 (אורגני)';
            if (socialTimeValDisp) socialTimeValDisp.textContent = socialStratInfo.timeText;

            channelInsight = 'יעד ' + socialTargetVal + ' עוקבים: ' + socialStratInfo.note;
        }

        // Dynamic CPL and Media Budget
        const rawCpl = Math.round(baseCpl * dealMult);
        const effCpl = isAiBoost ? Math.round(rawCpl * 0.85) : rawCpl;
        const requiredBudget = Math.round(targetLeads * effCpl);

        // 2. Realistic Deals, Revenue, ROAS & Profit Contribution
        const baseTicketConv = getDealBaseConversion(dealVal);
        const channelConv = baseTicketConv * channelConvMultiplier;
        const effectiveConvRate = channelConv * (isAiBoost ? (1 + (preset.aiBoostFactor || 0.35)) : 1.0);
        const estimatedDeals = Math.max(1, Math.round(targetLeads * effectiveConvRate));
        const estimatedRevenue = estimatedDeals * dealVal;
        const roas = requiredBudget > 0 ? Math.round((estimatedRevenue / requiredBudget) * 100) : 0;
        
        // Realistic Profit Calculation: assuming 50% average gross margin before marketing
        const grossProfitBeforeMktg = estimatedRevenue * 0.50;
        const netProfit = Math.max(0, Math.round(grossProfitBeforeMktg - requiredBudget));
        const timeSavedHours = Math.round(targetLeads * (isAiBoost ? 0.6 : 0.2) + estimatedDeals * (isAiBoost ? 1.5 : 0.5));

        // 3. Update DOM
        if (resRequiredBudget) resRequiredBudget.textContent = '₪' + requiredBudget.toLocaleString('he-IL');
        if (resCplBadge) {
            const aiSaveText = isAiBoost ? ' (כולל חיסכון של 15% במאיץ AI)' : '';
            resCplBadge.innerHTML = 'לפי עלות ממוצעת של <strong style="color: #fff;">₪' + effCpl + '</strong> לפנייה בערוץ הנבחר' + aiSaveText;
        }

        if (resRevenue) resRevenue.textContent = '₪' + estimatedRevenue.toLocaleString('he-IL');
        if (resDeals) resDeals.textContent = estimatedDeals.toLocaleString('he-IL') + ' עסקאות (' + (effectiveConvRate * 100).toFixed(1) + '% סגירה משוערת)';
        if (resRoas) resRoas.textContent = roas.toLocaleString('he-IL') + '% (פי ' + (roas / 100).toFixed(1) + ')';
        if (resTimeSaved) resTimeSaved.textContent = timeSavedHours + ' שעות/חודש';
        if (resProfit) resProfit.textContent = '₪' + netProfit.toLocaleString('he-IL');
        if (resInsight) resInsight.textContent = channelInsight;

        // 4. Render Cross-Channel Comparison Grid
        renderReversePlatformCards(targetLeads, dealVal, isAiBoost);

        // 5. Update WhatsApp CTA
        if (calcCtaBtn) {
            const aiText = isAiBoost ? 'כולל מאיץ AI ו-GOR CRM' : 'ללא מאיץ AI';
            let extraDetail = '';
            if (activeChannelKey === 'google_seo' && seoCurInfo && seoTgtInfo) {
                extraDetail = '\n🎯 מיקום נוכחי: ' + seoCurInfo.label + ' ➡️ יעד מבוקש: ' + seoTgtInfo.label + ' (' + seoTgtInfo.ctr + ')';
            } else if ((activeChannelKey === 'meta_ads' || activeChannelKey === 'tiktok_ads' || activeChannelKey === 'instagram') && socialStratInfo) {
                extraDetail = '\n👥 יעד עוקבים: ' + socialTargetVal + ' עוקבים (' + socialStratInfo.label + ')';
            }

            const msgLines = [
                'היי איגור, ביצעתי תחזית במחשבון הלידים של GOR MARKETING:',
                '🎯 יעד מבוקש: ' + targetLeads.toLocaleString('he-IL') + ' פניות/לידים בחודש',
                '💎 שווי עסקה ממוצע: ₪' + dealVal.toLocaleString('he-IL'),
                '🌐 ערוץ שיווק: ' + preset.name + ' (' + aiText + ')' + extraDetail,
                '💰 תקציב פרסום משוער: ₪' + requiredBudget.toLocaleString('he-IL') + ' (~₪' + effCpl + ' לליד)',
                '🤝 צפי סגירת עסקאות: ' + estimatedDeals + ' עסקאות (' + (effectiveConvRate * 100).toFixed(1) + '% סגירה)',
                '📈 צפי מחזור הכנסות: ₪' + estimatedRevenue.toLocaleString('he-IL') + ' (ROAS ' + roas.toLocaleString('he-IL') + '%)',
                '💎 צפי תרומה לרווח: ₪' + netProfit.toLocaleString('he-IL'),
                'אשמח שנתאם שיחה לבניית תוכנית עבודה מנצחת!'
            ];
            calcCtaBtn.href = 'https://wa.me/972525155598?text=' + encodeURIComponent(msgLines.join('\n'));
        }

        if (window.trackGorEvent) {
            window.trackGorEvent('roi_target_leads_calculated', { targetLeads: targetLeads, channel: activeChannelKey, budget: requiredBudget });
        }
    }

    // Event Listeners for Target Leads
    if (targetLeadsInput && targetLeadsSlider) {
        targetLeadsInput.addEventListener('input', () => {
            const val = parseInt(targetLeadsInput.value, 10) || 5;
            targetLeadsSlider.value = Math.min(1000, Math.max(5, val));
            updateActiveLeadPill(val);
            updateCalculator();
        });
        targetLeadsSlider.addEventListener('input', () => {
            targetLeadsInput.value = targetLeadsSlider.value;
            updateActiveLeadPill(parseInt(targetLeadsSlider.value, 10));
            updateCalculator();
        });
    }

    // Event Listeners for Deal Value
    if (dealInput && dealSlider) {
        dealInput.addEventListener('input', () => {
            const val = parseInt(dealInput.value, 10) || 500;
            dealSlider.value = Math.min(50000, Math.max(500, val));
            updateActiveDealPill(val);
            updateCalculator();
        });
        dealSlider.addEventListener('input', () => {
            dealInput.value = dealSlider.value;
            updateActiveDealPill(parseInt(dealSlider.value, 10));
            updateCalculator();
        });
    }

    if (seoCurrentPosSelect) seoCurrentPosSelect.addEventListener('change', updateCalculator);
    if (seoTargetPosSelect) seoTargetPosSelect.addEventListener('change', updateCalculator);

    if (socialFollowersTargetSelect) socialFollowersTargetSelect.addEventListener('change', updateCalculator);
    if (socialStrategySelect) socialStrategySelect.addEventListener('change', updateCalculator);

    function updateActiveLeadPill(val) {
        leadPills.forEach(p => {
            if (parseInt(p.getAttribute('data-val'), 10) === val) {
                p.classList.add('active');
            } else {
                p.classList.remove('active');
            }
        });
    }

    function updateActiveDealPill(val) {
        dealPills.forEach(p => {
            if (parseInt(p.getAttribute('data-deal'), 10) === val) {
                p.classList.add('active');
            } else {
                p.classList.remove('active');
            }
        });
    }

    leadPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const val = parseInt(pill.getAttribute('data-val'), 10);
            if (targetLeadsInput) targetLeadsInput.value = val;
            if (targetLeadsSlider) targetLeadsSlider.value = Math.min(1000, val);
            updateActiveLeadPill(val);
            updateCalculator();
        });
    });

    dealPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const val = parseInt(pill.getAttribute('data-deal'), 10);
            if (dealInput) dealInput.value = val;
            if (dealSlider) dealSlider.value = Math.min(50000, val);
            updateActiveDealPill(val);
            updateCalculator();
        });
    });

    if (aiBoostCheckbox) {
        aiBoostCheckbox.addEventListener('change', updateCalculator);
    }

    channelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const channelKey = btn.getAttribute('data-channel');
            applyChannel(channelKey);
        });
    });

    // Initialize Calculator
    applyChannel('omnichannel');

    // 4. Case Studies Category Filter Logic
    const filterBtns = document.querySelectorAll('.case-filter-btn');
    const caseCards = document.querySelectorAll('.case-study-card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');
                caseCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 5. Smart Lead Form Engine
    const leadForm = document.getElementById('gor-lead-form');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Security: Anti-Spam Honeypot Verification
            const hpField = document.getElementById('form-website-hp');
            if (hpField && hpField.value) {
                console.warn('[Security Guard] Spam bot submission rejected.');
                return;
            }

            // Security: HTML & XSS Sanitization
            function sanitize(str) {
                if (typeof str !== 'string') return '';
                return str.replace(/[&<>"']/g, function(m) {
                    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
                }).trim();
            }

            const name = sanitize(document.getElementById('form-name')?.value || '');
            const phone = sanitize(document.getElementById('form-phone')?.value || '');
            const service = sanitize(document.getElementById('form-service')?.value || '');
            const msg = sanitize(document.getElementById('form-msg')?.value || '');

            // Save lead to local storage backup
            try {
                const storedLeads = JSON.parse(localStorage.getItem('gor_leads_backup') || '[]');
                storedLeads.push({ name, phone, service, msg, date: new Date().toISOString() });
                localStorage.setItem('gor_leads_backup', JSON.stringify(storedLeads));
            } catch (err) {
                console.error('Storage error', err);
            }

            // Send lead to GOR CRM (Supabase Edge Function submit-lead). WhatsApp flow below is unchanged.
            try {
                fetch('https://flddxrssxeuahcvmnnbx.supabase.co/functions/v1/submit-lead', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    keepalive: true,
                    body: JSON.stringify({
                        name: name,
                        phone: phone,
                        service: service,
                        message: msg,
                        website_hp: (document.getElementById('form-website-hp') || {}).value || ''
                    })
                }).catch(function (err) { console.warn('[GOR] lead->CRM failed', err); });
            } catch (err) { console.warn('[GOR] lead->CRM failed', err); }

            // Visual feedback
            const submitBtn = leadForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                const originalHtml = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> הפנייה התקבלה! פותח וואטסאפ...';
                submitBtn.style.background = 'linear-gradient(135deg, #00ff88, #00b0ff)';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.innerHTML = originalHtml;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 4000);
            }

            window.trackGorEvent('lead_form_submit', { service: service, name: name });
            const formattedMsg = `היי איגור, השארתי פנייה באתר GOR MARKETING:\n👤 שם מלא: ${name}\n📞 טלפון: ${phone}\n🛠️ שירות מבוקש: ${service}\n📝 פירוט: ${msg ? msg : 'ללא הודעה נוספת'}`;
            window.open(`https://wa.me/972525155598?text=${encodeURIComponent(formattedMsg)}`, '_blank');
        });
    }

        // 6. Intelligent Proactive GOR-Bot AI Concierge Engine
    const botTrigger = document.getElementById('gor-bot-trigger');
    const botModal = document.getElementById('gor-bot-modal');
    const botClose = document.getElementById('gor-bot-close');
    const botBody = document.getElementById('gor-bot-body');
    const botInput = document.getElementById('gor-bot-input');
    const botSendBtn = document.getElementById('gor-bot-send-btn');

    window.toggleGorBot = toggleBotModal;
    function toggleBotModal(open) {
        if (!botModal) return;
        if (open === undefined) {
            botModal.classList.toggle('active');
        } else if (open) {
            botModal.classList.add('active');
        } else {
            botModal.classList.remove('active');
        }
        const bubble = document.getElementById('gor-bot-bubble');
        if (bubble) bubble.classList.remove('show');
        if (botModal.classList.contains('active') && botInput) {
            setTimeout(() => botInput.focus(), 200);
        }
    }

    /* botTrigger handled in unified init */
    /* botClose handled in unified init */

    setTimeout(() => {
        if (!botModal || botModal.classList.contains('active')) return;
        let bubble = document.getElementById('gor-bot-bubble');
        if (!bubble) {
            bubble = document.createElement('div');
            bubble.id = 'gor-bot-bubble';
            bubble.className = 'gor-bot-proactive-bubble';
            bubble.innerHTML = '<span style="font-size: 1.2rem;">👋</span><div><strong>היי! יש לך שאלה?</strong><br><span style="color: var(--text-muted); font-size: 0.78rem;">אני כאן לעזור לך להגדיל מכירות בלייב.</span></div>';
            bubble.addEventListener('click', () => toggleBotModal(true));
            document.body.appendChild(bubble);
        }
        bubble.classList.add('show');
        setTimeout(() => bubble && bubble.classList.remove('show'), 12000);
    }, 8000);

    const knowledgeBase = [
        {
            keywords: ['מחיר', 'עלות', 'מחירון', 'כמה עולה', 'אפיון', 'פגישה', 'תשלום', 'זום'],
            text: 'פגישת אפיון אסטרטגית אישית עם איגור (פרונטלית או ב-Zoom) עולה <strong>150 ₪ + מע"מ</strong>. לאחר הפגישה נבנה תוכנית מותאמת בדיוק לתקציב וליעדי העסק שלך.',
            wa: 'היי איגור, אשמח לתאם פגישת אפיון אסטרטגית אישית (150 ש"ח + מע"מ).',
            btnText: 'תאם פגישת אפיון בוואטסאפ',
            btnIcon: 'fa-calendar-check',
            btnClass: 'btn-gold',
            btnHref: 'https://wa.me/972525155598?text=%D7%94%D7%99%D7%99%20%D7%90%D7%99%D7%92%D7%95%D7%A8%2C%20%D7%90%D7%A0%D7%99%20%D7%A8%D7%95%D7%A6%D7%94%20%D7%9C%D7%AA%D7%90%D7%9D%20%D7%A4%D7%92%D7%99%D7%A9%D7%AA%20%D7%90%D7%A4%D7%99%D7%95%D7%9F%20%D7%95%D7%99%D7%99%D7%A2%D7%95%D7%A5%20%D7%90%D7%99%D7%A9%D7%99%D7%AA%20(150%20%D7%A9%D7%97)'
        },
        {
            keywords: ['crm', 'סי אר אם', 'לידים', 'אוטומציה', 'בוט', 'מערכת'],
            text: '<strong>GOR CRM</strong> היא מערכת מתקדמת לניהול לידים, אוטומציית מענה תוך 60 שניות, חיבור לסוכני AI ומקסום יחס סגירה לעסקים.',
            wa: 'היי איגור, אשמח לקבל פרטים ודמו על מערכת GOR CRM.',
            btnText: 'כניסה ל-GOR CRM / פתיחת דמו',
            btnIcon: 'fa-crown',
            btnClass: 'btn-emerald',
            btnHref: 'https://gormarketing.netlify.app/'
        },
        {
            keywords: ['roi', 'מחשבון', 'תקציב', 'תחזית', 'כדאיות', 'חישוב'],
            text: 'מחשבון ה-ROI הרב-ערוצי שלנו מאפשר לך לחשב צפי הכנסות, עסקאות ו-ROAS עבור 8 ערוצי שיווק שונים.',
            wa: 'היי איגור, ביצעתי תחזית במחשבון ה-ROI ואשמח לתוכנית פעולה.',
            btnText: 'מעבר למחשבון ה-ROI באתר',
            btnIcon: 'fa-calculator',
            btnClass: 'btn-gold',
            btnHref: 'index.html#roi-calculator',
            isAnchor: true
        },
        {
            keywords: ['גוגל', 'קידום', 'seo', 'ppc', 'ממומן', 'אורגני', 'פרסום בגוגל'],
            text: 'אנחנו מנהלים קמפיינים בגוגל ממומן (Google Ads) וקידום אורגני (SEO) ששמים את העסק שלך במקום הראשון ומביאים לקוחות בכוונת רכישה מיידית.',
            wa: 'היי איגור, אני רוצה לקבל הצעה לפרסום וקידום בגוגל.'
        },
        {
            keywords: ['פייסבוק', 'אינסטגרם', 'מטא', 'טיקטוק', 'סושיאל', 'רילס'],
            text: 'קמפיינים ממומנים במטא (פייסבוק ואינסטגרם) עם קריאייטיב ממיר, פילוח קהלים מדויק ומשפכי מכירה (Funnels) שמייצרים לידים איכותיים.',
            wa: 'היי איגור, אשמח להצעה לקמפיין פייסבוק/אינסטגרם ממיר.'
        },
        {
            keywords: ['אפליקציה', 'אפליקציות', 'תוכנה', 'saas', 'פיתוח', 'קוד', 'אתר', 'חנות'],
            text: 'צוות הפיתוח של GOR בונה מערכות SaaS, חנויות איקומרס מורכבות ואפליקציות מותאמות אישית עם דגש על ביצועים ואבטחה.',
            wa: 'היי איגור, אני רוצה לפתח אפליקציה / אתר מותאם אישית.',
            btnText: 'צפייה בפורטפוליו האפליקציות',
            btnIcon: 'fa-laptop-code',
            btnClass: 'btn-cyan',
            btnHref: 'apps.html',
            isAnchor: true
        },
        {
            keywords: ['קבלנים', 'contech', 'am building', 'בנייה', 'שיפוצים'],
            text: 'פלטפורמת <strong>הקבלנים (AM BUILDING)</strong> היא מערכת ConTech חדשנית לחיבור ישיר בין קבלנים, יזמים ואנשי מקצוע מובילים.',
            wa: 'היי איגור, אשמח לפרטים על פלטפורמת הקבלנים ConTech.',
            btnText: 'מעבר לעמוד הקבלנים',
            btnIcon: 'fa-hard-hat',
            btnClass: 'btn-gold',
            btnHref: 'hakablanim.html',
            isAnchor: true
        },
        {
            keywords: ['איגור', 'טלפון', 'נייד', 'וואטסאפ', 'דואל', 'מייל', 'קשר', 'ליצור קשר'],
            text: 'איגור גורלקין זמין ישירות בטלפון <strong>052-515-5598</strong>, בדוא"ל <strong>gmarketingsupp@gmail.com</strong> או ישירות בוואטסאפ!',
            wa: 'היי איגור, הגעתי מסוכן ה-AI באתר ואשמח לשוחח איתך.',
            btnText: 'שלח הודעה ישירה לאיגור',
            btnIcon: 'fa-whatsapp',
            btnClass: 'btn-gold',
            btnHref: 'https://wa.me/972525155598?text=%D7%94%D7%99%D7%99%20%D7%90%D7%99%D7%92%D7%95%D7%A8%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%9E%D7%A1%D7%95%D7%9B%D7%9F%20GOR%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%93%D7%91%D7%A8%20%D7%90%D7%99%D7%AA%D7%9A'
        }
    ];

    function renderBotResponse(responseText, waMsg, ctaObj) {
        if (!botBody) return;
        const typingDiv = document.createElement('div');
        typingDiv.className = 'gor-msg bot';
        typingDiv.innerHTML = '<div class="gor-typing-dots"><div class="gor-typing-dot"></div><div class="gor-typing-dot"></div><div class="gor-typing-dot"></div></div>';
        botBody.appendChild(typingDiv);
        botBody.scrollTop = botBody.scrollHeight;

        setTimeout(() => {
            typingDiv.remove();
            const msgDiv = document.createElement('div');
            msgDiv.className = 'gor-msg bot';

            let ctaHtml = '';
            if (ctaObj && ctaObj.btnHref) {
                const target = ctaObj.isAnchor ? '' : 'target="_blank" rel="noopener noreferrer"';
                ctaHtml = '<div style="margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap;">' +
                          '<a href="' + ctaObj.btnHref + '" ' + target + ' class="' + (ctaObj.btnClass || 'btn-gold') + '" style="padding: 6px 14px; font-size: 0.8rem; text-decoration: none; border-radius: 8px; display: inline-flex; align-items: center; gap: 6px;">' +
                          '<i class="fas ' + (ctaObj.btnIcon || 'fa-arrow-left') + '"></i> ' + ctaObj.btnText +
                          '</a>' +
                          '</div>';
            } else if (waMsg) {
                ctaHtml = '<div style="margin-top: 10px;">' +
                          '<a href="https://wa.me/972525155598?text=' + encodeURIComponent(waMsg) + '" target="_blank" class="btn-gold" style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; font-size: 0.8rem; text-decoration: none; border-radius: 8px;">' +
                          '<i class="fab fa-whatsapp"></i> המשך שיחה ישירה עם איגור' +
                          '</a>' +
                          '</div>';
            }

            msgDiv.innerHTML = responseText + ctaHtml;
            botBody.appendChild(msgDiv);
            botBody.scrollTop = botBody.scrollHeight;
        }, 450);
    }

    function handleUserMessage(queryText) {
        if (!queryText || !queryText.trim() || !botBody) return;
        const q = queryText.trim();

        const userDiv = document.createElement('div');
        userDiv.className = 'gor-msg user';
        userDiv.textContent = q;
        botBody.appendChild(userDiv);
        botBody.scrollTop = botBody.scrollHeight;
        if (botInput) botInput.value = '';

        const lowerQ = q.toLowerCase();
        let matched = null;
        for (const item of knowledgeBase) {
            if (item.keywords.some(k => lowerQ.includes(k))) {
                matched = item;
                break;
            }
        }

        if (matched) {
            renderBotResponse(matched.text, matched.wa, matched);
        } else {
            const fallbackText = 'היוצר שלי יוכל לענות לך על השאלה הזו הכי טוב ומדויק.<br>מעביר אותך להתכתבות בוואטסאפ איתו:';
            const fallbackWa = 'היי איגור, הגעתי מסוכן GOR באתר ויש לי שאלה בנושא: ' + q;
            renderBotResponse(fallbackText, fallbackWa, null);
        }
    }

    if (botSendBtn && botInput) {
        botSendBtn.addEventListener('click', () => handleUserMessage(botInput.value));
        botInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleUserMessage(botInput.value);
            }
        });
    }

    window.askGorBot = function(topic) {
        if (topic === 'services') {
            renderBotResponse('<strong>GOR MARKETING</strong> מספקת מעטפת שיווק 360° הכוללת: פרסום בגוגל וברשתות החברתיות, פיתוח אפליקציות ו-SaaS, סוכני AI ואוטומציות מתקדמות.', 'היי איגור, אשמח לשמוע על חבילת שיווק 360°.');
        } else if (topic === 'pricing') {
            renderBotResponse('פגישת אפיון אסטרטגית אישית עם איגור (פרונטלית או ב-Zoom) עולה <strong>150 ₪ + מע"מ</strong>. לאחר הפגישה נבנה תוכנית מותאמת לתקציב שלך.', 'היי איגור, אני רוצה לתאם פגישת אפיון (150 ש"ח + מע"מ).');
        } else if (topic === 'crm') {
            renderBotResponse('<strong>GOR CRM</strong> היא מערכת ניהול לידים ואוטומציה המבצעת מענה תוך 60 שניות ומקפיצה את אחוזי הסגירה בעסק.', 'היי איגור, אשמח לפרטים על מערכת GOR CRM.');
        } else if (topic === 'apps') {
            renderBotResponse('אנחנו מפתחים מערכות SaaS ואפליקציות מותאמות: <strong>TWIN PropTech</strong> לניהול בניינים, <strong>AM BUILDING</strong> לניהול בנייה ו-ConTech, וחנויות איקומרס.', 'היי איגור, מעניין אותי לפתח מערכת / אפליקציה מותאמת.');
        }
    };
}


/* Interactive Quote & Package Builder Logic */
(function initQuoteBuilder() {
    const grid = document.getElementById('quote-services-grid');
    if (!grid) return;

    const checkboxes = grid.querySelectorAll('.quote-checkbox');
    const totalMonthlyEl = document.getElementById('quote-total-monthly');
    const totalOnetimeEl = document.getElementById('quote-total-onetime');
    const onetimeContainer = document.getElementById('quote-total-onetime-container');
    const discountBadge = document.getElementById('quote-discount-badge');
    const selectedCountEl = document.getElementById('quote-selected-count');
    const whatsappBtn = document.getElementById('quote-whatsapp-btn');
    const gmailBtn = document.getElementById('quote-gmail-btn');

    function calculateQuote() {
        let monthlyTotal = 0;
        let onetimeTotal = 0;
        let selectedServices = [];
        let monthlyCount = 0;

        checkboxes.forEach(cb => {
            const card = cb.closest('.quote-service-card');
            if (cb.checked) {
                const price = parseFloat(cb.getAttribute('data-price')) || 0;
                const type = cb.getAttribute('data-type');
                const name = cb.getAttribute('data-service');

                selectedServices.push({ name, price, type });

                if (type === 'monthly') {
                    monthlyTotal += price;
                    monthlyCount++;
                } else {
                    onetimeTotal += price;
                }

                if (card) card.style.borderColor = 'var(--gold-bright)';
            } else {
                if (card) card.style.borderColor = 'rgba(255,255,255,0.08)';
            }
        });

        // Apply discount if 2 or more monthly services selected
        let discountRate = 0;
        if (monthlyCount >= 3) {
            discountRate = 0.15; // 15% discount
            discountBadge.textContent = '15% הנחת חבילה מוחלת!';
            discountBadge.style.display = 'inline-block';
        } else if (monthlyCount === 2) {
            discountRate = 0.10; // 10% discount
            discountBadge.textContent = '10% הנחת חבילה מוחלת!';
            discountBadge.style.display = 'inline-block';
        } else {
            discountBadge.style.display = 'none';
        }

        const discountedMonthly = Math.round(monthlyTotal * (1 - discountRate));

        totalMonthlyEl.innerHTML = '₪' + discountedMonthly.toLocaleString() + ' <span style="font-size: 0.95rem; color: #94a3b8; font-weight: 400;">/ חודש</span>';
        selectedCountEl.textContent = 'נבחרו ' + selectedServices.length + ' שירותים מותאמים';

        if (onetimeTotal > 0) {
            onetimeContainer.style.display = 'block';
            totalOnetimeEl.textContent = '₪' + onetimeTotal.toLocaleString();
        } else {
            onetimeContainer.style.display = 'none';
        }

        // WhatsApp trigger
        whatsappBtn.onclick = function() {
            let msg = 'היי איגור, הרכבתי חבילת שיווק מותאמת באתר GOR MARKETING:%0A%0A';
            selectedServices.forEach((s, idx) => {
                msg += (idx + 1) + '. ' + s.name + ' (₪' + s.price.toLocaleString() + ')%0A';
            });
            if (discountRate > 0) {
                msg += '%0A🎁 הנחת חבילה: ' + (discountRate * 100) + '%%0A';
            }
            msg += '💰 סה"כ חודשי משוער: ₪' + discountedMonthly.toLocaleString() + '%0A';
            if (onetimeTotal > 0) {
                msg += '⚡ הקמה חד-פעמית: ₪' + onetimeTotal.toLocaleString() + '%0A';
            }
            msg += '%0Aאשמח לקבוע פגישת אפיון ולסגור את החבילה!';
            window.open('https://wa.me/972525155598?text=' + msg, '_blank');
        };

                // Gmail trigger
        gmailBtn.onclick = function() {
            let body = 'היי איגור,\n\nהרכבתי חבילת שיווק באתר GOR MARKETING:\n\n';
            selectedServices.forEach((s, idx) => {
                body += (idx + 1) + '. ' + s.name + ' (₪' + s.price.toLocaleString() + ')\n';
            });
            body += '\nסה"כ חודשי משוער: ₪' + discountedMonthly.toLocaleString() + '\n';
            if (onetimeTotal > 0) body += 'הקמה חד-פעמית: ₪' + onetimeTotal.toLocaleString() + '\n';
            body += '\nאשמח לתאם פגישת אפיון ביומן.\nשם:\nטלפון:\nשם העסק:';
            const url = 'mailto:gmarketingsupp@gmail.com?subject=' + encodeURIComponent('הצעת מחיר מותאמת מחשבון GOR MARKETING') + '&body=' + encodeURIComponent(body);
            window.location.href = url;
        };
    }

    checkboxes.forEach(cb => cb.addEventListener('change', calculateQuote));
    calculateQuote();
})();



// ==========================================================================
// GOR CRM - UNIVERSAL AUTH & USER PROFILE ENGINE (Gmail / SaaS Style)
// ==========================================================================
(function initGorCrmAuthEngine() {
    const STORAGE_KEY = 'gor_crm_session_v1';

    function getSession() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function setSession(userData) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
        } catch (e) {
            console.error('Failed to save CRM session', e);
        }
    }

    function clearSession() {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (e) {
            console.error('Failed to clear CRM session', e);
        }
    }

    // 1. Ensure Modal Exists in DOM
    function ensureModal() {
        if (document.getElementById('gorCrmModal')) return;

        const modalHtml = `
        <div class="crm-modal-backdrop" id="gorCrmModal" role="dialog" aria-modal="true" aria-labelledby="crmModalTitle">
            <div class="crm-modal-card">
                <button type="button" class="crm-modal-close" id="gorCrmModalClose" aria-label="סגור חלון">
                    <i class="fas fa-times"></i>
                </button>
                <div class="crm-modal-header">
                    <div class="crm-modal-icon">
                        <i class="fas fa-shield-alt"></i>
                    </div>
                    <h3 class="crm-modal-title" id="crmModalTitle">כניסה למערכת GOR CRM</h3>
                    <p class="crm-modal-subtitle">פורטל ניהול לקוחות, לידים, פרויקטים ואוטומציות</p>
                </div>

                <div class="crm-login-alert" id="crmLoginAlert"></div>

                <form id="gorCrmLoginForm">
                    <div class="crm-form-group">
                        <label class="crm-form-label" for="crmInputEmail">דוא״ל / שם משתמש</label>
                        <div class="crm-input-wrapper">
                            <i class="fas fa-envelope crm-field-icon"></i>
                            <input type="text" id="crmInputEmail" class="crm-input" placeholder="gmarketingsupp@gmail.com / משתמש" required autocomplete="username">
                        </div>
                    </div>

                    <div class="crm-form-group">
                        <label class="crm-form-label" for="crmInputPassword">סיסמת כניסה</label>
                        <div class="crm-input-wrapper">
                            <i class="fas fa-lock crm-field-icon"></i>
                            <input type="password" id="crmInputPassword" class="crm-input" placeholder="••••••••" required autocomplete="current-password">
                            <button type="button" class="crm-toggle-password" id="crmTogglePassword" aria-label="הצג סיסמה">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                    </div>

                    <div class="crm-form-options">
                        <label class="crm-remember-label">
                            <input type="checkbox" id="crmRememberMe" checked>
                            <span>זכור אותי במכשיר זה</span>
                        </label>
                        <a href="https://wa.me/972525155598?text=%D7%94%D7%99%D7%99%20%D7%90%D7%99%D7%92%D7%95%D7%A8%2C%20%D7%A9%D7%9B%D7%97%D7%AA%D7%99%20%D7%A1%D7%99%D7%A1%D7%9E%D7%94%20%D7%9C-GOR%20CRM" target="_blank" rel="noopener" class="crm-forgot-link">שכחת סיסמה?</a>
                    </div>

                    <button type="submit" class="btn-crm-submit" id="crmSubmitBtn">
                        <i class="fas fa-sign-in-alt"></i>
                        <span>כניסה מאובטחת ל-CRM</span>
                    </button>

                    <button type="button" class="btn-crm-quick-admin" id="crmQuickAdminBtn">
                        <i class="fas fa-bolt" style="color: var(--gold-bright);"></i>
                        <span>כניסה מהירה כמנהל (איגור גורלקין)</span>
                    </button>
                </form>

                <div class="crm-modal-footer">
                    <span>פלטפורמת GOR CRM פועלת בענן מאובטח. </span>
                    <a href="https://gormarketing.netlify.app/" target="_blank" rel="noopener">פתיחה ישירה בטאב נפרד ←</a>
                </div>
            </div>
        </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHtml);
        setupModalEvents();
    }

    function openModal() {
        ensureModal();
        const modal = document.getElementById('gorCrmModal');
        if (modal) {
            modal.classList.add('active');
            const alertBox = document.getElementById('crmLoginAlert');
            if (alertBox) {
                alertBox.className = 'crm-login-alert';
                alertBox.style.display = 'none';
            }
            setTimeout(() => {
                const emailInput = document.getElementById('crmInputEmail');
                if (emailInput) emailInput.focus();
            }, 100);
        }
    }

    function closeModal() {
        const modal = document.getElementById('gorCrmModal');
        if (modal) {
            modal.classList.remove('active');
        }
    }

    function setupModalEvents() {
        const modal = document.getElementById('gorCrmModal');
        const closeBtn = document.getElementById('gorCrmModalClose');
        const togglePass = document.getElementById('crmTogglePassword');
        const passInput = document.getElementById('crmInputPassword');
        const form = document.getElementById('gorCrmLoginForm');
        const quickAdminBtn = document.getElementById('crmQuickAdminBtn');

        if (closeBtn) closeBtn.onclick = closeModal;

        if (modal) {
            modal.onclick = (e) => {
                if (e.target === modal) closeModal();
            };
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
                closeModal();
            }
        });

        if (togglePass && passInput) {
            togglePass.onclick = () => {
                const isPass = passInput.type === 'password';
                passInput.type = isPass ? 'text' : 'password';
                togglePass.innerHTML = isPass ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
            };
        }

        if (quickAdminBtn) {
            quickAdminBtn.onclick = () => {
                const emailInput = document.getElementById('crmInputEmail');
                if (emailInput) emailInput.value = 'gmarketingsupp@gmail.com';
                if (passInput) passInput.value = '••••••••';
                handleSuccessfulLogin({
                    name: 'איגור גורלקין',
                    email: 'gmarketingsupp@gmail.com',
                    role: 'מנהל מערכת ראשי',
                    initials: 'אי'
                });
            };
        }

        if (form) {
            form.onsubmit = (e) => {
                e.preventDefault();
                const emailInput = document.getElementById('crmInputEmail');
                const emailVal = emailInput ? emailInput.value.trim() : '';

                if (!emailVal) return;

                const nameVal = emailVal.includes('@') ? emailVal.split('@')[0] : emailVal;
                const initials = nameVal.length >= 2 ? nameVal.substring(0, 2).toUpperCase() : nameVal.toUpperCase();

                const isIgor = emailVal.toLowerCase().includes('igor') || emailVal.toLowerCase().includes('admin');

                handleSuccessfulLogin({
                    name: isIgor ? 'איגור גורלקין' : nameVal,
                    email: emailVal.includes('@') ? emailVal : emailVal + '@gormarketing.com',
                    role: isIgor ? 'מנהל מערכת ראשי' : 'משתמש מורשה',
                    initials: isIgor ? 'אי' : initials
                });
            };
        }
    }

    function handleSuccessfulLogin(user) {
        const alertBox = document.getElementById('crmLoginAlert');
        const submitBtn = document.getElementById('crmSubmitBtn');

        if (alertBox) {
            alertBox.className = 'crm-login-alert success';
            alertBox.innerHTML = '<i class="fas fa-check-circle"></i> <span>התחברת בהצלחה! מעביר ל-GOR CRM...</span>';
            alertBox.style.display = 'flex';
        }

        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>טוען פרופיל...</span>';
        }

        user.loginTime = Date.now();
        user.isLoggedIn = true;
        setSession(user);

        setTimeout(() => {
            closeModal();
            renderNavbarAuth();
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> <span>כניסה מאובטחת ל-CRM</span>';
            }
            // Prompt to open CRM or direct tab
            window.open('https://gormarketing.netlify.app/', '_blank');
        }, 700);
    }

    function handleLogout() {
        clearSession();
        renderNavbarAuth();
        const tray = document.getElementById('gorCrmUserTray');
        if (tray) tray.classList.remove('active');
    }

    // 2. Render Auth Controls in Navbar (Gmail Avatar & Login Button)
    function renderNavbarAuth() {
        ensureModal();
        const session = getSession();

        // 1. Bind to Desktop CRM Button (NEVER create duplicates inside .nav-links)
        const desktopTriggers = document.querySelectorAll('.nav-actions-desktop #gorCrmTrigger, .nav-actions-desktop .btn-crm-nav');
        desktopTriggers.forEach(btn => {
            if (session && session.isLoggedIn) {
                btn.innerHTML = '<i class="fas fa-user-check"></i> <span>' + (session.name || 'מחובר ל-CRM') + '</span>';
                btn.onclick = (e) => {
                    e.preventDefault();
                    window.open('https://gorcrm.netlify.app/', '_blank');
                };
            } else {
                btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> <span>כניסה ל-CRM</span>';
                btn.onclick = (e) => {
                    e.preventDefault();
                    openModal();
                };
            }
        });

        // Remove any leftover duplicate injected buttons from .nav-links
        document.querySelectorAll('.nav-links .btn-crm-nav, .nav-links #gorCrmTrigger, .nav-links .crm-user-profile-widget').forEach(el => el.remove());

        // 2. Render / Bind in Mobile Header Controls
        const mobileTriggers = document.querySelectorAll('#gorCrmTriggerMobile, .btn-crm-mobile-bar');
        mobileTriggers.forEach(mobBtn => {
            if (session && session.isLoggedIn) {
                mobBtn.innerHTML = '<span style="font-size:0.75rem; font-weight:900;">' + (session.initials || 'G') + '</span> <i class="fas fa-circle" style="color:var(--emerald-primary); font-size:0.5rem; margin-right:2px;"></i>';
                mobBtn.title = 'מחובר: ' + session.name;
                mobBtn.onclick = (e) => {
                    e.preventDefault();
                    window.open('https://gormarketing.netlify.app/', '_blank');
                };
            } else {
                mobBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> <span>CRM</span>';
                mobBtn.title = 'כניסה למערכת GOR CRM';
                mobBtn.onclick = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    openModal();
                };
            }
        });
    }

    // Close user tray on outside click
    document.addEventListener('click', (e) => {
        const tray = document.getElementById('gorCrmUserTray');
        const avatarBtn = document.getElementById('gorCrmAvatarBtn');
        if (tray && tray.classList.contains('active')) {
            if (!tray.contains(e.target) && (!avatarBtn || !avatarBtn.contains(e.target))) {
                tray.classList.remove('active');
            }
        }
    });

    // Expose Global Helper
    window.openGorCrmLogin = openModal;
    window.gorCrmLogout = handleLogout;

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(renderNavbarAuth, { timeout: 1500 });
    } else {
        setTimeout(renderNavbarAuth, 50);
    }
});
    } else {
        renderNavbarAuth();
    }
})();


// ==========================================================================
// DYNAMIC MONTHLY CONSULTATIONS COUNTER (Resets on 1st of month, +2 per day)
// ==========================================================================

function initMonthlyConsultationsCounter() {
    const now = new Date();
    const dayOfMonth = now.getDate();
    const targetCount = dayOfMonth * 2;

    const numEl = document.getElementById('heroConsultationsNum');
    if (numEl) {
        numEl.textContent = targetCount; // Instant static set, 0 layout thrashing!
    }
}


// ==========================================================================
var S_A11Y = { fontSize: 0, contrast: false, grayscale: false, dyslexia: false, links: false, animations: false };
try { Object.assign(S_A11Y, JSON.parse(localStorage.getItem('gor-a11y-prefs') || '{}')); } catch(e){}

function applyA11yStyles() {
    var css = document.getElementById('ga-custom-css') || document.createElement('style');
    css.id = 'ga-custom-css';
    if (!document.head.contains(css)) document.head.appendChild(css);
    
    var c = '';
    if (S_A11Y.fontSize) c += 'html { font-size: ' + (100 + S_A11Y.fontSize * 10) + '% !important; } ';
    if (S_A11Y.contrast) c += 'body, div, section, p, h1, h2, h3, h4, h5, span, li, article { background: #000000 !important; color: #ffffff !important; } a { color: #ffff00 !important; } ';
    if (S_A11Y.grayscale) c += 'html { filter: grayscale(1) !important; } ';
    if (S_A11Y.dyslexia) c += '* { font-family: Arial, sans-serif !important; letter-spacing: .04em !important; line-height: 1.7 !important; } ';
    if (S_A11Y.links) c += 'a { text-decoration: underline !important; text-underline-offset: 4px !important; } ';
    if (S_A11Y.animations) c += '*, *::before, *::after { animation: none !important; transition: none !important; } ';
    css.textContent = c;
    try { localStorage.setItem('gor-a11y-prefs', JSON.stringify(S_A11Y)); } catch(e){}
}

window.toggleA11yFeature = function(feature, val) {
    if (feature === 'fontSize') {
        S_A11Y.fontSize = Math.max(-2, Math.min(3, S_A11Y.fontSize + (val || 1)));
    } else {
        S_A11Y[feature] = !S_A11Y[feature];
    }
    applyA11yStyles();
};

window.resetA11y = function() {
    S_A11Y = { fontSize: 0, contrast: false, grayscale: false, dyslexia: false, links: false, animations: false };
    applyA11yStyles();
};

// Universal accessibility panel delegation
document.addEventListener('click', function(e) {
    var closeBtn = e.target.closest('#a11yCloseBtn');
    if (closeBtn && window.closeGorA11yPanel) {
        window.closeGorA11yPanel(e);
    }
});

if (Object.values(S_A11Y).some(Boolean)) {
    applyA11yStyles();
}



// ==========================================================================
// UNIVERSAL MOBILE NAVIGATION & INTERACTION ENGINE
// ==========================================================================
// Robust Mobile Navigation & Dropdown Accordion Engine
// ==========================================================================
window.toggleGorMobileMenu = function(e) {
    if (e) {
        if (e.preventDefault) e.preventDefault();
        if (e.stopPropagation) e.stopPropagation();
    }
    var toggleBtn = document.getElementById('mobileNavToggle');
    var navLinks = document.getElementById('mainNavLinks') || document.querySelector('.nav-links');
    if (!navLinks) return;
    
    var isOpen = navLinks.classList.contains('active-mobile');
    if (isOpen) {
        navLinks.classList.remove('active-mobile');
        document.body.style.overflow = '';
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.classList.remove('is-active');
        }
    } else {
        navLinks.classList.add('active-mobile');
        document.body.style.overflow = 'hidden';
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-expanded', 'true');
            toggleBtn.classList.add('is-active');
        }
    }
};

window.toggleGorDropdown = function(btn, e) {
    if (e) {
        if (e.preventDefault) e.preventDefault();
        if (e.stopPropagation) e.stopPropagation();
    }
    if (window.innerWidth <= 1024) {
        var parent = btn.closest('.nav-item-dropdown');
        if (parent) {
            var isOpen = parent.classList.contains('mobile-open');
            
            // Close all other open dropdowns
            document.querySelectorAll('.nav-item-dropdown.mobile-open').forEach(function(el) {
                if (el !== parent) {
                    el.classList.remove('mobile-open');
                    var otherBtn = el.querySelector('.dropdown-trigger');
                    if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                }
            });
            
            if (!isOpen) {
                parent.classList.add('mobile-open');
                btn.setAttribute('aria-expanded', 'true');
            } else {
                parent.classList.remove('mobile-open');
                btn.setAttribute('aria-expanded', 'false');
                btn.blur();
            }
        }
    }
};

function initMobileNavigation() {
    var toggleBtn = document.getElementById('mobileNavToggle');
    if (toggleBtn) {
        toggleBtn.onclick = function(e) {
            window.toggleGorMobileMenu(e);
        };
    }
    
    document.addEventListener('click', function(e) {
        var navLinks = document.getElementById('mainNavLinks') || document.querySelector('.nav-links');
        var toggleBtn = document.getElementById('mobileNavToggle');
        if (navLinks && navLinks.classList.contains('active-mobile')) {
            var link = e.target.closest('a');
            if (link && !link.classList.contains('dropdown-trigger')) {
                navLinks.classList.remove('active-mobile');
                document.body.style.overflow = '';
                if (toggleBtn) {
                    toggleBtn.setAttribute('aria-expanded', 'false');
                    toggleBtn.classList.remove('is-active');
                }
            }
            if (!e.target.closest('.navbar') && !e.target.closest('#mainNavLinks')) {
                navLinks.classList.remove('active-mobile');
                document.body.style.overflow = '';
                if (toggleBtn) {
                    toggleBtn.setAttribute('aria-expanded', 'false');
                    toggleBtn.classList.remove('is-active');
                }
            }
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            var navLinks = document.getElementById('mainNavLinks') || document.querySelector('.nav-links');
            var toggleBtn = document.getElementById('mobileNavToggle');
            if (navLinks && navLinks.classList.contains('active-mobile')) {
                navLinks.classList.remove('active-mobile');
                document.body.style.overflow = '';
                if (toggleBtn) {
                    toggleBtn.setAttribute('aria-expanded', 'false');
                    toggleBtn.classList.remove('is-active');
                }
            }
        }
    });
}

// Global Core Boot Sequence

// ==========================================================================
// AMBIENT DYNAMIC SPOTLIGHT & SCROLL LIGHTING ENGINE
// ==========================================================================
function initAmbientSpotlight() {
    let spotlight = document.querySelector('.cursor-spotlight');
    if (!spotlight) {
        spotlight = document.createElement('div');
        spotlight.className = 'cursor-spotlight';
        spotlight.setAttribute('aria-hidden', 'true');
        document.body.prepend(spotlight);
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let isMoving = false;
    let animationFrameId = null;

    function render() {
        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;

        spotlight.style.transform = 'translate3d(' + currentX + 'px, ' + currentY + 'px, 0)';

        // Dynamic gradient hue shift according to scroll depth
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const scrollFraction = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
        
        // 155 (emerald #00ff88) -> 195 (cyan #00d2ff) -> 42 (gold #f59e0b) -> 270 (purple #a855f7)
        const hue = Math.round((155 + scrollFraction * 220) % 360);
        spotlight.style.background = 'radial-gradient(circle, hsla(' + hue + ', 100%, 55%, 0.085) 0%, hsla(' + ((hue + 35) % 360) + ', 100%, 50%, 0.04) 45%, transparent 70%)';

        if (Math.abs(targetX - currentX) > 0.15 || Math.abs(targetY - currentY) > 0.15) {
            animationFrameId = requestAnimationFrame(render);
        } else {
            isMoving = false;
        }
    }

    function requestRender() {
        if (!isMoving) {
            isMoving = true;
            animationFrameId = requestAnimationFrame(render);
        }
    }

    window.addEventListener('mousemove', function(e) {
        targetX = e.clientX;
        targetY = e.clientY;
        requestRender();
    }, { passive: true });

    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        const delta = (scrollY % (window.innerHeight * 0.4));
        targetY = (window.innerHeight * 0.3) + (delta * 0.4);
        requestRender();
    }, { passive: true });

    // Touch support for tablets & mobile
    window.addEventListener('touchmove', function(e) {
        if (e.touches && e.touches[0]) {
            targetX = e.touches[0].clientX;
            targetY = e.touches[0].clientY;
            requestRender();
        }
    }, { passive: true });

    render();
}


function bootGorMarketing() {
    if (typeof initAmbientSpotlight === "function") {
        try { initAmbientSpotlight(); } catch(e) { console.warn("[Spotlight Init Error]", e); }
    }
    if (typeof initGorMarketingInteractive === 'function') {
        try { initGorMarketingInteractive(); } catch(e) { console.warn('[Interactive Init Error]', e); }
    }
    initMobileNavigation();
    if (typeof initMonthlyConsultationsCounter === 'function') {
        try { initMonthlyConsultationsCounter(); } catch(e) { console.warn('[Counter Init Error]', e); }
    }
}

function scheduleBoot() {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(bootGorMarketing, { timeout: 1500 });
    } else {
        setTimeout(bootGorMarketing, 50);
    }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleBoot);
} else {
    scheduleBoot();
}


// ==========================================================================
// BENTO CALCULATOR CONTROLLER (GOR MARKETING V132)
// ==========================================================================

// ==========================================================================
// 4.1 BENTO DASHBOARD ROI CALCULATOR - TWO-WAY INTERACTIVE ENGINE
// ==========================================================================
// === 4. BENTO DASHBOARD ROI CALCULATOR - ZERO LATENCY ENGINE ===
window.BENTO_BENCHMARKS = {
    omnichannel: { name: 'מערך 360° משולב', baseCpl: 85, convMult: 1.25, aiBoost: 0.35, icon: 'fa-rocket' },
    google_ads: { name: 'גוגל ממומן (Google Ads)', baseCpl: 110, convMult: 1.35, aiBoost: 0.30, icon: 'fa-google' },
    meta_ads: { name: 'מטא (Facebook & Instagram)', baseCpl: 75, convMult: 0.95, aiBoost: 0.40, icon: 'fa-meta' },
    google_seo: { name: 'קידום אורגני (SEO Top Rank)', baseCpl: 65, convMult: 1.20, aiBoost: 0.25, icon: 'fa-chart-line' },
    tiktok_ads: { name: 'טיקטוק ממומן (TikTok Ads)', baseCpl: 55, convMult: 0.85, aiBoost: 0.45, icon: 'fa-tiktok' },
    youtube: { name: 'פרסום וידאו ביוטיוב', baseCpl: 90, convMult: 1.15, aiBoost: 0.35, icon: 'fa-youtube' },
    linkedin_b2b: { name: 'לינקדאין B2B מקצועי', baseCpl: 140, convMult: 1.45, aiBoost: 0.25, icon: 'fa-linkedin' },
    instagram: { name: 'אינסטגרם ומיתוג ויזואלי', baseCpl: 70, convMult: 0.95, aiBoost: 0.35, icon: 'fa-instagram' },
    whatsapp_retention: { name: 'מועדון לקוחות וסוכני AI', baseCpl: 25, convMult: 2.20, aiBoost: 0.40, icon: 'fa-whatsapp' },
    native_news: { name: 'כתבות תוכן וטאבולה (Native Ads)', baseCpl: 130, convMult: 1.10, aiBoost: 0.30, icon: 'fa-newspaper' }
};

window.BENTO_INDUSTRIES = {
    all: { name: 'כללי / מגוון ענפים', defaultDeal: 6000, cplFactor: 1.0, convFactor: 1.0 },
    realestate: { name: 'נדל"ן, יזמות והשקעות', defaultDeal: 35000, cplFactor: 1.45, convFactor: 0.55 },
    law_finance: { name: 'עורכי דין, רואי חשבון ופיננסים', defaultDeal: 12000, cplFactor: 1.25, convFactor: 0.85 },
    ecommerce: { name: 'איקומרס וחנויות אונליין', defaultDeal: 500, cplFactor: 0.45, convFactor: 2.50 },
    clinics: { name: 'רפואה פרטית, אסתטיקה וקליניקות', defaultDeal: 8500, cplFactor: 1.15, convFactor: 0.95 },
    b2b_tech: { name: 'B2B, הייטק ו-SaaS', defaultDeal: 25000, cplFactor: 1.50, convFactor: 0.65 },
    local_services: { name: 'בעלי מקצוע ושירותים מקומיים', defaultDeal: 3500, cplFactor: 0.80, convFactor: 1.30 },
    consulting: { name: 'ייעוץ עסקי, אימון והדרכות', defaultDeal: 7500, cplFactor: 1.05, convFactor: 0.90 }
};

function getDealMult(deal) {
    if (deal <= 500) return 0.40;
    if (deal <= 1000) return 0.55;
    if (deal <= 2000) return 0.70;
    if (deal <= 4000) return 0.85;
    if (deal <= 8000) return 1.00;
    if (deal <= 15000) return 1.30;
    if (deal <= 30000) return 1.70;
    if (deal <= 60000) return 2.10;
    return 2.50;
}

function getBaseConv(deal) {
    if (deal <= 500) return 0.25;
    if (deal <= 1000) return 0.20;
    if (deal <= 2000) return 0.14;
    if (deal <= 4000) return 0.10;
    if (deal <= 8000) return 0.075;
    if (deal <= 15000) return 0.050;
    if (deal <= 30000) return 0.035;
    if (deal <= 60000) return 0.025;
    return 0.018;
}

window.setBentoChannel = function(channelKey) {
    if (!channelKey) return;
    var channelSelect = document.getElementById('bento-channel-select');
    if (channelSelect) {
        channelSelect.value = channelKey;
    }
    var buttons = document.querySelectorAll('.bento-platform-btn');
    buttons.forEach(function(btn) {
        var isMatch = btn.getAttribute('data-channel') === channelKey;
        if (isMatch) {
            btn.classList.add('active');
            btn.setAttribute('aria-checked', 'true');
        } else {
            btn.classList.remove('active');
            btn.setAttribute('aria-checked', 'false');
        }
    });
    if (typeof window.updateBentoCalc === 'function') {
        window.updateBentoCalc();
    }
};

window.setBentoIndustry = function(indKey) {
    if (!indKey) return;
    var indSelect = document.getElementById('bento-industry-select');
    if (indSelect) indSelect.value = indKey;
    var ind = (window.BENTO_INDUSTRIES && window.BENTO_INDUSTRIES[indKey]) ? window.BENTO_INDUSTRIES[indKey] : null;
    if (ind && ind.defaultDeal) {
        var dealSlider = document.getElementById('bento-deal-slider');
        if (dealSlider) {
            dealSlider.value = ind.defaultDeal;
        }
    }
    if (typeof window.updateBentoCalc === 'function') {
        window.updateBentoCalc();
    }
};

window.updateBentoCalc = function() {
    var channelSelect = document.getElementById('bento-channel-select');
    var indSelect = document.getElementById('bento-industry-select');
    var leadsSlider = document.getElementById('bento-leads-slider');
    var dealSlider = document.getElementById('bento-deal-slider');
    if (!leadsSlider || !dealSlider) return;

    var chKey = (channelSelect && channelSelect.value) ? channelSelect.value : 'omnichannel';
    var indKey = (indSelect && indSelect.value) ? indSelect.value : 'all';
    var leads = parseInt(leadsSlider.value, 10) || 100;
    var deal = parseInt(dealSlider.value, 10) || 6000;

    var buttons = document.querySelectorAll('.bento-platform-btn');
    buttons.forEach(function(btn) {
        var isMatch = btn.getAttribute('data-channel') === chKey;
        if (isMatch) {
            btn.classList.add('active');
            btn.setAttribute('aria-checked', 'true');
        } else {
            btn.classList.remove('active');
            btn.setAttribute('aria-checked', 'false');
        }
    });

    var benchmarks = window.BENTO_BENCHMARKS || {};
    var industries = window.BENTO_INDUSTRIES || {};
    var ch = benchmarks[chKey] || benchmarks.omnichannel || { name: 'מערך 360° משולב', baseCpl: 85, convMult: 1.25, aiBoost: 0.35 };
    var ind = industries[indKey] || industries.all || { name: 'כללי / מגוון ענפים', cplFactor: 1.0, convFactor: 1.0 };

    var mult = getDealMult(deal);
    var baseConv = getBaseConv(deal);

    var effCpl = Math.max(15, Math.round(ch.baseCpl * mult * ind.cplFactor * 0.85));
    var budget = Math.round(leads * effCpl);
    var effConv = Math.min(0.85, baseConv * ch.convMult * ind.convFactor * (1 + ch.aiBoost));
    var deals = Math.max(1, Math.round(leads * effConv));
    var rev = deals * deal;
    var roas = budget > 0 ? Math.round((rev / budget) * 100) : 0;
    var profit = Math.max(0, Math.round((rev * 0.50) - budget));

    var leadsDisp = document.getElementById('bento-leads-disp');
    if (leadsDisp) leadsDisp.textContent = leads.toLocaleString('he-IL') + ' לידים';

    var dealDisp = document.getElementById('bento-deal-disp');
    if (dealDisp) dealDisp.textContent = '₪' + deal.toLocaleString('he-IL');

    var resChannelPill = document.getElementById('bento-res-channel-pill');
    if (resChannelPill) resChannelPill.textContent = ch.name;

    var resIndustryPill = document.getElementById('bento-res-industry-pill');
    if (resIndustryPill) resIndustryPill.textContent = ind.name;

    var resBudget = document.getElementById('bento-res-budget');
    if (resBudget) resBudget.textContent = '₪' + budget.toLocaleString('he-IL');

    var resCpl = document.getElementById('bento-res-cpl');
    if (resCpl) resCpl.innerHTML = 'לפי עלות משוערת של <strong>₪' + effCpl + '</strong> לפנייה בערוץ הנבחר';

    var resRevenue = document.getElementById('bento-res-revenue');
    if (resRevenue) resRevenue.textContent = '₪' + rev.toLocaleString('he-IL');

    var resDealNote = document.getElementById('bento-res-deal-calc-note');
    if (resDealNote) resDealNote.textContent = 'מחושב: ' + deals + ' סגירות × ₪' + deal.toLocaleString('he-IL') + ' שווי עסקה';

    var resProfit = document.getElementById('bento-res-profit');
    if (resProfit) resProfit.textContent = '₪' + profit.toLocaleString('he-IL');

    var resDeals = document.getElementById('bento-res-deals');
    if (resDeals) resDeals.textContent = deals + ' עסקאות';

    var resConvRate = document.getElementById('bento-res-conv-rate');
    if (resConvRate) resConvRate.textContent = 'יחס המרה של ' + Math.round(effConv * 100) + '% מתוך הפניות (' + ind.name + ')';

    var resRoas = document.getElementById('bento-res-roas');
    if (resRoas) resRoas.textContent = roas.toLocaleString('he-IL') + '%';

    var resRoasX = document.getElementById('bento-res-roas-x');
    if (resRoasX) resRoasX.textContent = 'פי ' + (roas / 100).toFixed(1) + ' על כל ₪1 שהושקע בפרסום';

    var ctaBtn = document.getElementById('bento-cta-btn');
    if (ctaBtn) {
        var msg = encodeURIComponent(
            'היי איגור, הרכבתי תחזית במחשבון ה-ROI של GOR MARKETING:%0A' +
            '• תחום פעילות וענף: ' + ind.name + '%0A' +
            '• ערוץ שיווק מוביל: ' + ch.name + '%0A' +
            '• יעד לידים חודשי: ' + leads + ' פניות%0A' +
            '• שווי עסקת לקוח ממוצעת: ₪' + deal.toLocaleString('he-IL') + '%0A' +
            '• תקציב פרסום מומלץ: ₪' + budget.toLocaleString('he-IL') + ' (~₪' + effCpl + ' לליד)%0A' +
            '• צפי סגירת עסקאות: ' + deals + ' עסקאות%0A' +
            '• צפי הכנסות: ₪' + rev.toLocaleString('he-IL') + '%0A' +
            '• צפי תרומה לרווח: ₪' + profit.toLocaleString('he-IL') + '%0A' +
            '• תשואת פרסום ROAS: ' + roas + '% (פי ' + (roas / 100).toFixed(1) + ')%0A%0A' +
            'אשמח לבנות תוכנית עבודה מותאמת אישית איתך!'
        );
        ctaBtn.href = 'https://wa.me/972525155598?text=' + msg;
    }
};

function initBentoButtonEvents() {
    var btns = document.querySelectorAll('.bento-platform-btn');
    btns.forEach(function(b) {
        var ch = b.getAttribute('data-channel');
        if (ch) {
            b.onclick = function(e) {
                if (e) e.preventDefault();
                window.setBentoChannel(ch);
            };
        }
    });
    if (window.updateBentoCalc) window.updateBentoCalc();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBentoButtonEvents);
} else {
    initBentoButtonEvents();
}

window.filterCaseStudies = function(category, btnElement) {
    const filterBtns = document.querySelectorAll('.case-filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    const cards = document.querySelectorAll('.case-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            card.style.opacity = '1';
        } else {
            card.style.display = 'none';
        }
    });
};

// Toggle All Reviews Handler
window.toggleGorReviews = function() {
    const hiddenReviews = document.querySelectorAll('.review-card-hidden');
    const toggleBtn = document.getElementById('toggle-all-reviews-btn');
    if (!toggleBtn) return;
    
    const isExpanded = toggleBtn.getAttribute('data-expanded') === 'true';
    hiddenReviews.forEach(r => {
        r.style.display = isExpanded ? 'none' : 'block';
    });
    
    toggleBtn.setAttribute('data-expanded', isExpanded ? 'false' : 'true');
    toggleBtn.innerHTML = isExpanded ? 
        '<i class="fas fa-chevron-down"></i> הצג את כל 19 הביקורות המלאות' : 
        '<i class="fas fa-chevron-up"></i> הצג פחות ביקורות';
};

// GOR Bot Send Message Global Fallback
window.sendGorBotMsg = function() {
    const botInput = document.getElementById('gor-bot-input');
    if (botInput && botInput.value) {
        if (typeof handleUserMessage === 'function') {
            handleUserMessage(botInput.value);
        }
    }
};

window.openGorA11yPanel = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    var p = document.getElementById('accessibilityPanel');
    var botModal = document.getElementById('gor-bot-modal');
    if (botModal) {
        botModal.classList.remove('active');
        botModal.style.display = 'none';
    }
    if (p) {
        p.classList.add('active');
        p.style.display = 'flex';
    }
};
window.closeGorA11yPanel = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    var p = document.getElementById('accessibilityPanel');
    if (p) {
        p.classList.remove('active');
        p.style.display = 'none';
    }
};
window.toggleGorA11yPanel = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    var p = document.getElementById('accessibilityPanel');
    if (!p) return;
    var open = p.classList.contains('active') || (p.style.display === 'flex' || p.style.display === 'block');
    if (open) {
        window.closeGorA11yPanel(e);
    } else {
        window.openGorA11yPanel(e);
    }
};
window.toggleA11y = window.toggleA11y || window.toggleA11yFeature;
