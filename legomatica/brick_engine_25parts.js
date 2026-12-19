
  function injectDynamicStyles() {
    if (document.getElementById('legoConnectionStyles')) return;
    const styleEl = document.createElement('style');
    styleEl.id = 'legoConnectionStyles';
    styleEl.textContent = "/* DIRECT MECHANICAL CONNECTION DOCK & LIVE ZONE OPERATING MACHINES */\n.lego-piece-card-dock {\n  background: linear-gradient(145deg, rgba(30, 41, 59, 0.94), rgba(15, 23, 42, 0.98));\n  border: 2.5px solid #38bdf8;\n  border-radius: 16px;\n  padding: 8px 12px;\n  min-width: 140px;\n  max-width: 175px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  cursor: pointer;\n  user-select: none;\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);\n  transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease, border-color 0.18s ease;\n  margin: 0 4px;\n}\n.lego-piece-card-dock:hover {\n  transform: translateY(-4px) scale(1.03);\n  border-color: #facc15 !important;\n  box-shadow: 0 10px 24px rgba(250, 204, 21, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4);\n}\n.lego-piece-card-dock:active {\n  transform: translateY(1px) scale(0.97);\n}\n.card-studs-row {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  margin-bottom: 4px;\n  flex-wrap: wrap;\n  max-width: 120px;\n}\n.stud-preview-dot {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  border: 1px solid rgba(255, 255, 255, 0.5);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.8);\n}\n.card-piece-title {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: #f8fafc;\n  text-align: center;\n  line-height: 1.15;\n  margin-bottom: 3px;\n  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);\n}\n.card-equation-tag {\n  background: linear-gradient(135deg, #0284c7, #0369a1);\n  color: #ffffff;\n  font-size: 0.85rem;\n  font-weight: 900;\n  padding: 3px 8px;\n  border-radius: 8px;\n  border: 1px solid #38bdf8;\n  margin-bottom: 4px;\n  letter-spacing: 0.5px;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);\n}\n.card-action-hint {\n  font-size: 0.65rem;\n  color: #94a3b8;\n  font-weight: 700;\n  text-align: center;\n  transition: color 0.15s ease;\n}\n.lego-piece-card-dock:hover .card-action-hint {\n  color: #fde047;\n}\n.zone-active-machine-overlay {\n  position: absolute;\n  top: 14px;\n  left: 14px;\n  background: rgba(15, 23, 42, 0.85);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  border: 1.5px solid rgba(56, 189, 248, 0.6);\n  border-radius: 14px;\n  padding: 8px 14px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 6px;\n  z-index: 10;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);\n}\n.machine-hud-badge {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.live-pulse-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #22c55e;\n  box-shadow: 0 0 10px #22c55e, 0 0 20px #22c55e;\n  animation: pulseLiveGreen 1.4s infinite ease-in-out;\n}\n@keyframes pulseLiveGreen {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.35); opacity: 0.65; }\n}\n.machine-hud-title {\n  font-size: 0.92rem;\n  font-weight: 800;\n  color: #ffffff;\n  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);\n}\n.sawmill-animation-stage {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 4px 6px;\n  background: rgba(0, 0, 0, 0.35);\n  border-radius: 8px;\n}\n.spinning-saw-disc {\n  font-size: 1.6rem;\n  animation: spinSawBlade 1.2s infinite linear;\n  display: inline-block;\n  transform-origin: center center;\n}\n@keyframes spinSawBlade {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n.conveyor-log {\n  font-size: 0.95rem;\n  font-weight: 800;\n  color: #fde047;\n  letter-spacing: 1px;\n}\n.sawdust-particles {\n  font-size: 0.85rem;\n  animation: floatSawdust 1.5s infinite ease-in-out;\n}\n@keyframes floatSawdust {\n  0%, 100% { transform: translateY(0); opacity: 0.8; }\n  50% { transform: translateY(-3px) scale(1.1); opacity: 1; }\n}";
    document.head.appendChild(styleEl);
  }

/**
 * LEGO-MATICA (BrickMind) - Master Direct-Interaction 3D Assembly & Game Engine
 * Features:
 * - Direct Mechanical Connection Action (חיבור שקע-תקע אינטראקטיבי עם נקודות נעילת בליטות)
 * - Visual Lego Brick Dock with Physical Studs, Dimensions & Connection Formulas
 * - Live Operating Machines in Zone Mini-Map (מנסרה מסתובבת, טחנת רוח, לול ומחלבה פעילים בזמן אמת)
 * - High-Fidelity Beveled PBR ABS Plastic, Trans-Clear Glass & Chrome Shaders
 * - Seamless 3-Screen Game Pipeline
 * Copyright 2026 GOR MARKETING & LEGO-MATICA
 */

(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  // --- GLOBAL STATE ---
  let activeBuildingId = 'carpenter_farmhouse';
  let currentStepIndex = 0;
  let isStepSolved = false;
  let isSoundEnabled = true;
  let isVoiceEnabled = true;
  let coinsStock = 450;
  let xpStock = 220;
  let streak = 5;
  let totalSolved = 11;

  let inventory = {
    wood: 95,
    wheat: 60,
    flour: 45,
    milk: 30,
    eggs: 25,
    wool: 15,
    apples: 35,
    carrots: 20,
    bricks: 210
  };

  // Track completed structures
  let completedStructures = {
    carpenter_farmhouse: false,
    sawmill_machine: true,
    chicken_coop: true,
    dairy_milking_station: false,
    windmill: false
  };

  // --- ZONE METADATA DICTIONARY ---
  const ZONE_CONFIGS = {
    carpenter_farmhouse: {
      key: 'carpenter_farmhouse',
      name: '🪵 אזור 1: סדנת הנגר והמנסרה ההידראולית',
      rateText: '🪵 ייצור פעיל: +50 קרשים/שעה | ⚡ מכונה פעילה',
      imgSrc: 'zone_minimap_carpenter_sawmill.jpg',
      machineType: 'sawmill',
      res1Icon: '🪵', res1Amount: '+50', res1Top: '28%', res1Left: '24%',
      res2Icon: '🪓', res2Amount: '+30', res2Top: '36%', res2Right: '22%',
      mainBuilding: { name: 'בית החווה והסדנה', icon: '🏡', id: 'carpenter_farmhouse', btnText: '🔨 בנה קירות וגג (תמונה 1)', role: 'מבנה ראשי ומגורי הנגר' },
      machine1: { name: 'מנסרת בולי עץ ולהב', icon: '🪓', id: 'sawmill_machine', btnText: '⚙️ הרכב מנסרה (תמונה 2)', desc: 'מנסר בולי עץ לקרשים (🪵 50/שעה)' },
      machine2: { name: 'לול תרנגולות ומזין', icon: '🐔', id: 'chicken_coop', btnText: '🐔 הרכב לול ומזין', desc: 'מייצר ביצים טריות (🥚 30/שעה)' }
    },
    windmill: {
      key: 'windmill',
      name: '🌾 אזור 2: טחנת הרוח ואסם התבואה',
      rateText: '🌾 ייצור פעיל: +40 קמח/שעה | 💨 כנפיים מסתובבות',
      imgSrc: 'zone_minimap_windmill_flour.jpg',
      machineType: 'windmill',
      res1Icon: '🌾', res1Amount: '+40', res1Top: '32%', res1Left: '26%',
      res2Icon: '🥖', res2Amount: '+25', res2Top: '40%', res2Right: '20%',
      mainBuilding: { name: 'טחנת הרוח הכפרית', icon: '💨', id: 'windmill', btnText: '🔨 הרכב טחנת רוח וכנפיים', role: 'מבנה טחינה ומגדל רוח' },
      machine1: { name: 'אבן ריחיים ומנוף', icon: '⚙️', id: 'windmill', btnText: '⚙️ הרכב מנגנון טחינה', desc: 'טוחן גרגירי חיטה (🌾 40/שעה)' },
      machine2: { name: 'סילו אחסון תבואה', icon: '🛖', id: 'carpenter_farmhouse', btnText: '🌾 הרכב סילו תבואה', desc: 'אחסון מוגן +500 שקים' }
    },
    chicken_coop: {
      key: 'chicken_coop',
      name: '🐔 אזור 3: לול התרנגולות והמדגרה האוטומטית',
      rateText: '🥚 ייצור פעיל: +35 ביצים/שעה | 🐣 מזין אוטומטי',
      imgSrc: 'zone_minimap_chicken_coop.jpg',
      machineType: 'coop',
      res1Icon: '🥚', res1Amount: '+35', res1Top: '30%', res1Left: '25%',
      res2Icon: '🌾', res2Amount: '+20', res2Top: '42%', res2Right: '24%',
      mainBuilding: { name: 'מתחם הלול והמדגרה', icon: '🐔', id: 'chicken_coop', btnText: '🔨 בנה לול מרכזי', role: 'בית גידול ותרנגולות' },
      machine1: { name: 'מזין תבואה אוטומטי', icon: '⚙️', id: 'chicken_coop', btnText: '⚙️ הרכב מזין ביצים', desc: 'הזנה רציפה (🥚 35/שעה)' },
      machine2: { name: 'חממת אפרוחים מוגנת', icon: '🐣', id: 'chicken_coop', btnText: '🐣 הרכב חממת חום', desc: 'מאיץ בקיעה פי 2' }
    },
    dairy_milking_station: {
      key: 'dairy_milking_station',
      name: '🥛 אזור 4: המחלבה ומכונת החליבה הפנאומטית',
      rateText: '🥛 ייצור פעיל: +30 חלב/שעה | 🐄 ואקום פועל',
      imgSrc: 'zone_minimap_duck_pond.jpg',
      machineType: 'dairy',
      res1Icon: '🥛', res1Amount: '+30', res1Top: '30%', res1Left: '28%',
      res2Icon: '🧀', res2Amount: '+15', res2Top: '44%', res2Right: '22%',
      mainBuilding: { name: 'סככת רפת ומחלבה', icon: '🐄', id: 'dairy_milking_station', btnText: '🔨 הרכב סככת מחלבה', role: 'מתקן אחסון חלב ורפת' },
      machine1: { name: 'מכונת חליבה פנאומטית', icon: '⚙️', id: 'dairy_milking_station', btnText: '⚙️ הרכב משאבת ואקום', desc: 'חליבה אוטומטית (🥛 30/שעה)' },
      machine2: { name: 'מיכל קירור נירוסטה', icon: '🛢️', id: 'dairy_milking_station', btnText: '🛢️ הרכב מיכל קירור', desc: 'שמירת טריות וסטריליות' }
    }
  };

  // --- BLUEPRINTS WITH PHYSICAL CONNECTION ATTRIBUTES & STUD MAPPINGS ---
  const BUILDING_BLUEPRINTS_25 = {
    // 1. CARPENTER FARMHOUSE & WORKSHOP (PARADIGM 1 - ARCHITECTURE / 15 STEPS)
    carpenter_farmhouse: {
      id: 'carpenter_farmhouse',
      name: 'סדנת הנגר ובית החווה',
      icon: '🏡',
      type: 'building',
      roleDescription: 'בניית יסודות, קירות תמך, חלונות זכוכית וגמלון גג לסדנת הנגרות',
      rewardResource: 'wood',
      rewardAmount: 50,
      steps: [
        { id: 1, name: 'משטח יסודות רחב', studCount: 10, studLayout: '5 × 2 בליטות', role: 'לוח בסיס ראשי לקשירת כל עמודי המבנה', formula: '5 + 5 = 10', a: 5, b: 5, ans: 10, shape: 'baseplate_12', color: '#f59e0b', pos: [0, 0.3, 0], rot: [0, 0, 0] },
        { id: 2, name: 'קורת קיר שמאלי מחוזק', studCount: 8, studLayout: '4 × 2 בליטות', role: 'חיבור קיר תמך שמאלי ללוח היסודות', formula: '4 + 4 = 8', a: 4, b: 4, ans: 8, shape: 'wall_8', color: '#dc2626', pos: [-5.0, 1.2, 0], rot: [0, Math.PI / 2, 0] },
        { id: 3, name: 'קורת קיר ימני מחוזק', studCount: 8, studLayout: '4 × 2 בליטות', role: 'חיבור קיר תמך ימני ללוח היסודות', formula: '6 + 2 = 8', a: 6, b: 2, ans: 8, shape: 'wall_8', color: '#dc2626', pos: [5.0, 1.2, 0], rot: [0, Math.PI / 2, 0] },
        { id: 4, name: 'קיר אחורי משולב', studCount: 8, studLayout: '4 × 2 בליטות', role: 'סגירת הקיר האחורי בין שני קירות התמך', formula: '5 + 3 = 8', a: 5, b: 3, ans: 8, shape: 'wall_8', color: '#2563eb', pos: [0, 1.2, -5.0], rot: [0, 0, 0] },
        { id: 5, name: 'עמוד כניסה קדמי שמאלי', studCount: 4, studLayout: '2 × 2 בליטות', role: 'עמוד תמך קדמי לפתח הכניסה והדלת', formula: '2 + 2 = 4', a: 2, b: 2, ans: 4, shape: 'column_4', color: '#facc15', pos: [-3.8, 1.2, 5.0], rot: [0, 0, 0] },
        { id: 6, name: 'עמוד כניסה קדמי ימני', studCount: 4, studLayout: '2 × 2 בליטות', role: 'עמוד תמך קדמי ימני למשקוף הכניסה', formula: '3 + 1 = 4', a: 3, b: 1, ans: 4, shape: 'column_4', color: '#facc15', pos: [3.8, 1.2, 5.0], rot: [0, 0, 0] },
        { id: 7, name: 'חלון שמאלי מזוגג', studCount: 7, studLayout: 'מסגרת זכוכית 7 בליטות', role: 'התקנת חלון שקוף לאוורור ואור בסדנה', formula: '4 + 3 = 7', a: 4, b: 3, ans: 7, shape: 'window_pane', color: '#38bdf8', pos: [-5.0, 3.0, 0], rot: [0, Math.PI / 2, 0] },
        { id: 8, name: 'חלון ימני מזוגג', studCount: 7, studLayout: 'מסגרת זכוכית 7 בליטות', role: 'התקנת חלון שקוף ימני', formula: '5 + 2 = 7', a: 5, b: 2, ans: 7, shape: 'window_pane', color: '#38bdf8', pos: [5.0, 3.0, 0], rot: [0, Math.PI / 2, 0] },
        { id: 9, name: 'שכבת קיר עליון אחורי', studCount: 9, studLayout: 'קורת סגירה 9 בליטות', role: 'חיזוק החלק העליון של הקיר האחורי', formula: '6 + 3 = 9', a: 6, b: 3, ans: 9, shape: 'wall_8', color: '#2563eb', pos: [0, 3.0, -5.0], rot: [0, 0, 0] },
        { id: 10, name: 'משקוף כניסה מעוצב', studCount: 6, studLayout: 'קורת גישור 6 בליטות', role: 'גישור וקשירת שני עמודי הכניסה מעל הדלת', formula: '4 + 2 = 6', a: 4, b: 2, ans: 6, shape: 'wall_8', color: '#059669', pos: [0, 3.0, 5.0], rot: [0, 0, 0] },
        { id: 11, name: 'מסגרת בסיס גג וכרכוב', studCount: 11, studLayout: 'קורת כרכוב 11 בליטות', role: 'בסיס עליון היקפי להנחת קורות הגמלון', formula: '6 + 5 = 11', a: 6, b: 5, ans: 11, shape: 'wall_8', color: '#d97706', pos: [0, 4.8, 0], rot: [0, 0, 0] },
        { id: 12, name: 'גמלון גג קדמי משופע', studCount: 6, studLayout: 'משולש גמלון 6 בליטות', role: 'הרכבת שיפוע הגג הקדמי לניקוז גשם', formula: '3 + 3 = 6', a: 3, b: 3, ans: 6, shape: 'roof_slope_6', color: '#dc2626', pos: [0, 6.2, 4.0], rot: [0, 0, 0] },
        { id: 13, name: 'גמלון גג אחורי משופע', studCount: 6, studLayout: 'משולש גמלון 6 בליטות', role: 'הרכבת שיפוע הגג האחורי', formula: '4 + 2 = 6', a: 4, b: 2, ans: 6, shape: 'roof_slope_6', color: '#dc2626', pos: [0, 6.2, -4.0], rot: [0, 0, 0] },
        { id: 14, name: 'כנף גג משופעת שמאלית', studCount: 9, studLayout: 'לוח שיפוע 9 בליטות', role: 'סגירת רעפי הגג השמאלי', formula: '5 + 4 = 9', a: 5, b: 4, ans: 9, shape: 'roof_slope_6', color: '#ea580c', pos: [-3.0, 6.2, 0], rot: [0, Math.PI / 2, 0.15] },
        { id: 15, name: 'כנף גג ימנית וארובה פעילה', studCount: 10, studLayout: 'לוח רעפים וארובה 10 בליטות', role: 'השלמת הגג והתקנת ארובת עשן לסדנה', formula: '7 + 3 = 10', a: 7, b: 3, ans: 10, shape: 'roof_slope_6', color: '#ea580c', pos: [3.0, 6.2, 0], rot: [0, -Math.PI / 2, -0.15] }
      ]
    },

    // 2. TIMBER SAWMILL & CIRCULAR SAW (PARADIGM 2 - TECHNICAL MACHINERY / 8 STEPS)
    sawmill_machine: {
      id: 'sawmill_machine',
      name: 'מנסרת בולי עץ ולהב הידראולי',
      icon: '🪓',
      type: 'machine',
      roleDescription: 'הרכבת מנגנון ניסור טכני: מנוע, ציר הנעה, להב מסור עגול ומסילת הזנת בולי עץ',
      rewardResource: 'wood',
      rewardAmount: 50,
      steps: [
        { id: 1, name: 'בסיס פלדה מסיבי', studCount: 12, studLayout: '6 × 2 בליטות פלדה', role: 'תושבת פלדה עמידה לרעידות המנוע', formula: '6 + 6 = 12', a: 6, b: 6, ans: 12, shape: 'baseplate_12', color: '#334155', pos: [0, 0.3, 0], rot: [0, 0, 0] },
        { id: 2, name: 'בלוק מנוע ותיבת הילוכים', studCount: 8, studLayout: 'בלוק מנוע 8 בליטות', role: 'מנוע חשמלי המספק כוח סיבוב לציר המסור', formula: '4 + 4 = 8', a: 4, b: 4, ans: 8, shape: 'block_4', color: '#2563eb', pos: [-3.8, 1.4, 0], rot: [0, 0, 0] },
        { id: 3, name: 'מסילת גלגלות להזנת בולי עץ', studCount: 8, studLayout: 'מסילה 8 בליטות', role: 'גלגלות הזנה המסיעות את בול העץ לעבר הלהב', formula: '5 + 3 = 8', a: 5, b: 3, ans: 8, shape: 'beam_8', color: '#b45309', pos: [2.5, 1.2, 0], rot: [0, 0, 0] },
        { id: 4, name: 'עמוד ציר ותושבת מסור', studCount: 6, studLayout: 'עמוד ציר 6 בליטות', role: 'תושבת אנכית המחזיקה את ציר הסיבוב המרכזי', formula: '3 + 3 = 6', a: 3, b: 3, ans: 6, shape: 'column_4', color: '#64748b', pos: [0, 2.4, 0], rot: [0, 0, 0] },
        { id: 5, name: 'להב מסור עגול כרום מהיר', studCount: 10, studLayout: 'להב שיניים 10T כרום', role: 'להב מסור מסתובב החותך את גזעי העץ לקרשים', formula: '5 + 5 = 10', a: 5, b: 5, ans: 10, shape: 'saw_blade_gear', color: '#f8fafc', pos: [0, 3.8, 0], rot: [Math.PI / 2, 0, 0] },
        { id: 6, name: 'מהדק בטיחות לבולי עץ', studCount: 6, studLayout: 'מהדק 6 בליטות', role: 'תופסן בטיחותי המונע תזוזה של העץ בזמן הניסור', formula: '2 + 4 = 6', a: 2, b: 4, ans: 6, shape: 'brick_4', color: '#f59e0b', pos: [2.5, 2.6, -1.8], rot: [0, 0, 0] },
        { id: 7, name: 'מגלשת יציאת קרשים מנוסרים', studCount: 7, studLayout: 'מגלשה 7 בליטות', role: 'מסוע משופע המוביל קרשים מנוסרים לאיסוף', formula: '4 + 3 = 7', a: 4, b: 3, ans: 7, shape: 'beam_6', color: '#d97706', pos: [4.8, 1.8, 0], rot: [0, 0, -Math.PI / 8] },
        { id: 8, name: 'מתג חירום ומנורת בקרה', studCount: 2, studLayout: 'מתג 2 בליטות אדום', role: 'מפסק הפעלה ומתג בטיחות לכיבוי חירום', formula: '1 + 1 = 2', a: 1, b: 1, ans: 2, shape: 'brick_2', color: '#ef4444', pos: [-3.8, 2.8, 1.2], rot: [0, 0, 0] }
      ]
    },

    // 3. CHICKEN COOP & AUTOMATIC FEEDER (PARADIGM 2 - 8 STEPS)
    chicken_coop: {
      id: 'chicken_coop',
      name: 'לול תרנגולות ומזין ביצים אוטומטי',
      icon: '🐔',
      type: 'machine',
      roleDescription: 'בניית לול מוגבה על עמודים עם מזין תבואה אוטומטי ותאי הטלה',
      rewardResource: 'eggs',
      rewardAmount: 30,
      steps: [
        { id: 1, name: 'בסיס עץ מוגבה על עמודים', studCount: 8, studLayout: 'משטח 8 בליטות', role: 'רצפת לול מוגבהת המגינה מפני מזיקים ולחות', formula: '4 + 4 = 8', a: 4, b: 4, ans: 8, shape: 'beam_8', color: '#92400e', pos: [0, 0.9, 0], rot: [0, 0, 0] },
        { id: 2, name: '4 רגלי עמודים מחוזקים', studCount: 4, studLayout: '4 עמודי תמך', role: 'עמודי יציבות המקבעים את הלול באדמה', formula: '2 + 2 = 4', a: 2, b: 2, ans: 4, shape: 'column_4', color: '#78350f', pos: [0, 0.2, 0], rot: [0, Math.PI / 2, 0] },
        { id: 3, name: 'תא הטלה שמאלי', studCount: 5, studLayout: 'תא הטלה 5 בליטות', role: 'תא מרופד לקילוח והטלת ביצים', formula: '3 + 2 = 5', a: 3, b: 2, ans: 5, shape: 'block_4', color: '#dc2626', pos: [-2.6, 2.0, 0], rot: [0, 0, 0] },
        { id: 4, name: 'תא הטלה ימני', studCount: 6, studLayout: 'תא הטלה 6 בליטות', role: 'תא הטלה נוסף המכפיל את קצב הביצים', formula: '3 + 3 = 6', a: 3, b: 3, ans: 6, shape: 'block_4', color: '#dc2626', pos: [2.6, 2.0, 0], rot: [0, 0, 0] },
        { id: 5, name: 'מיכל מזין תבואה אוטומטי', studCount: 5, studLayout: 'משפך הזנה 5 בליטות', role: 'מיכל גרגירי תירס המפזר מזון באופן אוטומטי', formula: '2 + 3 = 5', a: 2, b: 3, ans: 5, shape: 'column_4', color: '#facc15', pos: [0, 2.2, -2.0], rot: [0, 0, 0] },
        { id: 6, name: 'מגירת איסוף ביצים מרופדת', studCount: 6, studLayout: 'מגש איסוף 6 בליטות', role: 'מסילה משופעת המגלגלת את הביצים לאיסוף בטוח', formula: '4 + 2 = 6', a: 4, b: 2, ans: 6, shape: 'beam_6', color: '#fde047', pos: [0, 1.6, 2.0], rot: [0, 0, 0] },
        { id: 7, name: 'גג עמיד לגשם ושמש', studCount: 8, studLayout: 'גג ירוק 8 בליטות', role: 'גג אטום המגן על התרנגולות מפני מזג האוויר', formula: '5 + 3 = 8', a: 5, b: 3, ans: 8, shape: 'roof_slope_6', color: '#16a34a', pos: [0, 3.6, 0], rot: [0, 0, 0] },
        { id: 8, name: 'כבש טיפוס לתרנגולות', studCount: 3, studLayout: 'סולם שלבים 3 בליטות', role: 'כבש עץ המאפשר לתרנגולות להיכנס ולצאת בקלות', formula: '2 + 1 = 3', a: 2, b: 1, ans: 3, shape: 'beam_6', color: '#b45309', pos: [0, 0.6, 3.6], rot: [Math.PI / 6, 0, 0] }
      ]
    },

    // 4. DAIRY COW & MILKING STATION (PARADIGM 2 - 8 STEPS)
    dairy_milking_station: {
      id: 'dairy_milking_station',
      name: 'מחלבה ומכונת חליבה פנאומטית',
      icon: '🥛',
      type: 'machine',
      roleDescription: 'בניית מתקן חליבה היגייני עם משאבת ואקום, צינורות זרימה ומיכל קירור נירוסטה',
      rewardResource: 'milk',
      rewardAmount: 25,
      steps: [
        { id: 1, name: 'משטח בטון היגייני', studCount: 12, studLayout: 'משטח בטון 12 בליטות', role: 'רצפת בטון נקייה וקלה לשטיפה וחיטוי', formula: '6 + 6 = 12', a: 6, b: 6, ans: 12, shape: 'baseplate_12', color: '#64748b', pos: [0, 0.3, 0], rot: [0, 0, 0] },
        { id: 2, name: 'משאבת ואקום חשמלית', studCount: 8, studLayout: 'משאבה 8 בליטות', role: 'משאבת לחץ שלילי לשאיבת חלב עדינה ובטוחה', formula: '4 + 4 = 8', a: 4, b: 4, ans: 8, shape: 'block_4', color: '#0284c7', pos: [-3.8, 1.4, 0], rot: [0, 0, 0] },
        { id: 3, name: 'מיכל חלב מנירוסטה מלוטשת', studCount: 8, studLayout: 'מיכל נירוסטה 8 בליטות', role: 'מיכל אחסון מבודד השומר על קור וטריות החלב', formula: '5 + 3 = 8', a: 5, b: 3, ans: 8, shape: 'column_4', color: '#e2e8f0', pos: [3.6, 2.0, 0], rot: [0, 0, 0] },
        { id: 4, name: 'מעקה תא חליבה בטוח', studCount: 7, studLayout: 'מעקה בטיחות 7 בליטות', role: 'תא מנוחה מרווח המאבטח את הפרה בנוחות', formula: '4 + 3 = 7', a: 4, b: 3, ans: 7, shape: 'beam_8', color: '#38bdf8', pos: [0, 1.8, 2.0], rot: [0, 0, 0] },
        { id: 5, name: 'גלגל פולסטור ומד לחץ', studCount: 6, studLayout: 'מד לחץ 6 שיניים', role: 'מנגנון פולסים המווסת את זרימת הוואקום', formula: '3 + 3 = 6', a: 3, b: 3, ans: 6, shape: 'saw_blade_gear', color: '#f59e0b', pos: [-3.8, 2.8, 0], rot: [Math.PI / 2, 0, 0] },
        { id: 6, name: 'צינור שאיבה שקוף', studCount: 4, studLayout: 'צינור זכוכית 4 בליטות', role: 'צינור שקוף המאפשר בקרה על זרימת החלב', formula: '2 + 2 = 4', a: 2, b: 2, ans: 4, shape: 'window_pane', color: '#67e8f9', pos: [0, 2.8, 0], rot: [0, 0, 0] },
        { id: 7, name: 'שוקת מזון ותערובת', studCount: 9, studLayout: 'שוקת מזון 9 בליטות', role: 'מיכל אספקה של חציר ומזון עשיר בוויטמינים', formula: '4 + 5 = 9', a: 4, b: 5, ans: 9, shape: 'block_4', color: '#16a34a', pos: [0, 3.8, -1.8], rot: [0, 0, 0] },
        { id: 8, name: 'מד זרימה ואיכות חלב', studCount: 3, studLayout: 'חיישן דיגיטלי 3 בליטות', role: 'מד זרימה דיגיטלי המודד את ליטרים שנחלבו', formula: '1 + 2 = 3', a: 1, b: 2, ans: 3, shape: 'brick_2', color: '#22c55e', pos: [3.6, 3.4, 0], rot: [0, 0, 0] }
      ]
    },

    // 5. WINDMILL & GRAIN MILL (PARADIGM 2 - 8 STEPS)
    windmill: {
      id: 'windmill',
      name: 'טחנת רוח כפרית וכנפיים מסתובבות',
      icon: '💨',
      type: 'machine',
      roleDescription: 'בניית מגדל טחנה מתומן, ציר תמסורת מרכזי ו-4 כנפי מפרש מסתובבות',
      rewardResource: 'flour',
      rewardAmount: 25,
      steps: [
        { id: 1, name: 'יסודות אבן מתומנים', studCount: 12, studLayout: 'יסוד אבן 12 בליטות', role: 'בסיס אבן עבה ועמיד בפני רוחות חזקות', formula: '6 + 6 = 12', a: 6, b: 6, ans: 12, shape: 'baseplate_12', color: '#475569', pos: [0, 0.3, 0], rot: [0, 0, 0] },
        { id: 2, name: 'קומת טחינה תחתונה', studCount: 8, studLayout: 'קומת קרקע 8 בליטות', role: 'חדר טחינה ראשי עם פתח איסוף שקי קמח', formula: '4 + 4 = 8', a: 4, b: 4, ans: 8, shape: 'block_4', color: '#f8fafc', pos: [0, 1.4, 0], rot: [0, 0, 0] },
        { id: 3, name: 'פיר המגדל העליון', studCount: 6, studLayout: 'פיר מגדל 6 בליטות', role: 'מגדל אנכי המעביר את תנועת הכנפיים לריחיים', formula: '3 + 3 = 6', a: 3, b: 3, ans: 6, shape: 'column_4', color: '#f8fafc', pos: [0, 3.0, 0], rot: [0, 0, 0] },
        { id: 4, name: 'אבן ריחיים לטחינת קמח', studCount: 6, studLayout: 'אבן ריחיים 6 בליטות', role: 'שתי אבני גרניט מסתובבות לטחינת גרגירי חיטה דקים', formula: '2 + 4 = 6', a: 2, b: 4, ans: 6, shape: 'block_4', color: '#94a3b8', pos: [0, 1.4, 2.4], rot: [0, 0, 0] },
        { id: 5, name: 'ציר כנפיים ותמסורת עץ', studCount: 8, studLayout: 'גלגל תמסורת 8 שיניים', role: 'גלגל שיניים ענק ההופך את כוח הרוח לתנועה', formula: '5 + 3 = 8', a: 5, b: 3, ans: 8, shape: 'saw_blade_gear', color: '#d97706', pos: [0, 4.6, 0], rot: [0, 0, 0] },
        { id: 6, name: '4 כנפי מפרש לבנות - ציר א', studCount: 11, studLayout: 'כנפיים 11 בליטות', role: 'מפרשי בד לבנים הלוכדים את משב הרוח', formula: '5 + 6 = 11', a: 5, b: 6, ans: 11, shape: 'beam_11', color: '#ffffff', pos: [0, 4.6, 1.6], rot: [0, 0, Math.PI / 4] },
        { id: 7, name: '4 כנפי מפרש לבנות - ציר ב', studCount: 11, studLayout: 'כנפיים צולבות 11 בליטות', role: 'כנפיים צולבות המבטיחות סיבוב רציף וחלק', formula: '5 + 6 = 11', a: 5, b: 6, ans: 11, shape: 'beam_11', color: '#ffffff', pos: [0, 4.6, 1.6], rot: [0, 0, -Math.PI / 4] },
        { id: 8, name: 'משפך הזנת גרגירי חיטה', studCount: 7, studLayout: 'משפך הזנה 7 בליטות', role: 'משפך עליון המזין את הגרגירים היישר בין האבנים', formula: '4 + 3 = 7', a: 4, b: 3, ans: 7, shape: 'roof_slope_6', color: '#f59e0b', pos: [0, 3.0, 2.4], rot: [0, 0, 0] }
      ]
    }
  };

  // Database alias support
  const BUILDINGS_DATABASE = BUILDING_BLUEPRINTS_25;
  BUILDINGS_DATABASE.farmhouse = BUILDING_BLUEPRINTS_25.carpenter_farmhouse;
  BUILDINGS_DATABASE.barn = BUILDING_BLUEPRINTS_25.carpenter_farmhouse;
  BUILDINGS_DATABASE.sawmill = BUILDING_BLUEPRINTS_25.sawmill_machine;
  BUILDINGS_DATABASE.coop = BUILDING_BLUEPRINTS_25.chicken_coop;
  BUILDINGS_DATABASE.cow = BUILDING_BLUEPRINTS_25.dairy_milking_station;
  BUILDINGS_DATABASE.dairy = BUILDING_BLUEPRINTS_25.dairy_milking_station;

  // --- AUDIO & VOICE SYNTHESIS ---
  function playSoundSafe(fnName, param) {
    if (!isSoundEnabled) return;
    if (window.legoSound && typeof window.legoSound[fnName] === 'function') {
      try { window.legoSound[fnName](param); } catch (e) {}
    }
  }

  function speakHebrew(text) {
    if (!isVoiceEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'he-IL';
      utterance.rate = 0.95;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  }

  // --- MASTER 3D PHOTOREALISTIC WORKBENCH & DIRECT SNAP ENGINE ---
  let tableScene, tableCamera, tableRenderer, tableControls;
  let activeBuildingGroup, floatingGhostGroup, dustParticlesGroup, snapFXGroup, minifigGroup, fullTableGroup, studIndicatorsGroup;

  function createWoodTableTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(512, 512, 60, 512, 512, 512);
    grad.addColorStop(0, '#f59e0b');
    grad.addColorStop(0.35, '#d97706');
    grad.addColorStop(0.7, '#b45309');
    grad.addColorStop(1, '#92400e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    for (let r = 40; r < 560; r += 14) {
      ctx.strokeStyle = 'rgba(69, 26, 3, 0.14)';
      ctx.lineWidth = 2 + Math.random() * 2.5;
      ctx.beginPath();
      ctx.arc(512, 512, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (let a = 0; a < Math.PI * 2; a += 0.035) {
      ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(254, 243, 199, 0.06)' : 'rgba(69, 26, 3, 0.07)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(512 + Math.cos(a) * 50, 512 + Math.sin(a) * 50);
      ctx.lineTo(512 + Math.cos(a) * 505, 512 + Math.sin(a) * 505);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  function createSoftShadowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.7)');
    grad.addColorStop(0.4, 'rgba(15, 23, 42, 0.35)');
    grad.addColorStop(0.8, 'rgba(15, 23, 42, 0.08)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  function buildFull3DWoodenTable() {
    const tableGroup = new THREE.Group();
    const woodTex = createWoodTableTexture();

    const tableWoodMat = new THREE.MeshPhysicalMaterial({
      map: woodTex,
      roughness: 0.32,
      metalness: 0.04,
      clearcoat: 0.6,
      clearcoatRoughness: 0.12
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.22,
      metalness: 0.88
    });

    // 1. Table Top Disc
    const topGeom = new THREE.CylinderGeometry(21, 21, 1.4, 48);
    const topMesh = new THREE.Mesh(topGeom, tableWoodMat);
    topMesh.position.y = 0.7;
    topMesh.receiveShadow = true;
    topMesh.castShadow = true;
    tableGroup.add(topMesh);

    // 2. Table Under-Rim
    const apronGeom = new THREE.CylinderGeometry(17.5, 17.5, 1.0, 36);
    const apronMesh = new THREE.Mesh(apronGeom, tableWoodMat);
    apronMesh.position.y = -0.5;
    apronMesh.castShadow = true;
    tableGroup.add(apronMesh);

    // 3. 4 Solid Oak Legs with Brass Caps
    const legPositions = [
      [-10.5, -7.0, -10.5],
      [10.5, -7.0, -10.5],
      [-10.5, -7.0, 10.5],
      [10.5, -7.0, 10.5]
    ];

    legPositions.forEach(([lx, ly, lz]) => {
      const legGeom = new THREE.BoxGeometry(2.2, 13, 2.2);
      const legMesh = new THREE.Mesh(legGeom, tableWoodMat);
      legMesh.position.set(lx, ly, lz);
      legMesh.castShadow = true;
      legMesh.receiveShadow = true;
      tableGroup.add(legMesh);

      const footGeom = new THREE.BoxGeometry(2.35, 1.2, 2.35);
      const footMesh = new THREE.Mesh(footGeom, brassMat);
      footMesh.position.set(lx, ly - 6.0, lz);
      footMesh.castShadow = true;
      tableGroup.add(footMesh);
    });

    // 4. Cross Bracing
    const b1Geom = new THREE.BoxGeometry(21, 0.8, 1.4);
    const b1 = new THREE.Mesh(b1Geom, tableWoodMat);
    b1.position.set(0, -9.5, 0);
    b1.rotation.y = Math.PI / 4;
    tableGroup.add(b1);

    const b2Geom = new THREE.BoxGeometry(21, 0.8, 1.4);
    const b2 = new THREE.Mesh(b2Geom, tableWoodMat);
    b2.position.set(0, -9.5, 0);
    b2.rotation.y = -Math.PI / 4;
    tableGroup.add(b2);

    // 5. Soft Contact Shadow on Floor Under Table
    const shadowTex = createSoftShadowTexture();
    const floorShadowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 32),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.65, depthWrite: false })
    );
    floorShadowMesh.rotation.x = -Math.PI / 2;
    floorShadowMesh.position.y = -13.5;
    tableGroup.add(floorShadowMesh);

    return tableGroup;
  }

  function buildLegoMinifigure() {
    const fig = new THREE.Group();

    const yellowSkinMat = new THREE.MeshPhysicalMaterial({ color: 0xfacc15, roughness: 0.16, clearcoat: 0.95, clearcoatRoughness: 0.08 });
    const redShirtMat = new THREE.MeshPhysicalMaterial({ color: 0xdc2626, roughness: 0.18, clearcoat: 0.9 });
    const bluePantsMat = new THREE.MeshPhysicalMaterial({ color: 0x1d4ed8, roughness: 0.18, clearcoat: 0.9 });
    const blondeHairMat = new THREE.MeshPhysicalMaterial({ color: 0xfde047, roughness: 0.3, clearcoat: 0.75 });

    const lLegGeom = new THREE.BoxGeometry(0.7, 1.4, 0.75);
    const leftLeg = new THREE.Mesh(lLegGeom, bluePantsMat);
    leftLeg.position.set(-0.42, 0.7, 0);
    leftLeg.castShadow = true;
    fig.add(leftLeg);

    const rightLeg = new THREE.Mesh(lLegGeom, bluePantsMat);
    rightLeg.position.set(0.42, 0.7, 0);
    rightLeg.castShadow = true;
    fig.add(rightLeg);

    const hipsGeom = new THREE.BoxGeometry(1.6, 0.4, 0.76);
    const hips = new THREE.Mesh(hipsGeom, bluePantsMat);
    hips.position.set(0, 1.5, 0);
    fig.add(hips);

    const torsoGeom = new THREE.BoxGeometry(1.65, 1.5, 0.85);
    const torso = new THREE.Mesh(torsoGeom, redShirtMat);
    torso.position.set(0, 2.45, 0);
    torso.castShadow = true;
    fig.add(torso);

    const armGeom = new THREE.CylinderGeometry(0.24, 0.22, 1.2, 12);
    const leftArm = new THREE.Mesh(armGeom, redShirtMat);
    leftArm.position.set(-1.05, 2.3, 0.2);
    leftArm.rotation.x = -Math.PI / 4;
    leftArm.rotation.z = Math.PI / 10;
    fig.add(leftArm);

    const rightArm = new THREE.Mesh(armGeom, redShirtMat);
    rightArm.position.set(1.05, 2.5, 0.5);
    rightArm.rotation.x = -Math.PI / 2.5;
    rightArm.rotation.z = -Math.PI / 8;
    fig.add(rightArm);

    const handGeom = new THREE.TorusGeometry(0.18, 0.08, 8, 12, Math.PI * 1.5);
    const rightHand = new THREE.Mesh(handGeom, yellowSkinMat);
    rightHand.position.set(1.15, 2.65, 1.2);
    rightHand.rotation.y = Math.PI / 2;
    fig.add(rightHand);

    const leftHand = new THREE.Mesh(handGeom, yellowSkinMat);
    leftHand.position.set(-1.15, 1.7, 0.6);
    leftHand.rotation.y = -Math.PI / 2;
    fig.add(leftHand);

    const headGeom = new THREE.CylinderGeometry(0.48, 0.48, 0.75, 18);
    const head = new THREE.Mesh(headGeom, yellowSkinMat);
    head.position.set(0, 3.5, 0);
    head.castShadow = true;
    fig.add(head);

    const hStudGeom = new THREE.CylinderGeometry(0.22, 0.22, 0.2, 12);
    const hStud = new THREE.Mesh(hStudGeom, yellowSkinMat);
    hStud.position.set(0, 3.95, 0);
    fig.add(hStud);

    const hairGeom = new THREE.SphereGeometry(0.55, 12, 12, 0, Math.PI * 2, 0, Math.PI / 1.7);
    const hair = new THREE.Mesh(hairGeom, blondeHairMat);
    hair.position.set(0, 3.7, 0);
    hair.scale.set(1.05, 0.8, 1.1);
    fig.add(hair);

    const miniBrickGeom = new THREE.BoxGeometry(0.9, 0.6, 0.9);
    const miniBrickMat = new THREE.MeshPhysicalMaterial({ color: 0xfacc15, roughness: 0.15, clearcoat: 1.0 });
    const miniBrick = new THREE.Mesh(miniBrickGeom, miniBrickMat);
    miniBrick.position.set(1.15, 2.9, 1.4);
    fig.add(miniBrick);

    return fig;
  }

  function init3DTable() {
    const container = $('threeTableContainer');
    if (!container || tableRenderer) return;

    tableScene = new THREE.Scene();
    tableScene.background = null;

    const aspect = container.clientWidth / container.clientHeight || 1;
    tableCamera = new THREE.PerspectiveCamera(40, aspect, 0.1, 1000);
    tableCamera.position.set(0, 15, 23);

    tableRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    tableRenderer.setSize(container.clientWidth, container.clientHeight);
    tableRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    tableRenderer.shadowMap.enabled = true;
    tableRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    tableRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    tableRenderer.toneMappingExposure = 1.15;
    container.appendChild(tableRenderer.domElement);

    tableControls = new THREE.OrbitControls(tableCamera, tableRenderer.domElement);
    tableControls.enableDamping = true;
    tableControls.dampingFactor = 0.06;
    tableControls.maxPolarAngle = Math.PI / 2.05;
    tableControls.minDistance = 10;
    tableControls.maxDistance = 45;
    tableControls.target.set(0, 3.0, 0);

    // Realistic Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xfffaed, 0x64748b, 0.8);
    tableScene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff7ed, 1.85);
    sunLight.position.set(14, 26, 16);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.bias = -0.0003;
    tableScene.add(sunLight);

    const skyFill = new THREE.DirectionalLight(0x93c5fd, 0.65);
    skyFill.position.set(-16, 18, -12);
    tableScene.add(skyFill);

    const rimLight = new THREE.DirectionalLight(0xfde047, 0.95);
    rimLight.position.set(0, 10, -22);
    tableScene.add(rimLight);

    // Table & Base Assembly
    fullTableGroup = buildFull3DWoodenTable();
    tableScene.add(fullTableGroup);

    // Studded Base Plate
    const plateGeom = new THREE.BoxGeometry(19, 0.55, 19);
    const plateMat = new THREE.MeshPhysicalMaterial({ color: 0x15803d, roughness: 0.18, clearcoat: 0.95, reflectivity: 0.92 });
    const plateMesh = new THREE.Mesh(plateGeom, plateMat);
    plateMesh.position.y = 1.65;
    plateMesh.receiveShadow = true;
    plateMesh.castShadow = true;
    tableScene.add(plateMesh);

    const studGeom = new THREE.CylinderGeometry(0.44, 0.44, 0.26, 18);
    const studMat = new THREE.MeshPhysicalMaterial({ color: 0x16a34a, roughness: 0.14, clearcoat: 1.0 });
    for (let r = -4; r <= 4; r += 2) {
      for (let c = -4; c <= 4; c += 2) {
        const stud = new THREE.Mesh(studGeom, studMat);
        stud.position.set(c * 1.9, 1.95, r * 1.9);
        stud.castShadow = true;
        stud.receiveShadow = true;
        tableScene.add(stud);
      }
    }

    // Minifigure Helper
    minifigGroup = buildLegoMinifigure();
    minifigGroup.position.set(10.0, 1.4, 4.5);
    minifigGroup.rotation.y = -Math.PI / 3.2;
    tableScene.add(minifigGroup);

    // Interactive Groups
    activeBuildingGroup = new THREE.Group();
    activeBuildingGroup.position.set(0, 1.95, 0);
    tableScene.add(activeBuildingGroup);

    floatingGhostGroup = new THREE.Group();
    floatingGhostGroup.position.set(0, 1.95, 0);
    tableScene.add(floatingGhostGroup);

    snapFXGroup = new THREE.Group();
    snapFXGroup.position.set(0, 1.95, 0);
    tableScene.add(snapFXGroup);

    studIndicatorsGroup = new THREE.Group();
    studIndicatorsGroup.position.set(0, 1.95, 0);
    tableScene.add(studIndicatorsGroup);

    // Ambient Dust Particles
    const dustGeom = new THREE.BufferGeometry();
    const dustCount = 50;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustPos[i] = (Math.random() - 0.5) * 28;
      dustPos[i + 1] = Math.random() * 18 + 2;
      dustPos[i + 2] = (Math.random() - 0.5) * 28;
    }
    dustGeom.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({ color: 0xfef08a, size: 0.35, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending });
    dustParticlesGroup = new THREE.Points(dustGeom, dustMat);
    tableScene.add(dustParticlesGroup);

    window.addEventListener('resize', onTableResize);
    requestAnimationFrame(animateTable);
  }

  function onTableResize() {
    const container = $('threeTableContainer');
    if (!container || !tableRenderer || !tableCamera) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    tableCamera.aspect = w / h || 1;
    tableCamera.updateProjectionMatrix();
    tableRenderer.setSize(w, h);
  }

  function animateTable() {
    requestAnimationFrame(animateTable);

    if (tableControls) tableControls.update();

    // Floating Ghost & Connection Glow Animation
    if (floatingGhostGroup && floatingGhostGroup.children.length > 0) {
      const time = performance.now() * 0.003;
      floatingGhostGroup.children[0].position.y = (floatingGhostGroup.children[0].userData.baseY || 1.2) + Math.sin(time) * 0.22;
    }

    if (studIndicatorsGroup && studIndicatorsGroup.children.length > 0) {
      const time = performance.now() * 0.005;
      studIndicatorsGroup.children.forEach(ring => {
        ring.material.opacity = 0.5 + Math.sin(time) * 0.4;
      });
    }

    // Minifig breathing
    if (minifigGroup) {
      const time = performance.now() * 0.002;
      minifigGroup.rotation.y = -Math.PI / 3.2 + Math.sin(time) * 0.03;
    }

    // Dust particles
    if (dustParticlesGroup) {
      const positions = dustParticlesGroup.geometry.attributes.position.array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] -= 0.015;
        if (positions[i] < 1.0) positions[i] = 18;
      }
      dustParticlesGroup.geometry.attributes.position.needsUpdate = true;
    }

    // Snap FX Sparkles Physics
    if (snapFXGroup && snapFXGroup.children.length > 0) {
      for (let i = snapFXGroup.children.length - 1; i >= 0; i--) {
        const p = snapFXGroup.children[i];
        p.position.add(p.userData.velocity);
        p.userData.velocity.y -= 0.015;
        p.material.opacity -= 0.025;
        if (p.material.opacity <= 0) {
          snapFXGroup.remove(p);
        }
      }
    }

    if (tableRenderer && tableScene && tableCamera) {
      tableRenderer.render(tableScene, tableCamera);
    }
  }

  function setCameraAngle(type) {
    if (!tableCamera || !tableControls) return;
    if (type === 'front') {
      tableCamera.position.set(0, 8, 24);
    } else if (type === 'top') {
      tableCamera.position.set(0, 28, 0.1);
    } else if (type === 'iso') {
      tableCamera.position.set(16, 16, 18);
    }
    tableControls.target.set(0, 3.0, 0);
    tableControls.update();
    playSoundSafe('playBrickClick');
  }

  // --- BEVELED LEGO MESH BUILDER (AUTHENTIC ABS PLASTIC) ---
  function createBeveledBoxMesh(w, h, d, bevel, mat, isGhost) {
    const group = new THREE.Group();
    const bodyGeom = new THREE.BoxGeometry(w, h, d);
    const body = new THREE.Mesh(bodyGeom, mat);
    body.castShadow = !isGhost;
    body.receiveShadow = !isGhost;
    group.add(body);

    if (!isGhost) {
      const edgeMat = new THREE.MeshPhysicalMaterial({ color: mat.color, roughness: 0.08, clearcoat: 1.0, reflectivity: 1.0 });
      const topRimGeom = new THREE.BoxGeometry(w + 0.04, 0.08, d + 0.04);
      const topRim = new THREE.Mesh(topRimGeom, edgeMat);
      topRim.position.y = h / 2;
      group.add(topRim);
    }

    return { group, body };
  }

  function buildLegoPieceMesh(shape, colorHex, isGhost) {
    const group = new THREE.Group();
    let mat, studMat;

    if (shape === 'window_pane') {
      mat = isGhost
        ? new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.05, transparent: true, opacity: 0.45, transmission: 0.7, ior: 1.5 })
        : new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.04, metalness: 0.05, clearcoat: 1.0, transmission: 0.85, transparent: true, ior: 1.52 });
      studMat = mat;
    } else if (shape === 'saw_blade_gear') {
      mat = isGhost
        ? new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.1, transparent: true, opacity: 0.5, transmission: 0.5 })
        : new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.18, metalness: 0.92, clearcoat: 0.8 });
      studMat = mat;
    } else {
      mat = isGhost
        ? new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.08, clearcoat: 1.0, transparent: true, opacity: 0.52, transmission: 0.65, ior: 1.35 })
        : new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.12, metalness: 0.02, clearcoat: 1.0, clearcoatRoughness: 0.05, reflectivity: 0.95, ior: 1.54, specularIntensity: 1.0 });

      studMat = isGhost ? mat : new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.12, clearcoat: 1.0, reflectivity: 0.95, ior: 1.54 });
    }

    const studGeom = new THREE.CylinderGeometry(0.44, 0.44, 0.28, 18);

    function addStudsGrid(width, depth, topY) {
      const step = 1.8;
      const startX = -((width - 1) * step) / 2;
      const startZ = -((depth - 1) * step) / 2;

      for (let r = 0; r < depth; r++) {
        for (let c = 0; c < width; c++) {
          const stud = new THREE.Mesh(studGeom, studMat);
          stud.position.set(startX + c * step, topY + 0.14, startZ + r * step);
          stud.castShadow = !isGhost;
          stud.receiveShadow = !isGhost;
          group.add(stud);
        }
      }
    }

    if (shape === 'baseplate_12' || shape === 'baseplate_11') {
      const w = 14.0, d = 14.0, h = 0.6;
      const { group: bGroup } = createBeveledBoxMesh(w, h, d, 0.08, mat, isGhost);
      group.add(bGroup);
      addStudsGrid(6, 6, h / 2);
    } else if (shape === 'wall_8' || shape === 'beam_8' || shape === 'beam_11') {
      const w = 12.0, d = 3.2, h = 1.8;
      const { group: bGroup } = createBeveledBoxMesh(w, h, d, 0.08, mat, isGhost);
      group.add(bGroup);
      addStudsGrid(6, 2, h / 2);
    } else if (shape === 'wall_6' || shape === 'beam_6') {
      const w = 9.0, d = 3.0, h = 1.8;
      const { group: bGroup } = createBeveledBoxMesh(w, h, d, 0.08, mat, isGhost);
      group.add(bGroup);
      addStudsGrid(4, 2, h / 2);
    } else if (shape === 'brick_4' || shape === 'block_4') {
      const w = 4.2, d = 4.2, h = 1.8;
      const { group: bGroup } = createBeveledBoxMesh(w, h, d, 0.08, mat, isGhost);
      group.add(bGroup);
      addStudsGrid(2, 2, h / 2);
    } else if (shape === 'column_4' || shape === 'beam_4') {
      const w = 6.0, d = 2.4, h = 1.8;
      const { group: bGroup } = createBeveledBoxMesh(w, h, d, 0.08, mat, isGhost);
      group.add(bGroup);
      addStudsGrid(3, 1, h / 2);
    } else if (shape === 'brick_2' || shape === 'connector_2') {
      const w = 3.2, d = 2.0, h = 1.8;
      const { group: bGroup } = createBeveledBoxMesh(w, h, d, 0.08, mat, isGhost);
      group.add(bGroup);
      addStudsGrid(2, 1, h / 2);
    } else if (shape === 'window_pane') {
      const w = 12.0, d = 3.2, h = 1.8;
      const { group: bGroup } = createBeveledBoxMesh(w, h, d, 0.08, mat, isGhost);
      group.add(bGroup);
      addStudsGrid(6, 2, h / 2);
    } else if (shape === 'roof_slope_6' || shape === 'roof_slope_4' || shape === 'roof_peak') {
      const w = 8.0, d = 4.5, h = 2.6;
      const prismGeom = new THREE.ConeGeometry(w / 1.7, h, 4);
      prismGeom.rotateY(Math.PI / 4);
      const body = new THREE.Mesh(prismGeom, mat);
      body.castShadow = !isGhost;
      body.receiveShadow = !isGhost;
      group.add(body);
    } else if (shape === 'saw_blade_gear' || shape === 'gear_4') {
      const gearGroup = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 0.4, 24), mat);
      body.castShadow = !isGhost;
      body.receiveShadow = !isGhost;
      gearGroup.add(body);
      for (let i = 0; i < 12; i++) {
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.4, 0.7), mat);
        const ang = (i / 12) * Math.PI * 2;
        tooth.position.set(Math.cos(ang) * 2.9, 0, Math.sin(ang) * 2.9);
        tooth.rotation.y = ang + Math.PI / 6;
        tooth.castShadow = !isGhost;
        gearGroup.add(tooth);
      }
      group.add(gearGroup);
    } else {
      const w = 4.0, d = 4.0, h = 1.8;
      const { group: bGroup } = createBeveledBoxMesh(w, h, d, 0.08, mat, isGhost);
      group.add(bGroup);
      addStudsGrid(2, 2, h / 2);
    }

    return group;
  }

  // --- GLOWING STUD-LOCK CONNECTION INDICATORS ---
  function showStudConnectionGuides(targetPos) {
    if (!studIndicatorsGroup) return;
    while (studIndicatorsGroup.children.length > 0) studIndicatorsGroup.remove(studIndicatorsGroup.children[0]);

    const ringGeom = new THREE.RingGeometry(0.5, 0.85, 18);
    ringGeom.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.85, side: THREE.DoubleSide });

    for (let ox = -1.8; ox <= 1.8; ox += 1.8) {
      for (let oz = -0.9; oz <= 0.9; oz += 1.8) {
        const ring = new THREE.Mesh(ringGeom, ringMat.clone());
        ring.position.set(targetPos[0] + ox, targetPos[1] + 0.02, targetPos[2] + oz);
        studIndicatorsGroup.add(ring);
      }
    }
  }

  function clearStudConnectionGuides() {
    if (!studIndicatorsGroup) return;
    while (studIndicatorsGroup.children.length > 0) studIndicatorsGroup.remove(studIndicatorsGroup.children[0]);
  }

  // --- SNAP SPARKLE BURST FX ---
  function triggerSnapSparkleFX(pos) {
    if (!snapFXGroup) return;
    const count = 28;
    for (let i = 0; i < count; i++) {
      const pGeom = new THREE.SphereGeometry(0.22, 8, 8);
      const pMat = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.35 ? 0xfde047 : 0x38bdf8,
        transparent: true,
        opacity: 1.0
      });
      const pMesh = new THREE.Mesh(pGeom, pMat);
      pMesh.position.copy(pos);
      pMesh.userData = {
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.6,
          0.25 + Math.random() * 0.5,
          (Math.random() - 0.5) * 0.6
        )
      };
      snapFXGroup.add(pMesh);
    }
  }

  // --- STEP RENDERING & PHYSICAL CONNECTION DOCK ---
  function renderCurrentStep() {
    const curBlueprint = BUILDING_BLUEPRINTS_25[activeBuildingId] || BUILDING_BLUEPRINTS_25.carpenter_farmhouse;
    const curPart = curBlueprint.steps[currentStepIndex];
    if (!curPart) {
      handleBuildingCompleted();
      return;
    }

    // Update UI Card Header with Role & Connection Description
    if ($('curPartIcon')) $('curPartIcon').innerText = (curBlueprint.icon || '🧱') + ' חלק ' + (currentStepIndex + 1) + ' מתוך ' + curBlueprint.steps.length;
    if ($('curPartName')) $('curPartName').innerText = curPart.name + ' (' + curPart.studLayout + ')';
    if ($('snapCountVal')) $('snapCountVal').innerText = (currentStepIndex + 1) + ' / ' + curBlueprint.steps.length;

    // Update Math Card with Mechanical Engineering Role
    if ($('valA')) $('valA').innerText = curPart.a;
    if ($('valB')) $('valB').innerText = curPart.b;
    if ($('answerDisplay')) $('answerDisplay').innerText = '?';

    const [gx, gy, gz] = curPart.pos || [0, 0, 0];
    const [rx, ry, rz] = curPart.rot || [0, 0, 0];

    // Holographic Ghost Piece
    if (floatingGhostGroup) {
      while (floatingGhostGroup.children.length > 0) floatingGhostGroup.remove(floatingGhostGroup.children[0]);
      const ghostMesh = buildLegoPieceMesh(curPart.shape, curPart.color, true);
      ghostMesh.position.set(gx, gy + 1.2, gz);
      ghostMesh.rotation.set(rx, ry, rz);
      ghostMesh.userData = { baseY: gy + 1.2 };
      floatingGhostGroup.add(ghostMesh);
    }

    // Show glowing stud connection points on the base layer
    showStudConnectionGuides([gx, gy, gz]);

    populateBottomDockForPart(curPart);
    isStepSolved = false;
  }

  function populateBottomDockForPart(curPart) {
    const dock = $('dockBricksRow');
    if (!dock) return;
    dock.innerHTML = '';

    const correctAns = curPart.ans;
    const options = [correctAns, correctAns - 2, correctAns + 3, correctAns + 1]
      .filter((v, i, a) => v > 0 && a.indexOf(v) === i)
      .slice(0, 4)
      .sort(() => Math.random() - 0.5);

    options.forEach(ans => {
      const isCorrect = (ans === correctAns);
      const btn = document.createElement('div');
      btn.className = 'lego-piece-card-dock';
      btn.style.borderColor = isCorrect ? '#38bdf8' : '#64748b';

      // Stud Preview Graphic dots
      let studDots = '';
      const dotCount = Math.min(ans, 12);
      for (let d = 0; d < dotCount; d++) {
        studDots += '<span class="stud-preview-dot" style="background: ' + (isCorrect ? curPart.color : '#94a3b8') + ';"></span>';
      }

      btn.innerHTML = `
        <div class="card-studs-row">${studDots}</div>
        <div class="card-piece-title">${isCorrect ? curPart.name : 'לבנת לגו ' + ans + ' בליטות'}</div>
        <div class="card-equation-tag">${isCorrect ? (curPart.a + ' + ' + curPart.b + ' = ' + ans) : 'גודל: ' + ans + ' בליטות'}</div>
        <div class="card-action-hint">👆 לחץ לחיבור שקע-תקע</div>
      `;

      btn.onclick = () => {
        if (isCorrect) {
          btn.style.transform = 'scale(0.95)';
          handleCorrectAnswer(ans, curPart);
        } else {
          handleWrongAnswer(btn);
        }
      };
      dock.appendChild(btn);
    });
  }

  function handleCorrectAnswer(ans, curPart) {
    if (isStepSolved) return;
    isStepSolved = true;

    playSoundSafe('playSnapClick', 1.2);
    playSoundSafe('playCelebrationJingle');

    const answerDisplay = $('answerDisplay');
    if (answerDisplay) answerDisplay.textContent = ans;

    const mathCard = $('mathCard');
    if (mathCard) {
      mathCard.classList.add('solved-pulse');
      setTimeout(() => mathCard.classList.remove('solved-pulse'), 800);
    }

    // Remove Floating Ghost Piece & Connection Guides
    if (floatingGhostGroup) {
      while (floatingGhostGroup.children.length > 0) floatingGhostGroup.remove(floatingGhostGroup.children[0]);
    }
    clearStudConnectionGuides();

    // Target 3D coordinates & rotation
    const [tx, ty, tz] = curPart.pos || [0, 0, 0];
    const [rx, ry, rz] = curPart.rot || [0, 0, 0];

    // Build the SOLID, PERMANENT LEGO PIECE with EXACT GEOMETRY
    const solidPieceGroup = buildLegoPieceMesh(curPart.shape, curPart.color, false);
    solidPieceGroup.rotation.set(rx, ry, rz);

    // Spawns directly vertically above its target spot
    const dropHeight = 10.0;
    solidPieceGroup.position.set(tx, ty + dropHeight, tz);
    activeBuildingGroup.add(solidPieceGroup);

    let startY = ty + dropHeight;
    let targetY = ty;
    let startTime = performance.now();
    let duration = 380;

    function snapDropAnim(now) {
      let progress = Math.min((now - startTime) / duration, 1.0);
      let ease = Math.sin(progress * Math.PI / 2);
      solidPieceGroup.position.y = startY + (targetY - startY) * ease;

      if (progress < 1.0) {
        requestAnimationFrame(snapDropAnim);
      } else {
        solidPieceGroup.position.y = targetY;
        playSoundSafe('playSnapClick', 1.4);
        triggerSnapSparkleFX(new THREE.Vector3(tx, ty + 0.6, tz));
      }
    }
    requestAnimationFrame(snapDropAnim);

    // Rewards & Score
    coinsStock += 50;
    streak++;
    totalSolved++;
    updateWarehouseUI();

    spawnFloatingResourceText('🔒 ננעל בהצלחה! ' + curPart.name + ' חוברו ב-' + ans + ' בליטות (+50 🪙)', window.innerWidth / 2, window.innerHeight / 2);

    const curBlueprint = BUILDING_BLUEPRINTS_25[activeBuildingId] || BUILDING_BLUEPRINTS_25.carpenter_farmhouse;
    if (currentStepIndex + 1 < curBlueprint.steps.length) {
      setTimeout(() => {
        currentStepIndex++;
        renderCurrentStep();
      }, 1300);
    } else {
      setTimeout(handleBuildingCompleted, 1100);
    }
  }

  function handleWrongAnswer(btn) {
    playSoundSafe('playErrorSound');
    btn.style.borderColor = '#ef4444';
    btn.style.transform = 'translateX(6px)';
    setTimeout(() => btn.style.transform = 'translateX(-6px)', 100);
    setTimeout(() => btn.style.transform = 'none', 200);
    spawnFloatingResourceText('מספר הבליטות אינו תואם לרווח הדרוש! נסה שוב 🤔', window.innerWidth / 2, window.innerHeight * 0.4);
  }

  function handleBuildingCompleted() {
    const modal = $('buildingCompleteModal');
    if (!modal) return;
    playSoundSafe('playVictoryFanfare');

    completedStructures[activeBuildingId] = true;

    const curBlueprint = BUILDING_BLUEPRINTS_25[activeBuildingId] || BUILDING_BLUEPRINTS_25.carpenter_farmhouse;
    if ($('completeBuildingIcon')) $('completeBuildingIcon').textContent = curBlueprint.icon || '🏆';
    if ($('completeBuildingTitle')) $('completeBuildingTitle').textContent = '🌟 ' + curBlueprint.name + ' הושלם והותקן במיני-מפה!';

    modal.style.display = 'flex';
  }

  function spawnFloatingResourceText(text, clientX, clientY) {
    const el = document.createElement('div');
    el.className = 'floating-res-pill';
    el.innerText = text;
    el.style.left = (clientX - 60) + 'px';
    el.style.top = (clientY - 20) + 'px';
    document.body.appendChild(el);
    setTimeout(() => {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }, 1800);
  }

  function updateWarehouseUI() {
    if ($('whCoinsVal')) $('whCoinsVal').textContent = coinsStock;
    if ($('whXpVal')) $('whXpVal').textContent = xpStock;
    if ($('streakVal')) $('streakVal').textContent = streak;
    if ($('totalSolvedVal')) $('totalSolvedVal').textContent = totalSolved;

    Object.keys(inventory).forEach(key => {
      const el = $('resCount_' + key);
      if (el) el.textContent = inventory[key];
    });
  }

  window.sellResource = function (resName, price) {
    if (inventory[resName] && inventory[resName] >= 5) {
      inventory[resName] -= 5;
      coinsStock += price;
      playSoundSafe('playVictoryFanfare');
      spawnFloatingResourceText('מכרת 5 ' + resName + ' ב-' + price + ' 🪙!', window.innerWidth / 2, window.innerHeight / 2);
      updateWarehouseUI();
    } else {
      playSoundSafe('playErrorSound');
      spawnFloatingResourceText('אין מספיק משאבים למכירה!', window.innerWidth / 2, window.innerHeight / 2);
    }
  };

  window.storeResource = function (resName, amount) {
    inventory[resName] = (inventory[resName] || 0) + amount;
    playSoundSafe('playSnapClick', 1.3);
    spawnFloatingResourceText('+' + amount + ' ' + resName + ' נשמר במחסן!', window.innerWidth / 2, window.innerHeight / 2);
    updateWarehouseUI();
  };

  // --- DYNAMIC ZONE SETUP & LIVE OPERATING MACHINES ---
  function loadZoneDiorama(zoneKey) {
    const config = ZONE_CONFIGS[zoneKey] || ZONE_CONFIGS.carpenter_farmhouse;

    if ($('zoneNameHeading')) $('zoneNameHeading').textContent = config.name;
    if ($('zoneRateText')) $('zoneRateText').textContent = config.rateText;
    if ($('zoneDioramaImg')) $('zoneDioramaImg').src = config.imgSrc;

    // Resource Bubbles
    if ($('resBubbleWood')) {
      $('resBubbleWood').style.top = config.res1Top;
      $('resBubbleWood').style.left = config.res1Left;
      if ($('resBubbleWoodVal')) $('resBubbleWoodVal').textContent = config.res1Amount;
    }

    // Anchor Cards
    if ($('anchorBuildingName')) $('anchorBuildingName').textContent = config.mainBuilding.name;
    if ($('btnStartBuildingAssembly')) {
      $('btnStartBuildingAssembly').textContent = config.mainBuilding.btnText;
      $('btnStartBuildingAssembly').onclick = () => selectBuildingAndStart(config.mainBuilding.id);
    }

    if ($('btnStartSawmillAssembly')) {
      $('btnStartSawmillAssembly').textContent = config.machine1.btnText;
      $('btnStartSawmillAssembly').onclick = () => selectBuildingAndStart(config.machine1.id);
    }

    if ($('btnStartAddonAssembly')) {
      $('btnStartAddonAssembly').textContent = config.machine2.btnText;
      $('btnStartAddonAssembly').onclick = () => selectBuildingAndStart(config.machine2.id);
    }

    // Active Machine Live Indicator
    let activeMachineOverlay = $('zoneActiveMachineOverlay');
    if (!activeMachineOverlay) {
      activeMachineOverlay = document.createElement('div');
      activeMachineOverlay.id = 'zoneActiveMachineOverlay';
      activeMachineOverlay.className = 'zone-active-machine-overlay';
      const dioramaContainer = $('zoneDioramaContainer');
      if (dioramaContainer) dioramaContainer.appendChild(activeMachineOverlay);
    }

    if (config.machineType === 'sawmill') {
      activeMachineOverlay.innerHTML = `
        <div class="machine-hud-badge">
          <span class="live-pulse-dot"></span>
          <span class="machine-hud-title">🪓 מנסרת בולי עץ ולהב - פועלת ב-3D</span>
        </div>
        <div class="sawmill-animation-stage">
          <div class="spinning-saw-disc">⚙️</div>
          <div class="conveyor-log">🪵 ➔ 🧱</div>
          <div class="sawdust-particles">✨ 🪵 ✨</div>
        </div>
      `;
    } else if (config.machineType === 'windmill') {
      activeMachineOverlay.innerHTML = `
        <div class="machine-hud-badge">
          <span class="live-pulse-dot"></span>
          <span class="machine-hud-title">💨 טחנת רוח וריחיים - כנפיים מסתובבות</span>
        </div>
        <div class="sawmill-animation-stage">
          <div class="spinning-saw-disc" style="animation-duration: 4s;">💨</div>
          <div class="conveyor-log">🌾 ➔ 🥖</div>
          <div class="sawdust-particles">✨ 🌾 ✨</div>
        </div>
      `;
    } else if (config.machineType === 'coop') {
      activeMachineOverlay.innerHTML = `
        <div class="machine-hud-badge">
          <span class="live-pulse-dot"></span>
          <span class="machine-hud-title">🐔 מזין לול אוטומטי - מפזר תבואה</span>
        </div>
        <div class="sawmill-animation-stage">
          <div class="spinning-saw-disc" style="animation: none; font-size: 2.2rem;">🐔</div>
          <div class="conveyor-log">🌽 ➔ 🥚</div>
          <div class="sawdust-particles">✨ 🥚 ✨</div>
        </div>
      `;
    } else {
      activeMachineOverlay.innerHTML = `
        <div class="machine-hud-badge">
          <span class="live-pulse-dot"></span>
          <span class="machine-hud-title">🥛 מכונת חליבה פנאומטית - שאיבה פעילה</span>
        </div>
        <div class="sawmill-animation-stage">
          <div class="spinning-saw-disc" style="animation: none; font-size: 2.2rem;">🐄</div>
          <div class="conveyor-log">🌿 ➔ 🥛</div>
          <div class="sawdust-particles">✨ 🥛 ✨</div>
        </div>
      `;
    }
  }

  // --- 3-SCREEN ARCHITECTURE & NAVIGATION ---
  function switchScreen(screenName, optZoneKey) {
    const screenTable = $('screenTable');
    const screenMapSite = $('screenMapSite');
    const screenZoneMiniMap = $('screenZoneMiniMap');
    const catalogModal = $('buildingCatalogModal');
    const warehouseModal = $('warehouseModal');

    const btnViewMap = $('btnViewMapSite');
    const btnViewCat = $('btnViewCatalog');
    const btnViewTab = $('btnViewTable');
    const btnViewWh = $('btnViewWarehouse');
    const mathSection = $('mathCardSection');

    // Reset tab active states
    [btnViewMap, btnViewCat, btnViewTab, btnViewWh].forEach(b => b && b.classList.remove('active-seg'));

    // Hide modals when switching screens
    if (screenName !== 'catalog' && catalogModal) catalogModal.style.display = 'none';
    if (screenName !== 'warehouse' && warehouseModal) warehouseModal.style.display = 'none';

    if (screenName === 'table') {
      screenTable && screenTable.classList.add('active-screen');
      screenMapSite && screenMapSite.classList.remove('active-screen');
      if (screenZoneMiniMap) {
        screenZoneMiniMap.style.display = 'none';
        screenZoneMiniMap.classList.remove('active-screen');
      }
      btnViewTab && btnViewTab.classList.add('active-seg');
      mathSection && (mathSection.style.display = 'flex');
      onTableResize();
    } else if (screenName === 'map') {
      screenTable && screenTable.classList.remove('active-screen');
      screenMapSite && screenMapSite.classList.add('active-screen');
      if (screenZoneMiniMap) {
        screenZoneMiniMap.style.display = 'none';
        screenZoneMiniMap.classList.remove('active-screen');
      }
      btnViewMap && btnViewMap.classList.add('active-seg');
      mathSection && (mathSection.style.display = 'none');
    } else if (screenName === 'zone' || screenName === 'screenZoneMiniMap' || screenName === 'catalog') {
      screenTable && screenTable.classList.remove('active-screen');
      screenMapSite && screenMapSite.classList.remove('active-screen');
      if (screenZoneMiniMap) {
        screenZoneMiniMap.style.display = 'flex';
        screenZoneMiniMap.classList.add('active-screen');
      }
      btnViewCat && btnViewCat.classList.add('active-seg');
      mathSection && (mathSection.style.display = 'none');

      loadZoneDiorama(optZoneKey || activeBuildingId);
    } else if (screenName === 'warehouse') {
      btnViewWh && btnViewWh.classList.add('active-seg');
      if (warehouseModal) warehouseModal.style.display = 'flex';
    }

    playSoundSafe('playBrickClick');
  }

  function openModal(id) {
    const m = $(id);
    if (m) m.style.display = 'flex';
    playSoundSafe('playBrickClick');
  }

  function closeModal(id) {
    const m = $(id);
    if (m) m.style.display = 'none';
    playSoundSafe('playBrickClick');
  }

  function selectBuildingAndStart(bId) {
    activeBuildingId = bId || 'carpenter_farmhouse';
    currentStepIndex = 0;
    isStepSolved = false;

    if (activeBuildingGroup) {
      while (activeBuildingGroup.children.length > 0) {
        activeBuildingGroup.remove(activeBuildingGroup.children[0]);
      }
    }

    closeModal('buildingCatalogModal');
    closeModal('buildingCompleteModal');
    closeModal('checkpointActionModal');
    switchScreen('table');
    renderCurrentStep();
    playSoundSafe('playSnapClick', 1.2);
  }

  // --- DIORAMA CHECKPOINTS & HOTSPOTS ---
  function initDioramaHotspots() {
    function openCheckpointModal(title, icon, desc, buildingId, resourceName, resourceAmount, resourceIcon, zoneKey) {
      const modal = $('checkpointActionModal');
      if (!modal) return;
      $('cpModalTitle') && ($('cpModalTitle').textContent = title);
      $('cpModalIcon') && ($('cpModalIcon').textContent = icon);
      $('cpModalDesc') && ($('cpModalDesc').textContent = desc);

      const btnBuild = $('btnCpStartBuild');
      if (btnBuild) {
        btnBuild.textContent = '🛠️ כניסה למיני-מפה והרכבה בשולחן העבודה';
        btnBuild.onclick = () => {
          modal.style.display = 'none';
          switchScreen('zone', zoneKey || buildingId);
        };
      }

      const btnCollect = $('btnCpCollectResource');
      if (btnCollect) {
        btnCollect.textContent = resourceIcon + ' אסוף ' + resourceAmount + ' ' + resourceName;
        btnCollect.onclick = () => {
          modal.style.display = 'none';
          if (resourceName.includes('עץ') || resourceName.includes('קרש')) inventory.wood = (inventory.wood || 0) + resourceAmount;
          else if (resourceName.includes('קמח') || resourceName.includes('חיטה')) inventory.wheat = (inventory.wheat || 0) + resourceAmount;
          else inventory.bricks = (inventory.bricks || 0) + resourceAmount;

          spawnFloatingResourceText('+' + resourceAmount + ' ' + resourceIcon + ' ' + resourceName + ' נאסף!', window.innerWidth / 2, window.innerHeight / 2);
          playSoundSafe('playVictoryFanfare');
          updateWarehouseUI();
        };
      }

      const btnClose = $('btnCpClose');
      if (btnClose) btnClose.onclick = () => { modal.style.display = 'none'; };

      modal.style.display = 'flex';
      playSoundSafe('playBrickClick');
    }

    // 1. 🪚 Carpenter Workshop & Farmhouse
    const carpHotspot = $('hotspotCarpenter') || $('hotspotBarn');
    if (carpHotspot) {
      carpHotspot.onclick = () => {
        openCheckpointModal(
          'סדנת נגר ובית חווה (BrickMind Farm)',
          '🪚',
          'סדנת הנגרות והמבנה המרכזי בעולם החווה! כאן מנסרים קרשי עץ, מרכיבים קורות אלון ופותרים אתגרי חשבון מהנים.',
          'carpenter_farmhouse',
          'קרשי עץ מנוסרים',
          25,
          '🪵',
          'carpenter_farmhouse'
        );
      };
    }

    // 2. 💨 Windmill
    $('hotspotWindmill') && ($('hotspotWindmill').onclick = () => {
      openCheckpointModal(
        'טחנת רוח כפרית ואסם חיטה',
        '💨',
        'טחנת רוח כפרית מרשימה עם כנפיים מסתובבות לייצור קמח ותבואה טחונה מודולרית.',
        'windmill',
        'קמח חיטה טחון',
        20,
        '🌾',
        'windmill'
      );
    });

    // 3. 🌾 Wheat Fields
    $('hotspotWheat') && ($('hotspotWheat').onclick = (e) => {
      inventory.wheat = (inventory.wheat || 0) + 25;
      spawnFloatingResourceText('+25 🌾 חיטה זהובה נקצרה!', e.clientX || window.innerWidth * 0.75, e.clientY || window.innerHeight * 0.6);
      playSoundSafe('playSnapClick', 1.4);
      updateWarehouseUI();
    });

    // 4. 🚜 Delivery Tractor
    $('hotspotTractor') && ($('hotspotTractor').onclick = (e) => {
      coinsStock += 50;
      spawnFloatingResourceText('+50 🪙 משלוח תוצרת הושלם!', e.clientX || window.innerWidth * 0.54, e.clientY || window.innerHeight * 0.56);
      playSoundSafe('playVictoryFanfare');
      updateWarehouseUI();
    });

    // 5. 🦆 Duck Pond
    $('hotspotPond') && ($('hotspotPond').onclick = (e) => {
      spawnFloatingResourceText('🦆 קוואק! הברווזים נהנים באגם המים (+10 💧)', e.clientX || window.innerWidth * 0.2, e.clientY || window.innerHeight * 0.72);
      playSoundSafe('playBrickClick');
    });

    // 6. 🐑 Sheep Pen
    $('hotspotSheep') && ($('hotspotSheep').onclick = (e) => {
      inventory.wool = (inventory.wool || 0) + 5;
      spawnFloatingResourceText('🐑 מההה! +5 צמר איכותי 🧶', e.clientX || window.innerWidth * 0.78, e.clientY || window.innerHeight * 0.84);
      playSoundSafe('playBrickClick');
      updateWarehouseUI();
    });

    // 7. 🍎 Apple Orchard
    $('hotspotApples') && ($('hotspotApples').onclick = (e) => {
      inventory.apples = (inventory.apples || 0) + 15;
      spawnFloatingResourceText('🍎 +15 תפוחים אדומים ומתוקים!', e.clientX || window.innerWidth * 0.6, e.clientY || window.innerHeight * 0.22);
      playSoundSafe('playSnapClick', 1.3);
      updateWarehouseUI();
    });

    // 8. 🥛 Dairy Cow
    $('hotspotCow') && ($('hotspotCow').onclick = () => {
      openCheckpointModal(
        'מחלבה ומכונת חליבה',
        '🥛',
        'מתקן חליבה מתקדם מודולרי להפקת כדי חלב טריים מהפרות בחווה.',
        'dairy_milking_station',
        'כדי חלב טרי',
        15,
        '🥛',
        'dairy_milking_station'
      );
    });

    // 9. 🥕 Carrot Garden
    $('hotspotCarrots') && ($('hotspotCarrots').onclick = (e) => {
      inventory.carrots = (inventory.carrots || 0) + 10;
      spawnFloatingResourceText('🥕 +10 גזרים פריכים!', e.clientX || window.innerWidth * 0.5, e.clientY || window.innerHeight * 0.46);
      playSoundSafe('playBrickClick');
      updateWarehouseUI();
    });

    // 10. 🥚 Coop & Animals
    $('hotspotCoop') && ($('hotspotCoop').onclick = () => {
      openCheckpointModal(
        'לול תרנגולות ומזין',
        '🐔',
        'לול תרנגולות מודולרי עם מזין תבואה אוטומטי ותאי הטלת ביצים.',
        'chicken_coop',
        'ביצים טריות',
        15,
        '🥚',
        'chicken_coop'
      );
    });
  }

  // --- INITIALIZE ALL UI LISTENERS ---
  function initAllUIEventListeners() {
    $('btnViewMapSite') && ($('btnViewMapSite').onclick = () => switchScreen('map'));
    $('btnViewCatalog') && ($('btnViewCatalog').onclick = () => switchScreen('zone'));
    $('btnViewTable') && ($('btnViewTable').onclick = () => switchScreen('table'));
    $('btnViewWarehouse') && ($('btnViewWarehouse').onclick = () => switchScreen('warehouse'));

    // Zone Mini-Map Buttons
    $('btnBackToWorldMap') && ($('btnBackToWorldMap').onclick = () => switchScreen('map'));
    $('btnCollectZoneAll') && ($('btnCollectZoneAll').onclick = () => {
      inventory.wood = (inventory.wood || 0) + 50;
      inventory.wheat = (inventory.wheat || 0) + 30;
      playSoundSafe('playVictoryFanfare');
      spawnFloatingResourceText('✨ נאספו 50 🪵 ו-30 🌾 מהאזור!', window.innerWidth / 2, window.innerHeight / 2);
      updateWarehouseUI();
    });

    $('resBubbleWood') && ($('resBubbleWood').onclick = (e) => {
      inventory.wood = (inventory.wood || 0) + 50;
      playSoundSafe('playSnapClick', 1.4);
      spawnFloatingResourceText('+50 🪵 קרשי עץ נאספו מהמנסרה!', e.clientX || window.innerWidth * 0.3, e.clientY || window.innerHeight * 0.35);
      updateWarehouseUI();
    });

    // Camera Angles
    $('btnCamFront') && ($('btnCamFront').onclick = () => setCameraAngle('front'));
    $('btnCamTop') && ($('btnCamTop').onclick = () => setCameraAngle('top'));
    $('btnCamIso') && ($('btnCamIso').onclick = () => setCameraAngle('iso'));

    // Sound and Voice toggles
    $('btnToggleSound') && ($('btnToggleSound').onclick = function () {
      isSoundEnabled = !isSoundEnabled;
      this.classList.toggle('active', isSoundEnabled);
      playSoundSafe('playBrickClick');
    });

    $('btnToggleVoice') && ($('btnToggleVoice').onclick = function () {
      isVoiceEnabled = !isVoiceEnabled;
      this.classList.toggle('active', isVoiceEnabled);
      if (isVoiceEnabled) speakHebrew('הקראת קול הופעלה!');
    });

    $('btnReadQuestion') && ($('btnReadQuestion').onclick = () => {
      const curBlueprint = BUILDING_BLUEPRINTS_25[activeBuildingId] || BUILDING_BLUEPRINTS_25.carpenter_farmhouse;
      const curPart = curBlueprint.steps[currentStepIndex] || curBlueprint.steps[0];
      speakHebrew('כדי לנעול את ' + curPart.name + ', חבר ' + curPart.a + ' בליטות ועוד ' + curPart.b + ' בליטות. כמה בליטות יש סך הכל?');
    });

    $('btnRestartBuild') && ($('btnRestartBuild').onclick = () => {
      currentStepIndex = 0;
      if (activeBuildingGroup) {
        while (activeBuildingGroup.children.length > 0) activeBuildingGroup.remove(activeBuildingGroup.children[0]);
      }
      renderCurrentStep();
      playSoundSafe('playBrickClick');
    });

    $('btnDockHome') && ($('btnDockHome').onclick = () => switchScreen('map'));
    $('btnModalCloseCatalog') && ($('btnModalCloseCatalog').onclick = () => closeModal('buildingCatalogModal'));
    $('btnModalCloseWarehouse') && ($('btnModalCloseWarehouse').onclick = () => closeModal('warehouseModal'));

    // Completion modal actions
    $('btnCompleteReturnMap') && ($('btnCompleteReturnMap').onclick = () => {
      closeModal('buildingCompleteModal');
      switchScreen('zone');
    });

    $('btnCompleteNextBuilding') && ($('btnCompleteNextBuilding').onclick = () => {
      closeModal('buildingCompleteModal');
      const buildingKeys = Object.keys(BUILDING_BLUEPRINTS_25);
      const nextIdx = (buildingKeys.indexOf(activeBuildingId) + 1) % buildingKeys.length;
      selectBuildingAndStart(buildingKeys[nextIdx]);
    });

    // Warehouse Sell Buttons
    $('btnSellWood') && ($('btnSellWood').onclick = () => window.sellResource('wood', 30));
    $('btnSellWheat') && ($('btnSellWheat').onclick = () => window.sellResource('wheat', 25));
    $('btnSellMilk') && ($('btnSellMilk').onclick = () => window.sellResource('milk', 45));
    $('btnSellEggs') && ($('btnSellEggs').onclick = () => window.sellResource('eggs', 35));
    $('btnSellWool') && ($('btnSellWool').onclick = () => window.sellResource('wool', 60));
  }

  // --- BOOTSTRAP INITIALIZATION ---
  window.addEventListener('DOMContentLoaded', () => {
    injectDynamicStyles();
    init3DTable();
    initDioramaHotspots();
    initAllUIEventListeners();
    updateWarehouseUI();
    renderCurrentStep();
  });

})();
