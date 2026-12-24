/* ==========================================================
   SMART HOME – Intelligent Home Automation
   Web app + installable PWA. Demo mode (simulated devices),
   designed so a real backend (Home Assistant / ESP32) can be
   plugged in later through the `Backend` object below.
   ========================================================== */
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const STORE_KEY = 'smarthome.v1';

/* ---------------- Icons (inline SVG, offline-safe) ---------------- */
const ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0012 3z"/>',
  ac: '<rect x="2" y="4" width="20" height="9" rx="2"/><path d="M6 10h12M8 16c0 2-2 2-2 4M12 16v4M16 16c0 2 2 2 2 4"/>',
  fan: '<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 1-7 4-7s2 5-2 7M14 12c4 0 7 1 7 4s-5 2-7-2M12 14c0 4-1 7-4 7s-2-5 2-7M10 12c-4 0-7-1-7-4s5-2 7 2"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 01-12 0zM12 18v4"/>',
  tv: '<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8M12 18v3"/>',
  curtain: '<path d="M3 3h18M5 3v18M19 3v18M5 3c2 6 2 12 5 18M19 3c-2 6-2 12-5 18"/>',
  sofa: '<path d="M4 11V8a2 2 0 012-2h12a2 2 0 012 2v3"/><path d="M2 13a2 2 0 014 0v2h12v-2a2 2 0 014 0v5H2z"/><path d="M5 18v2M19 18v2"/>',
  bed: '<path d="M3 19V6M3 14h18v5M21 14v-1a3 3 0 00-3-3h-8v4"/><circle cx="7" cy="11" r="1.6"/>',
  kitchen: '<path d="M4 10h16v6a4 4 0 01-4 4H8a4 4 0 01-4-4z"/><path d="M2 10h20M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2"/>',
  bath: '<path d="M3 12h18v3a5 5 0 01-5 5H8a5 5 0 01-5-5z"/><path d="M6 12V5a2 2 0 014 0"/><path d="M7 20l-1 2M17 20l1 2"/>',
  car: '<path d="M5 16l1.5-5h11L19 16"/><path d="M3 16h18v3H3z"/><circle cx="7" cy="19" r="1"/><circle cx="17" cy="19" r="1"/>',
  door: '<path d="M6 21V3h12v18"/><path d="M3 21h18"/><circle cx="15" cy="12" r="1"/>',
  window: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',
  motion: '<circle cx="13" cy="4" r="2"/><path d="M9 21l3-6 3 3v3M7 12l3-4h4l2 3h3M10 8l-1 5"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8 0 4 3 7 7 7z"/>',
  smoke: '<path d="M4 15h12a3 3 0 000-6 5 5 0 00-9.6-1.5A4 4 0 004 15z"/><path d="M8 19h8M10 22h4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 13A9 9 0 1111 3a7 7 0 0010 10z"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 15h18M8 4v16M16 4v16"/>',
  power: '<path d="M12 2v10"/><path d="M6.3 6.3a8 8 0 1011.4 0"/>',
  thermo: '<path d="M14 14V4a2 2 0 00-4 0v10a4 4 0 104 0z"/>',
  drop: '<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 017.5-2"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
  wifi: '<path d="M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0"/><circle cx="12" cy="19.5" r="1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
  palette: '<path d="M12 3a9 9 0 100 18c1 0 1.5-.8 1.5-1.5 0-1.2-1-1.5-1-2.5s.8-1.5 2-1.5H17a4 4 0 004-4c0-4.7-4-8.5-9-8.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7M8 21v-7h8v7"/>',
  vibrate: '<rect x="7" y="4" width="10" height="16" rx="2"/><path d="M3 8v8M21 8v8"/>',
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.home}</svg>`;
const DEVICE_ICON = { light: 'bulb', ac: 'ac', fan: 'fan', plug: 'plug', tv: 'tv', curtain: 'curtain' };
const SENSOR_ICON = { door: 'door', window: 'window', motion: 'motion', gas: 'flame', smoke: 'smoke' };
const ROOM_ICONS = ['sofa', 'bed', 'kitchen', 'bath', 'car', 'door', 'home', 'tv'];

/* ---------------- Translations ---------------- */
const I18N = {
  ar: {
    tagline: 'منزل ذكي متكامل',
    nav_home: 'الرئيسية', nav_security: 'الأمان', nav_energy: 'الطاقة', nav_auto: 'الأتمتة', nav_settings: 'الإعدادات',
    good_morning: 'صباح الخير', good_afternoon: 'مساء الخير', good_evening: 'مساء النور', good_night: 'ليلة هادئة',
    stat_rooms: 'الغرف', stat_lights_on: 'أضواء مشغلة', stat_lights_off: 'أضواء مطفأة', stat_power: 'الاستهلاك الآن', stat_devices: 'أجهزة تعمل', stat_security: 'الحماية',
    scenes: 'المشاهد الذكية', rooms: 'غرف المنزل',
    scene_morning: 'صباح', scene_away: 'خارج المنزل', scene_night: 'ليل', scene_movie: 'سينما', scene_alloff: 'إطفاء الكل',
    all_on_lights: 'تشغيل كل الأضواء', all_off_lights: 'إطفاء كل الأضواء',
    devices: 'أجهزة', on: 'يعمل', off: 'متوقف', opened: 'مفتوحة', closed: 'مغلقة',
    light: 'إضاءة', ac: 'مكيف', fan: 'مروحة', plug: 'مقبس', tv: 'تلفاز', curtain: 'ستارة',
    brightness: 'السطوع', position: 'الفتح', speed: 'السرعة', target: 'الحرارة',
    sec_mode: 'وضع الحماية', sec_off: 'معطلة', sec_home: 'في المنزل', sec_away: 'خارج المنزل',
    sec_desc_off: 'الحساسات تراقب الغاز والدخان فقط.', sec_desc_home: 'مراقبة الأبواب والنوافذ، الحركة الداخلية مسموحة.', sec_desc_away: 'مراقبة كاملة: أبواب، نوافذ وحركة.',
    sensors: 'الحساسات', door: 'باب', window: 'نافذة', motion: 'حركة', gas: 'غاز', smoke: 'دخان',
    detected: 'تم الرصد!', clear: 'آمن', test: 'محاكاة', events: 'سجل الأحداث', no_events: 'لا توجد أحداث بعد',
    alarm: 'إنذار!', alarm_msg: 'تم رصد: {x}', dismiss: 'إيقاف الإنذار',
    live_power: 'الاستهلاك اللحظي', today: 'اليوم', est_month: 'تقدير الشهر', cost_month: 'تكلفة الشهر', by_room: 'حسب الغرفة', last24: 'استهلاك اليوم (ك.و.س / ساعة)', top_devices: 'الأجهزة الأكثر استهلاكاً', kwh: 'ك.و.س', w: 'واط', currency: 'درهم', none_running: 'لا يوجد جهاز يعمل الآن',
    automations: 'الأتمتة والجداول', auto_desc: 'قواعد تعمل تلقائياً في الوقت المحدد.', add_rule: 'قاعدة جديدة', rule_name: 'اسم القاعدة', time: 'الوقت', action: 'الإجراء', days: 'الأيام',
    save: 'حفظ', cancel: 'إلغاء', delete: 'حذف', run_now: 'تشغيل الآن', every_day: 'كل يوم',
    act_lights_on: 'تشغيل كل الأضواء', act_lights_off: 'إطفاء كل الأضواء', act_sec_away: 'تفعيل الحماية الكاملة', act_sec_off: 'تعطيل الحماية',
    theme: 'المظهر', theme_light: 'فاتح', theme_dark: 'داكن', theme_auto: 'تلقائي',
    language: 'اللغة', accent: 'لون الواجهة', install_app: 'تثبيت التطبيق', installed: 'تم تثبيت التطبيق ✓', install_desc: 'ثبّت SMART HOME على هاتفك واستعمله كتطبيق عادي، حتى بدون إنترنت.',
    connection: 'الاتصال بالمنزل', demo_mode: 'وضع تجريبي (محاكاة)', demo_desc: 'الأجهزة محاكاة حالياً. لاحقاً: ربط Home Assistant + ESP32.',
    manage_rooms: 'إدارة الغرف', add_room: 'إضافة غرفة', room_name: 'اسم الغرفة', room_icon: 'الأيقونة', rename: 'تعديل',
    preferences: 'التفضيلات', haptics: 'الاهتزاز عند اللمس', notifications: 'إشعارات الإنذار', kwh_price: 'سعر الكيلوواط ساعة',
    data: 'البيانات', export: 'تصدير نسخة احتياطية', reset: 'إعادة ضبط كل البيانات', reset_confirm: 'سيتم حذف كل التعديلات والرجوع للإعدادات الأصلية. متأكد؟', delete_room_confirm: 'حذف الغرفة «{x}» وكل أجهزتها؟',
    voice: 'التحكم الصوتي', listening: 'أستمع…', voice_hint: 'قل مثلاً: «شعل الضو فالصالون» أو «طفي كلشي» أو «وضع الليل»', voice_unsupported: 'المتصفح لا يدعم التحكم الصوتي (جرّب Chrome)', not_understood: 'لم أفهم: «{x}»', done_cmd: 'تم: {x}',
    welcome_title: 'مرحباً بك في منزلك الذكي', welcome_desc: 'تحكم في الإضاءة، الأمان والطاقة من أي مكان. ثبّت التطبيق على هاتفك بضغطة واحدة.',
    f_lights: 'الإضاءة', f_security: 'الأمان', f_voice: 'أوامر صوتية', install_now: 'تثبيت على الهاتف', continue_web: 'المتابعة في المتصفح',
    ios_steps: 'على iPhone: اضغط زر المشاركة ⎋ ثم «إضافة إلى الشاشة الرئيسية».', android_steps: 'افتح قائمة المتصفح ⋮ ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
    update_ready: 'نسخة جديدة من التطبيق جاهزة', reload: 'تحديث', offline: 'غير متصل — التطبيق يعمل محلياً', online: 'تم استعادة الاتصال',
    log_on: 'تشغيل {x}', log_off: 'إطفاء {x}', log_scene: 'مشهد «{x}»', log_sec: 'الحماية: {x}', log_sensor: 'رصد {x}', log_auto: 'أتمتة: {x}', log_voice: 'أمر صوتي: {x}',
    system: 'النظام', system_ok: 'متصل', backup_done: 'تم حفظ النسخة الاحتياطية', notif_denied: 'الإشعارات مرفوضة من المتصفح',
    d0: 'أحد', d1: 'إثن', d2: 'ثلا', d3: 'أرب', d4: 'خمي', d5: 'جمع', d6: 'سبت',
  },
  en: {
    tagline: 'Intelligent Home Automation',
    nav_home: 'Home', nav_security: 'Security', nav_energy: 'Energy', nav_auto: 'Automations', nav_settings: 'Settings',
    good_morning: 'Good morning', good_afternoon: 'Good afternoon', good_evening: 'Good evening', good_night: 'Good night',
    stat_rooms: 'Rooms', stat_lights_on: 'Lights ON', stat_lights_off: 'Lights OFF', stat_power: 'Power now', stat_devices: 'Active devices', stat_security: 'Security',
    scenes: 'Smart scenes', rooms: 'Rooms',
    scene_morning: 'Morning', scene_away: 'Away', scene_night: 'Night', scene_movie: 'Movie', scene_alloff: 'All off',
    all_on_lights: 'All lights on', all_off_lights: 'All lights off',
    devices: 'devices', on: 'On', off: 'Off', opened: 'Open', closed: 'Closed',
    light: 'Light', ac: 'Air conditioner', fan: 'Fan', plug: 'Plug', tv: 'TV', curtain: 'Curtain',
    brightness: 'Brightness', position: 'Position', speed: 'Speed', target: 'Target',
    sec_mode: 'Security mode', sec_off: 'Disarmed', sec_home: 'Home', sec_away: 'Away',
    sec_desc_off: 'Only gas and smoke are monitored.', sec_desc_home: 'Doors and windows monitored, indoor motion allowed.', sec_desc_away: 'Full protection: doors, windows and motion.',
    sensors: 'Sensors', door: 'Door', window: 'Window', motion: 'Motion', gas: 'Gas', smoke: 'Smoke',
    detected: 'Detected!', clear: 'Clear', test: 'Simulate', events: 'Event log', no_events: 'No events yet',
    alarm: 'ALARM!', alarm_msg: 'Detected: {x}', dismiss: 'Silence alarm',
    live_power: 'Live power', today: 'Today', est_month: 'Month estimate', cost_month: 'Month cost', by_room: 'By room', last24: 'Today (kWh / hour)', top_devices: 'Top consumers', kwh: 'kWh', w: 'W', currency: 'MAD', none_running: 'Nothing is running right now',
    automations: 'Automations & schedules', auto_desc: 'Rules that run automatically at a set time.', add_rule: 'New rule', rule_name: 'Rule name', time: 'Time', action: 'Action', days: 'Days',
    save: 'Save', cancel: 'Cancel', delete: 'Delete', run_now: 'Run now', every_day: 'Every day',
    act_lights_on: 'Turn all lights on', act_lights_off: 'Turn all lights off', act_sec_away: 'Arm (away)', act_sec_off: 'Disarm',
    theme: 'Theme', theme_light: 'Light', theme_dark: 'Dark', theme_auto: 'Auto',
    language: 'Language', accent: 'Accent color', install_app: 'Install app', installed: 'App installed ✓', install_desc: 'Install SMART HOME on your phone and use it like a native app, even offline.',
    connection: 'Home connection', demo_mode: 'Demo mode (simulated)', demo_desc: 'Devices are simulated. Next: Home Assistant + ESP32.',
    manage_rooms: 'Manage rooms', add_room: 'Add room', room_name: 'Room name', room_icon: 'Icon', rename: 'Edit',
    preferences: 'Preferences', haptics: 'Haptic feedback', notifications: 'Alarm notifications', kwh_price: 'Price per kWh',
    data: 'Data', export: 'Export backup', reset: 'Reset all data', reset_confirm: 'All changes will be erased and defaults restored. Are you sure?', delete_room_confirm: 'Delete room “{x}” and all its devices?',
    voice: 'Voice control', listening: 'Listening…', voice_hint: 'Try: “turn on living room light”, “all off”, “night mode”', voice_unsupported: 'Voice control is not supported in this browser (try Chrome)', not_understood: 'Didn’t get: “{x}”', done_cmd: 'Done: {x}',
    welcome_title: 'Welcome to your smart home', welcome_desc: 'Control lights, security and energy from anywhere. Install the app on your phone in one tap.',
    f_lights: 'Lighting', f_security: 'Security', f_voice: 'Voice', install_now: 'Install on phone', continue_web: 'Continue in browser',
    ios_steps: 'On iPhone: tap Share ⎋ then “Add to Home Screen”.', android_steps: 'Open the browser menu ⋮ and choose “Install app” or “Add to Home screen”.',
    update_ready: 'A new version is ready', reload: 'Reload', offline: 'Offline — running locally', online: 'Back online',
    log_on: 'Turned on {x}', log_off: 'Turned off {x}', log_scene: 'Scene “{x}”', log_sec: 'Security: {x}', log_sensor: 'Detected {x}', log_auto: 'Automation: {x}', log_voice: 'Voice: {x}',
    system: 'System', system_ok: 'Online', backup_done: 'Backup saved', notif_denied: 'Notifications are blocked by the browser',
    d0: 'Sun', d1: 'Mon', d2: 'Tue', d3: 'Wed', d4: 'Thu', d5: 'Fri', d6: 'Sat',
  },
};

/* ---------------- Default home ---------------- */
const L = (ar, en) => ({ ar, en });
const dev = (id, type, name, extra = {}) => ({ id, type, name, on: false, ...extra });
const DEFAULTS = {
  v: 1, lang: 'ar', theme: 'light', accent: '#38bdf8', onboarded: false, haptics: true, notify: false, price: 1.2, lastScene: null,
  rooms: [
    { id: 'living', icon: 'sofa', name: L('الصالون', 'Living Room'), aliases: ['صالون', 'صاله', 'living', 'salon', 'lounge'], temp: 23.4, hum: 46, devices: [
      dev('living-l1', 'light', L('الضوء الرئيسي', 'Main light'), { level: 80, watts: 18 }),
      dev('living-l2', 'light', L('إضاءة جانبية', 'Ambient light'), { level: 50, watts: 8 }),
      dev('living-ac', 'ac', L('المكيف', 'Air conditioner'), { target: 24, watts: 950 }),
      dev('living-tv', 'tv', L('التلفاز', 'TV'), { watts: 110 }),
      dev('living-cur', 'curtain', L('الستائر', 'Curtains'), { level: 0, watts: 0 }),
    ] },
    { id: 'kitchen', icon: 'kitchen', name: L('المطبخ', 'Kitchen'), aliases: ['مطبخ', 'كوزينه', 'kitchen', 'cuisine'], temp: 24.8, hum: 52, devices: [
      dev('kitchen-l1', 'light', L('ضوء المطبخ', 'Ceiling light'), { level: 100, watts: 15 }),
      dev('kitchen-plug', 'plug', L('آلة القهوة', 'Coffee machine'), { watts: 1200 }),
      dev('kitchen-fan', 'fan', L('شفاط الهواء', 'Extractor fan'), { level: 2, watts: 60 }),
    ] },
    { id: 'bed1', icon: 'bed', name: L('غرفة النوم 1', 'Bedroom 1'), aliases: ['غرفه النوم 1', 'غرفه 1', 'الاولى', 'bedroom 1', 'bedroom one', 'master'], temp: 22.6, hum: 44, devices: [
      dev('bed1-l1', 'light', L('الضوء الرئيسي', 'Main light'), { level: 70, watts: 14 }),
      dev('bed1-l2', 'light', L('مصباح السرير', 'Bedside lamp'), { level: 30, watts: 6 }),
      dev('bed1-ac', 'ac', L('المكيف', 'Air conditioner'), { target: 23, watts: 800 }),
      dev('bed1-cur', 'curtain', L('الستائر', 'Curtains'), { level: 0, watts: 0 }),
    ] },
    { id: 'bed2', icon: 'bed', name: L('غرفة النوم 2', 'Bedroom 2'), aliases: ['غرفه النوم 2', 'غرفه 2', 'الثانيه', 'bedroom 2', 'bedroom two'], temp: 22.9, hum: 45, devices: [
      dev('bed2-l1', 'light', L('الضوء الرئيسي', 'Main light'), { level: 70, watts: 14 }),
      dev('bed2-fan', 'fan', L('المروحة', 'Fan'), { level: 1, watts: 45 }),
      dev('bed2-plug', 'plug', L('مقبس المكتب', 'Desk plug'), { watts: 90 }),
    ] },
    { id: 'bath', icon: 'bath', name: L('الحمام', 'Bathroom'), aliases: ['حمام', 'دوش', 'bathroom', 'bath'], temp: 24.1, hum: 63, devices: [
      dev('bath-l1', 'light', L('الضوء', 'Light'), { level: 100, watts: 10 }),
      dev('bath-heater', 'plug', L('سخان الماء', 'Water heater'), { watts: 1500 }),
    ] },
    { id: 'entrance', icon: 'door', name: L('المدخل', 'Entrance'), aliases: ['مدخل', 'باب', 'دخله', 'entrance', 'hall', 'garage'], temp: 21.7, hum: 48, devices: [
      dev('entrance-l1', 'light', L('ضوء المدخل', 'Hall light'), { level: 100, watts: 9 }),
      dev('entrance-l2', 'light', L('الإضاءة الخارجية', 'Outdoor light'), { level: 100, watts: 20 }),
    ] },
  ],
  security: {
    mode: 'off',
    sensors: [
      { id: 's-front', type: 'door', room: 'entrance', state: false },
      { id: 's-back', type: 'door', room: 'kitchen', state: false },
      { id: 's-win', type: 'window', room: 'living', state: false },
      { id: 's-mot1', type: 'motion', room: 'entrance', state: false },
      { id: 's-mot2', type: 'motion', room: 'living', state: false },
      { id: 's-gas', type: 'gas', room: 'kitchen', state: false },
      { id: 's-smoke', type: 'smoke', room: 'kitchen', state: false },
    ],
  },
  automations: [
    { id: 'a1', name: L('صباح الخير', 'Good morning'), time: '07:00', days: [1, 2, 3, 4, 5], action: 'scene:morning', enabled: true },
    { id: 'a2', name: L('وقت النوم', 'Bedtime'), time: '23:30', days: [0, 1, 2, 3, 4, 5, 6], action: 'scene:night', enabled: true },
    { id: 'a3', name: L('أضواء الخارج', 'Outdoor lights off'), time: '01:00', days: [0, 1, 2, 3, 4, 5, 6], action: 'lights:off', enabled: false },
  ],
  lastRun: {},
  log: [],
};

/* ---------------- State ---------------- */
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY));
    if (s && s.v === 1 && Array.isArray(s.rooms)) return s;
  } catch (e) { /* ignore */ }
  return structuredClone(DEFAULTS);
}
let S = load();
const ui = { view: 'home', room: null, modal: null, dragging: false, alarm: null, listening: false };
let saveTimer;
function save() { clearTimeout(saveTimer); saveTimer = setTimeout(() => localStorage.setItem(STORE_KEY, JSON.stringify(S)), 120); }

const t = (k, x) => {
  let s = I18N[S.lang][k] ?? I18N.en[k] ?? k;
  if (x !== undefined) s = s.replace('{x}', x);
  return s;
};
const nm = (n, lang = S.lang) => (typeof n === 'string' ? n : (n[lang] || n.en || ''));
const both = (fn) => ({ ar: fn('ar'), en: fn('en') });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const roomById = (id) => S.rooms.find((r) => r.id === id);
const findDevice = (id) => { for (const r of S.rooms) { const d = r.devices.find((x) => x.id === id); if (d) return [d, r]; } return []; };
const uid = (p) => p + '-' + Math.random().toString(36).slice(2, 8);
const haptic = (p = 12) => { if (S.haptics && navigator.vibrate && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate(p); };

/* ---------------- Backend adapter ----------------
   Every device change goes through Backend.send(). In demo mode it
   does nothing; later this is where Home Assistant / ESP32 calls go. */
const Backend = {
  mode: 'demo',
  async send(_device, _room) { /* e.g. fetch(HA_URL + '/api/services/light/turn_on', …) */ },
};

/* ---------------- Device logic ---------------- */
function devicePower(d) {
  if (!d.on) return 0;
  if (d.type === 'light') return d.watts * (d.level / 100);
  if (d.type === 'fan') return d.watts * (d.level / 3);
  return d.watts || 0;
}
function stats() {
  const all = S.rooms.flatMap((r) => r.devices);
  const lights = all.filter((d) => d.type === 'light');
  const lightsOn = lights.filter((d) => d.on).length;
  return {
    rooms: S.rooms.length,
    lights: lights.length,
    lightsOn,
    lightsOff: lights.length - lightsOn,
    active: all.filter((d) => d.on && d.type !== 'curtain').length,
    power: all.reduce((a, d) => a + devicePower(d), 0),
  };
}
const fmtW = (w) => (w >= 1000 ? (w / 1000).toFixed(2) + ' k' + t('w') : Math.round(w) + ' ' + t('w'));
const devLabel = (d, r) => both((l) => `${nm(d.name, l)} · ${nm(r.name, l)}`);

function setDevice(d, r, on, { log = true } = {}) {
  if (d.on === on) return;
  d.on = on;
  if (d.type === 'curtain') d.level = on ? (d.level > 0 ? d.level : 100) : 0;
  if (log) addLog(on ? 'log_on' : 'log_off', devLabel(d, r));
  Backend.send(d, r);
}

function addLog(key, param) {
  S.log.unshift({ ts: Date.now(), key, param });
  S.log = S.log.slice(0, 80);
}
function fmtLog(e) { return t(e.key, e.param ? nm(e.param) : undefined); }

/* ---------------- Scenes ---------------- */
const eachDevice = (fn) => S.rooms.forEach((r) => r.devices.forEach((d) => fn(d, r)));
function allOff() { eachDevice((d, r) => { if (d.type !== 'curtain') setDevice(d, r, false, { log: false }); }); }
const SCENES = {
  morning: { icon: 'sun', run() {
    eachDevice((d, r) => {
      if (d.type === 'curtain') { d.on = true; d.level = 100; }
      if (d.type === 'light' && ['living', 'kitchen'].includes(r.id)) { d.on = true; d.level = 80; }
      if (d.type === 'light' && r.id === 'entrance' && d.id.endsWith('l2')) d.on = false;
    });
    if (S.security.mode !== 'off') S.security.mode = 'off';
  } },
  away: { icon: 'lock', run() { allOff(); S.security.mode = 'away'; } },
  night: { icon: 'moon', run() {
    eachDevice((d, r) => {
      if (d.type === 'light' || d.type === 'tv' || (d.type === 'plug' && r.id !== 'kitchen')) d.on = false;
      if (d.type === 'curtain') { d.on = false; d.level = 0; }
    });
    const lamp = findDevice('bed1-l2')[0]; if (lamp) { lamp.on = true; lamp.level = 10; }
    const out = findDevice('entrance-l2')[0]; if (out) { out.on = true; out.level = 40; }
    S.security.mode = 'home';
  } },
  movie: { icon: 'film', run() {
    const r = roomById('living'); if (!r) return;
    r.devices.forEach((d) => {
      if (d.type === 'light') { d.on = true; d.level = 12; }
      if (d.type === 'tv') d.on = true;
      if (d.type === 'curtain') { d.on = false; d.level = 0; }
    });
  } },
  alloff: { icon: 'power', run: allOff },
};
function runScene(k, src = 'user') {
  const s = SCENES[k]; if (!s) return;
  s.run();
  S.lastScene = k;
  addLog(src === 'auto' ? 'log_auto' : 'log_scene', both((l) => I18N[l]['scene_' + k]));
  haptic([10, 40, 10]);
  save(); render();
  if (src === 'user') toast(t('log_scene', t('scene_' + k)));
}
function setAllLights(on) {
  eachDevice((d, r) => { if (d.type === 'light') setDevice(d, r, on, { log: false }); });
  addLog(on ? 'log_on' : 'log_off', both((l) => I18N[l].light));
}

/* ---------------- Automations ---------------- */
const ACTIONS = ['scene:morning', 'scene:away', 'scene:night', 'scene:movie', 'scene:alloff', 'lights:on', 'lights:off', 'sec:away', 'sec:off'];
const actionLabel = (a, l = S.lang) => {
  const [k, v] = a.split(':');
  if (k === 'scene') return I18N[l]['scene_' + v];
  if (k === 'lights') return I18N[l]['act_lights_' + v];
  return I18N[l]['act_sec_' + v];
};
function runAction(a, src) {
  const [k, v] = a.split(':');
  if (k === 'scene') return runScene(v, src);
  if (k === 'lights') setAllLights(v === 'on');
  if (k === 'sec') setSecurity(v, false);
  save(); render();
}
function checkAutomations() {
  const now = new Date();
  const hm = now.toTimeString().slice(0, 5);
  const key = now.toDateString() + ' ' + hm;
  S.automations.forEach((a) => {
    if (!a.enabled || a.time !== hm || !a.days.includes(now.getDay()) || S.lastRun[a.id] === key) return;
    S.lastRun[a.id] = key;
    addLog('log_auto', a.name);
    runAction(a.action, 'auto');
    toast(t('log_auto', nm(a.name)));
  });
}

/* ---------------- Security ---------------- */
function setSecurity(mode, notify = true) {
  S.security.mode = mode;
  addLog('log_sec', both((l) => I18N[l]['sec_' + mode]));
  haptic(20);
  save(); render();
  if (notify) toast(t('log_sec', t('sec_' + mode)));
}
function triggerSensor(id) {
  const s = S.security.sensors.find((x) => x.id === id); if (!s) return;
  const r = roomById(s.room);
  const label = both((l) => `${I18N[l][s.type]} · ${r ? nm(r.name, l) : ''}`);
  s.state = true;
  addLog('log_sensor', label);
  const m = S.security.mode;
  const alarm = s.type === 'gas' || s.type === 'smoke' ||
    (m === 'home' && (s.type === 'door' || s.type === 'window')) || m === 'away';
  if (alarm) raiseAlarm(nm(label));
  else toast(t('log_sensor', nm(label)));
  save(); render();
  setTimeout(() => { s.state = false; save(); render(); }, 5000);
}
function raiseAlarm(text) {
  ui.alarm = text;
  haptic([300, 120, 300, 120, 300]);
  if (S.notify && 'Notification' in window && Notification.permission === 'granted' && navigator.serviceWorker) {
    navigator.serviceWorker.ready.then((reg) => reg.showNotification('SMART HOME — ' + t('alarm'), {
      body: t('alarm_msg', text), icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'alarm', vibrate: [300, 100, 300],
    })).catch(() => {});
  }
  renderOverlays();
}

/* ---------------- Energy (simulated history) ---------------- */
const BASE = [.25, .2, .18, .18, .2, .3, .6, .9, .8, .6, .5, .55, .65, .6, .55, .6, .75, 1.0, 1.3, 1.45, 1.35, 1.1, .7, .4];
function hourly() {
  const now = new Date();
  let x = now.getFullYear() * 400 + now.getMonth() * 31 + now.getDate();
  const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
  const h = now.getHours();
  const live = stats().power / 1000;
  return BASE.map((b, i) => {
    const v = +(b * (0.8 + rnd() * 0.5)).toFixed(2);
    if (i > h) return { v: b, future: true };
    if (i === h) return { v: +Math.max(live, v * (now.getMinutes() / 60)).toFixed(2), now: true };
    return { v };
  });
}

/* ---------------- Rendering ---------------- */
const NAV = [
  ['home', 'home', 'nav_home'], ['security', 'shield', 'nav_security'], ['energy', 'bolt', 'nav_energy'],
  ['auto', 'clock', 'nav_auto'], ['settings', 'gear', 'nav_settings'],
];

function render() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.style.setProperty('--accent', S.accent);
  applyTheme();
  $('#brand-tagline').textContent = t('tagline');
  const navHtml = NAV.map(([v, ic, k]) => `<button class="nav-item ${ui.view === v ? 'active' : ''}" data-action="nav" data-view="${v}" ${ui.view === v ? 'aria-current="page"' : ''}>${icon(ic)}<span>${t(k)}</span></button>`).join('');
  $('#side-nav').innerHTML = navHtml;
  $('#bottom-nav').innerHTML = navHtml;
  $('#side-foot').innerHTML = `<div class="card" style="padding:14px"><small class="muted">${t('system')}</small><div style="margin-top:4px"><span class="status-dot ${navigator.onLine ? 'ok' : ''}"></span>${navigator.onLine ? t('system_ok') : t('offline')}</div><small class="muted">${t('demo_mode')}</small></div>`;
  $('#fab').innerHTML = icon('mic');
  $('#fab').setAttribute('aria-label', t('voice'));
  renderTopbar();
  renderView();
  renderSheet();
  renderModal();
  renderOverlays();
}

const darkMQ = matchMedia('(prefers-color-scheme: dark)');
const resolvedTheme = () => { const th = S.theme || 'light'; return th === 'auto' ? (darkMQ.matches ? 'dark' : 'light') : th; };
function applyTheme() {
  const th = resolvedTheme();
  document.documentElement.dataset.theme = th;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', th === 'light' ? '#f3f6fb' : '#0b1220');
}
darkMQ.addEventListener?.('change', () => { if (S.theme === 'auto') applyTheme(); });

function renderTopbar() {
  const h = new Date().getHours();
  const g = h < 5 ? 'good_night' : h < 12 ? 'good_morning' : h < 18 ? 'good_afternoon' : 'good_evening';
  const date = new Intl.DateTimeFormat(S.lang === 'ar' ? 'ar-MA' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const avg = S.rooms.length ? (S.rooms.reduce((a, r) => a + r.temp, 0) / S.rooms.length).toFixed(1) : '--';
  const m = S.security.mode;
  $('#topbar').innerHTML = `
    <div class="tb-left">
      <div class="mobile-brand"><img src="icons/icon.svg" alt="SMART HOME"></div>
      <div><p class="eyebrow">${esc(date)}</p><h1>${t(g)}</h1></div>
    </div>
    <div class="tb-actions">
      ${canInstall() ? `<button class="chip chip-accent" data-action="install">${icon('download')}<span>${t('install_app')}</span></button>` : ''}
      <button class="chip" data-action="theme-toggle" aria-label="${t('theme')}">${icon(resolvedTheme() === 'light' ? 'moon' : 'sun')}</button>
      <span class="chip">${icon('thermo')} ${avg}°</span>
      <button class="chip sec-${m}" data-action="nav" data-view="security">${icon(m === 'off' ? 'unlock' : 'lock')}<span>${t('sec_' + m)}</span></button>
    </div>`;
}

function renderView() {
  const views = { home: viewHome, security: viewSecurity, energy: viewEnergy, auto: viewAuto, settings: viewSettings };
  $('#view').innerHTML = (views[ui.view] || viewHome)();
  $('#fab').style.display = ui.view === 'home' ? '' : 'none';
}

const stat = (ic, val, label, c) => `<div class="card stat" ${c ? `style="--c:var(--${c})"` : ''}><div class="stat-ic">${icon(ic)}</div><h3>${val}</h3><p>${label}</p></div>`;

function viewHome() {
  const st = stats();
  const m = S.security.mode;
  return `
    <div class="stats">
      ${stat('home', st.rooms, t('stat_rooms'))}
      ${stat('bulb', st.lightsOn, t('stat_lights_on'), 'green')}
      ${stat('bulb', st.lightsOff, t('stat_lights_off'), 'red')}
      ${stat('plug', st.active, t('stat_devices'), 'violet')}
      ${stat('bolt', fmtW(st.power), t('stat_power'), 'amber')}
      ${stat('shield', t('sec_' + m), t('stat_security'), m === 'off' ? 'red' : 'green')}
    </div>
    <h2 class="section-title">${t('scenes')}</h2>
    <div class="scenes">${Object.entries(SCENES).map(([k, s]) => `
      <button class="scene ${S.lastScene === k ? 'active' : ''}" data-action="scene" data-id="${k}">
        <span class="scene-ic">${icon(s.icon)}</span><span>${t('scene_' + k)}</span>
      </button>`).join('')}
    </div>
    <div class="section-head">
      <h2 class="section-title">${t('rooms')}</h2>
      <button class="btn-ghost" data-action="all-lights" data-on="${st.lightsOn ? 0 : 1}">${icon('bulb')} ${st.lightsOn ? t('all_off_lights') : t('all_on_lights')}</button>
    </div>
    <div class="rooms">${S.rooms.map(roomCard).join('')}</div>`;
}

function roomCard(r) {
  const lights = r.devices.filter((d) => d.type === 'light');
  const anyOn = lights.some((d) => d.on);
  const active = r.devices.filter((d) => d.on && d.type !== 'curtain').length;
  return `
    <article class="card room-card ${anyOn ? 'is-on' : ''}" data-action="open-room" data-id="${r.id}" tabindex="0" role="button" aria-label="${esc(nm(r.name))}">
      <div class="rc-top">
        <span class="rc-icon">${icon(r.icon)}</span>
        ${lights.length ? `<label class="switch" aria-label="${t('light')}"><input type="checkbox" data-action="room-lights" data-id="${r.id}" ${anyOn ? 'checked' : ''}><span></span></label>` : ''}
      </div>
      <h3>${esc(nm(r.name))}</h3>
      <div class="rc-meta"><span>${icon('thermo')} ${r.temp.toFixed(1)}°</span><span>${icon('drop')} ${Math.round(r.hum)}%</span></div>
      <div class="rc-foot">
        <span class="light-state ${anyOn ? 'on' : 'off'}">${anyOn ? 'ON' : 'OFF'}</span>
        <span>${active}/${r.devices.length} ${t('devices')}</span>
      </div>
    </article>`;
}

function deviceHtml(d) {
  const isOpen = d.type === 'curtain';
  const state = isOpen ? (d.on ? `${t('opened')} ${d.level}%` : t('closed'))
    : d.on ? (d.type === 'light' ? `${t('on')} · ${d.level}%` : d.type === 'ac' ? `${t('on')} · ${d.target}°` : d.type === 'fan' ? `${t('on')} · ${d.level}/3` : `${t('on')} · ${Math.round(devicePower(d))} ${t('w')}`) : t('off');
  let ctrl = '';
  if (d.type === 'light' && d.on) ctrl = `<div class="ctrl">${icon('sun')}<input type="range" min="1" max="100" value="${d.level}" data-action="level" data-id="${d.id}" aria-label="${t('brightness')}"><output id="o-${d.id}">${d.level}%</output></div>`;
  if (d.type === 'curtain') ctrl = `<div class="ctrl">${icon('curtain')}<input type="range" min="0" max="100" step="5" value="${d.level}" data-action="level" data-id="${d.id}" aria-label="${t('position')}"><output id="o-${d.id}">${d.level}%</output></div>`;
  if (d.type === 'ac' && d.on) ctrl = `<div class="ctrl">${t('target')}<div class="stepper"><button class="icon-btn" data-action="ac-step" data-id="${d.id}" data-delta="-1">−</button><b>${d.target}°C</b><button class="icon-btn" data-action="ac-step" data-id="${d.id}" data-delta="1">+</button></div></div>`;
  if (d.type === 'fan' && d.on) ctrl = `<div class="ctrl">${t('speed')}<div class="seg-mini">${[1, 2, 3].map((n) => `<button class="${d.level === n ? 'active' : ''}" data-action="fan-speed" data-id="${d.id}" data-level="${n}">${n}</button>`).join('')}</div></div>`;
  return `
    <div class="device t-${d.type} ${d.on ? 'on' : ''}">
      <div class="device-row">
        <span class="device-ic">${icon(DEVICE_ICON[d.type])}</span>
        <div class="grow"><strong>${esc(nm(d.name))}</strong><small id="s-${d.id}">${state}</small></div>
        <label class="switch" aria-label="${esc(nm(d.name))}"><input type="checkbox" data-action="device" data-id="${d.id}" ${d.on ? 'checked' : ''}><span></span></label>
      </div>
      ${ctrl}
    </div>`;
}

function renderSheet(open = false) {
  const root = $('#sheet-root');
  const r = ui.room && roomById(ui.room);
  if (!r) { root.innerHTML = ''; return; }
  const scroll = root.querySelector('.sheet')?.scrollTop || 0;
  root.innerHTML = `
    <div class="backdrop ${open ? 'anim' : ''}" data-action="close-sheet"></div>
    <div class="sheet ${open ? 'anim' : ''}" role="dialog" aria-modal="true" aria-label="${esc(nm(r.name))}">
      <div class="grabber"></div>
      <div class="sheet-head">
        <span class="rc-icon">${icon(r.icon)}</span>
        <div class="grow"><h2>${esc(nm(r.name))}</h2><small class="muted">${icon('thermo')} ${r.temp.toFixed(1)}° · ${icon('drop')} ${Math.round(r.hum)}%</small></div>
        <button class="icon-btn" data-action="close-sheet" aria-label="close">${icon('x')}</button>
      </div>
      ${r.devices.map(deviceHtml).join('') || `<p class="empty">—</p>`}
    </div>`;
  root.querySelector('.sheet').scrollTop = scroll;
}

function logList(n) {
  if (!S.log.length) return `<div class="card empty">${t('no_events')}</div>`;
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
  return `<div class="card log">${S.log.slice(0, n).map((e) => `<div class="log-item"><time>${fmt.format(e.ts)}</time><span>${esc(fmtLog(e))}</span></div>`).join('')}</div>`;
}

function viewSecurity() {
  const m = S.security.mode;
  return `
    <div class="card sec-hero sec-${m}">
      <div class="sec-ring">${icon(m === 'off' ? 'unlock' : 'shield')}</div>
      <div><p class="eyebrow">${t('sec_mode')}</p><h2>${t('sec_' + m)}</h2><p class="muted">${t('sec_desc_' + m)}</p></div>
    </div>
    <div class="segmented">${['off', 'home', 'away'].map((k) => `<button class="${m === k ? 'active' : ''}" data-action="sec-mode" data-id="${k}">${t('sec_' + k)}</button>`).join('')}</div>
    <h2 class="section-title">${t('sensors')}</h2>
    <div class="sensor-grid">${S.security.sensors.map((s) => {
      const r = roomById(s.room);
      return `<div class="sensor ${s.state ? 'alert' : ''}">
        <span class="sensor-ic">${icon(SENSOR_ICON[s.type])}</span>
        <div class="grow"><strong>${t(s.type)}${r ? ' · ' + esc(nm(r.name)) : ''}</strong><small>${s.state ? t('detected') : t('clear')}</small></div>
        <button class="btn-ghost sm" data-action="sensor-test" data-id="${s.id}">${icon('play')} ${t('test')}</button>
      </div>`;
    }).join('')}</div>
    <h2 class="section-title">${t('events')}</h2>
    ${logList(40)}`;
}

function viewEnergy() {
  const st = stats();
  const hrs = hourly();
  const today = hrs.filter((x) => !x.future).reduce((a, x) => a + x.v, 0);
  const projected = hrs.reduce((a, x) => a + x.v, 0);
  const month = projected * 30;
  const max = Math.max(...hrs.map((x) => x.v), 0.5);
  const W = 480, H = 170, bw = 14, gap = 6, top = 10, base = 145;
  const bars = hrs.map((x, i) => {
    const h = Math.max(2, (x.v / max) * (base - top));
    const xPos = S.lang === 'ar' ? W - 12 - (i + 1) * (bw + gap) + gap : 12 + i * (bw + gap);
    return `<rect class="bar ${x.now ? 'now' : x.future ? 'future' : ''}" x="${xPos}" y="${base - h}" width="${bw}" height="${h}" rx="4"><title>${i}:00 — ${x.v} kWh</title></rect>${i % 3 === 0 ? `<text x="${xPos + bw / 2}" y="${base + 16}" text-anchor="middle">${String(i).padStart(2, '0')}</text>` : ''}`;
  }).join('');
  const roomPower = S.rooms.map((r) => ({ r, w: r.devices.reduce((a, d) => a + devicePower(d), 0) })).sort((a, b) => b.w - a.w);
  const maxR = Math.max(...roomPower.map((x) => x.w), 1);
  const topDev = S.rooms.flatMap((r) => r.devices.map((d) => ({ d, r, w: devicePower(d) }))).filter((x) => x.w > 0).sort((a, b) => b.w - a.w).slice(0, 5);
  const pct = Math.min(1, st.power / 4000);
  const C = 2 * Math.PI * 28;
  return `
    <div class="energy-hero">
      <div class="card live">
        <svg class="gauge" viewBox="0 0 70 70"><circle cx="35" cy="35" r="28" stroke="rgba(255,255,255,.08)" stroke-width="7" fill="none"/><circle cx="35" cy="35" r="28" stroke="var(--amber)" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}" transform="rotate(-90 35 35)"/></svg>
        <div><p class="eyebrow">${t('live_power')}</p><div class="live-num">${Math.round(st.power)} <small>${t('w')}</small></div></div>
      </div>
      ${stat('bolt', today.toFixed(1) + ' <small style="font-size:13px">' + t('kwh') + '</small>', t('today'), 'accent')}
      ${stat('clock', Math.round(month) + ' <small style="font-size:13px">' + t('kwh') + '</small>', t('est_month'), 'violet')}
      ${stat('save', Math.round(month * S.price) + ' <small style="font-size:13px">' + t('currency') + '</small>', t('cost_month'), 'green')}
    </div>
    <div class="grid-2" style="margin-top:16px">
      <div class="card"><h2 class="section-title" style="margin-top:0">${t('last24')}</h2><svg class="chart" viewBox="0 0 ${W} ${H}" role="img">${bars}</svg></div>
      <div class="card"><h2 class="section-title" style="margin-top:0">${t('by_room')}</h2>
        ${roomPower.map(({ r, w }) => `<div class="hbar"><div class="hbar-top"><span>${esc(nm(r.name))}</span><span class="muted">${Math.round(w)} ${t('w')}</span></div><div class="hbar-track"><div class="hbar-fill" style="width:${(w / maxR) * 100}%"></div></div></div>`).join('')}
      </div>
    </div>
    <h2 class="section-title">${t('top_devices')}</h2>
    <div class="card log">${topDev.length ? topDev.map(({ d, r, w }) => `<div class="log-item"><span class="device-ic" style="width:32px;height:32px">${icon(DEVICE_ICON[d.type])}</span><span class="grow">${esc(nm(d.name))} · <span class="muted">${esc(nm(r.name))}</span></span><b>${Math.round(w)} ${t('w')}</b></div>`).join('') : `<p class="empty">${t('none_running')}</p>`}</div>`;
}

function viewAuto() {
  return `
    <div class="section-head" style="margin-bottom:12px">
      <div><h2 class="section-title" style="margin:0">${t('automations')}</h2><p class="muted" style="font-size:13px">${t('auto_desc')}</p></div>
      <button class="btn accent" data-action="add-rule">${icon('plus')} ${t('add_rule')}</button>
    </div>
    <div class="rules">${S.automations.map((a) => `
      <div class="card rule ${a.enabled ? '' : 'off'}">
        <div class="rule-top">
          <div class="grow"><div class="rule-time">${a.time}</div><strong>${esc(nm(a.name))}</strong></div>
          <label class="switch"><input type="checkbox" data-action="rule-toggle" data-id="${a.id}" ${a.enabled ? 'checked' : ''}><span></span></label>
        </div>
        <div><span class="tag">${icon('play')} ${actionLabel(a.action)}</span></div>
        <div class="rule-meta">${a.days.length === 7 ? t('every_day') : a.days.map((d) => t('d' + d)).join(' · ')}</div>
        <div class="rule-actions">
          <button class="btn-ghost sm" data-action="run-rule" data-id="${a.id}">${icon('play')} ${t('run_now')}</button>
          <button class="btn-ghost sm" data-action="edit-rule" data-id="${a.id}">${icon('edit')} ${t('rename')}</button>
          <button class="btn-ghost sm" data-action="del-rule" data-id="${a.id}" style="color:var(--red)">${icon('trash')} ${t('delete')}</button>
        </div>
      </div>`).join('') || `<div class="card empty">—</div>`}
    </div>`;
}

const ACCENTS = ['#38bdf8', '#38e89a', '#a78bfa', '#fbbf24', '#f472b6', '#fb7185'];
function viewSettings() {
  const standalone = isStandalone();
  return `
    <div class="settings">
      <div class="card">
        <h2 class="section-title" style="margin-top:0">${icon('phone')} ${t('install_app')}</h2>
        <p class="muted" style="font-size:14px;margin-bottom:14px">${t('install_desc')}</p>
        ${standalone ? `<div class="tag" style="font-size:14px">${t('installed')}</div>` : `<button class="btn accent block" data-action="install">${icon('download')} ${t('install_now')}</button>${!deferredPrompt ? `<p class="install-hint">${isIOS ? t('ios_steps') : t('android_steps')}</p>` : ''}`}
      </div>

      <div class="card">
        <h2 class="section-title" style="margin-top:0">${icon('wifi')} ${t('connection')}</h2>
        <div class="set-row"><div class="grow"><strong><span class="status-dot"></span>${t('demo_mode')}</strong><small>${t('demo_desc')}</small></div></div>
        <div class="set-row"><div class="grow"><strong><span class="status-dot ${navigator.onLine ? 'ok' : ''}"></span>${t('system')}</strong><small>${navigator.onLine ? t('system_ok') : t('offline')}</small></div></div>
      </div>

      <div class="card">
        <h2 class="section-title" style="margin-top:0">${icon('gear')} ${t('preferences')}</h2>
        <div class="set-row"><div class="grow"><strong>${t('language')}</strong></div>
          <div class="lang-switch"><button class="${S.lang === 'ar' ? 'active' : ''}" data-action="lang" data-id="ar">العربية</button><button class="${S.lang === 'en' ? 'active' : ''}" data-action="lang" data-id="en">English</button></div></div>
        <div class="set-row"><div class="grow"><strong>${t('theme')}</strong></div>
          <div class="lang-switch">${['light', 'dark', 'auto'].map((k) => `<button class="${(S.theme || 'light') === k ? 'active' : ''}" data-action="theme" data-id="${k}">${t('theme_' + k)}</button>`).join('')}</div></div>
        <div class="set-row"><div class="grow"><strong>${t('accent')}</strong></div>
          <div class="swatches">${ACCENTS.map((c) => `<button class="swatch ${S.accent === c ? 'active' : ''}" style="background:${c}" data-action="accent" data-id="${c}" aria-label="${c}"></button>`).join('')}</div></div>
        <div class="set-row"><div class="grow"><strong>${t('haptics')}</strong></div><label class="switch"><input type="checkbox" data-action="haptics" ${S.haptics ? 'checked' : ''}><span></span></label></div>
        <div class="set-row"><div class="grow"><strong>${t('notifications')}</strong></div><label class="switch"><input type="checkbox" data-action="notify" ${S.notify ? 'checked' : ''}><span></span></label></div>
        <div class="set-row"><div class="grow"><strong>${t('kwh_price')}</strong><small>${t('currency')}</small></div><input class="input" style="width:100px" type="number" step="0.01" min="0" value="${S.price}" data-action="price"></div>
      </div>

      <div class="card">
        <div class="section-head"><h2 class="section-title" style="margin-top:0">${icon('home')} ${t('manage_rooms')}</h2><button class="btn-ghost sm" data-action="add-room">${icon('plus')} ${t('add_room')}</button></div>
        ${S.rooms.map((r) => `<div class="set-row"><span class="rc-icon" style="width:38px;height:38px">${icon(r.icon)}</span><div class="grow"><strong>${esc(nm(r.name))}</strong><small>${r.devices.length} ${t('devices')}</small></div>
          <button class="icon-btn" data-action="edit-room" data-id="${r.id}" aria-label="${t('rename')}">${icon('edit')}</button>
          <button class="icon-btn" data-action="del-room" data-id="${r.id}" aria-label="${t('delete')}" style="color:var(--red)">${icon('trash')}</button></div>`).join('')}
      </div>

      <div class="card">
        <h2 class="section-title" style="margin-top:0">${icon('save')} ${t('data')}</h2>
        <button class="btn-ghost block" style="width:100%;justify-content:center;padding:12px" data-action="export">${icon('download')} ${t('export')}</button>
        <button class="btn danger block" style="margin-top:10px" data-action="reset">${icon('trash')} ${t('reset')}</button>
      </div>
    </div>`;
}

/* ---------------- Modals ---------------- */
function renderModal() {
  const root = $('#modal-root');
  const m = ui.modal;
  if (!m) { root.innerHTML = ''; return; }
  let body = '';
  if (m.type === 'rule') {
    const a = m.data;
    body = `
      <h2>${t('add_rule')}</h2>
      <div class="field"><label>${t('rule_name')}</label><input class="input" name="name" required maxlength="40" value="${esc(a.name ? nm(a.name) : '')}"></div>
      <div class="field"><label>${t('time')}</label><input class="input" type="time" name="time" required value="${a.time || '20:00'}"></div>
      <div class="field"><label>${t('action')}</label><select class="input" name="action">${ACTIONS.map((x) => `<option value="${x}" ${a.action === x ? 'selected' : ''}>${actionLabel(x)}</option>`).join('')}</select></div>
      <div class="field"><label>${t('days')}</label><div class="days">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<button type="button" class="day ${m.days.includes(d) ? 'active' : ''}" data-action="day" data-id="${d}">${t('d' + d)}</button>`).join('')}</div></div>`;
  }
  if (m.type === 'room') {
    const r = m.data;
    body = `
      <h2>${r.id ? t('rename') : t('add_room')}</h2>
      <div class="field"><label>${t('room_name')}</label><input class="input" name="name" required maxlength="30" value="${esc(r.name ? nm(r.name) : '')}"></div>
      <div class="field"><label>${t('room_icon')}</label><div class="icon-pick">${ROOM_ICONS.map((ic) => `<button type="button" class="${m.icon === ic ? 'active' : ''}" data-action="pick-icon" data-id="${ic}">${icon(ic)}</button>`).join('')}</div></div>`;
  }
  root.innerHTML = `
    <div class="backdrop modal-root-backdrop" data-action="close-modal"></div>
    <form class="modal" id="modal-form" role="dialog" aria-modal="true">
      ${body}
      <div class="modal-actions">
        <button type="button" class="btn danger" data-action="close-modal">${t('cancel')}</button>
        <button type="submit" class="btn accent">${t('save')}</button>
      </div>
    </form>`;
  setTimeout(() => root.querySelector('input')?.focus(), 50);
}

function submitModal(form) {
  const f = new FormData(form);
  const m = ui.modal;
  if (m.type === 'rule') {
    if (!m.days.length) return;
    const name = String(f.get('name')).trim();
    const rule = { ...m.data, name: { ar: name, en: name }, time: f.get('time'), action: f.get('action'), days: [...m.days].sort() };
    if (m.data.id) S.automations = S.automations.map((a) => (a.id === rule.id ? rule : a));
    else S.automations.push({ ...rule, id: uid('a'), enabled: true });
  }
  if (m.type === 'room') {
    const name = String(f.get('name')).trim();
    if (m.data.id) {
      const r = roomById(m.data.id);
      r.name = name; r.icon = m.icon; r.aliases = [...(r.aliases || []), name.toLowerCase()];
    } else {
      const id = uid('room');
      S.rooms.push({ id, icon: m.icon, name, aliases: [name.toLowerCase()], temp: 23, hum: 47, devices: [
        dev(id + '-l1', 'light', L('الضوء الرئيسي', 'Main light'), { level: 80, watts: 12 }),
        dev(id + '-plug', 'plug', L('مقبس', 'Plug'), { watts: 60 }),
      ] });
    }
  }
  ui.modal = null;
  save(); render();
}

/* ---------------- Overlays (welcome, alarm, voice) ---------------- */
function renderOverlays() {
  const root = $('#overlay-root');
  let html = '';
  if (!S.onboarded && !isStandalone()) {
    html += `
      <div class="welcome" role="dialog" aria-modal="true">
        <div class="welcome-inner">
          <img class="welcome-logo" src="icons/icon.svg" alt="">
          <h1>${t('welcome_title')}</h1>
          <p>${t('welcome_desc')}</p>
          <div class="features">
            <div class="feature">${icon('bulb')}${t('f_lights')}</div>
            <div class="feature">${icon('shield')}${t('f_security')}</div>
            <div class="feature">${icon('mic')}${t('f_voice')}</div>
          </div>
          <button class="btn accent block" data-action="install">${icon('download')} ${t('install_now')}</button>
          ${!deferredPrompt ? `<p class="install-hint">${isIOS ? t('ios_steps') : t('android_steps')}</p>` : ''}
          <button class="btn-link" data-action="welcome-done">${t('continue_web')}</button>
          <div class="lang-switch" style="justify-content:center;margin-top:10px"><button class="${S.lang === 'ar' ? 'active' : ''}" data-action="lang" data-id="ar">العربية</button><button class="${S.lang === 'en' ? 'active' : ''}" data-action="lang" data-id="en">English</button></div>
        </div>
      </div>`;
  }
  if (ui.alarm) {
    html += `
      <div class="alarm" role="alertdialog">
        <div><div class="sec-ring">${icon('bell')}</div><h2>${t('alarm')}</h2><p style="font-size:18px;margin-bottom:24px">${esc(t('alarm_msg', ui.alarm))}</p>
        <button class="btn" style="background:#fff;color:#7f1d1d" data-action="dismiss-alarm">${t('dismiss')}</button></div>
      </div>`;
  }
  if (ui.listening) {
    html += `
      <div class="voice-overlay" data-action="stop-voice">
        <div><div class="voice-orb">${icon('mic')}</div><h2>${t('listening')}</h2><p class="muted" style="margin-top:8px;max-width:340px">${t('voice_hint')}</p></div>
      </div>`;
  }
  root.innerHTML = html;
}

/* ---------------- Toasts ---------------- */
function toast(msg, actionLabel, onAction, ms = 2800) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>${esc(msg)}</span>`;
  if (actionLabel) {
    const b = document.createElement('button');
    b.textContent = actionLabel;
    b.onclick = () => { onAction(); el.remove(); };
    el.appendChild(b);
    ms = 12000;
  }
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), ms);
}

/* ---------------- Voice control ---------------- */
let recognizer = null;
const norm = (s) => s.toLowerCase().replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim();
const ON_W = ['شعل', 'شغل', 'ولع', 'اشعل', 'افتح', 'turn on', 'switch on', 'open', 'start'];
const OFF_W = ['طفي', 'اطفي', 'اطفا', 'طفا', 'سد', 'اغلق', 'سكر', 'وقف', 'turn off', 'switch off', 'close', 'stop'];
const ALL_W = ['كلشي', 'كل شي', 'الكل', 'جميع', 'كل الاضواء', 'everything', 'all'];
const TYPE_W = {
  light: ['ضو', 'ضوء', 'اضاءه', 'لومير', 'ضواو', 'light', 'lamp'],
  ac: ['مكيف', 'كليم', 'تكييف', 'clim', 'air', ' ac'],
  curtain: ['ستار', 'ريدو', 'curtain', 'blind'],
  tv: ['تلفاز', 'تلفزه', 'تلفزيون', 'tv', 'television'],
  fan: ['مروحه', 'فان', 'شفاط', 'fan'],
};
const SCENE_W = { morning: ['صباح', 'morning'], away: ['خروج', 'خارج', 'away', 'leaving'], night: ['ليل', 'نعاس', 'night', 'sleep'], movie: ['سينما', 'فيلم', 'movie', 'cinema'] };

function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast(t('voice_unsupported'));
  recognizer = new SR();
  recognizer.lang = S.lang === 'ar' ? 'ar-MA' : 'en-US';
  recognizer.interimResults = false;
  recognizer.maxAlternatives = 1;
  recognizer.onresult = (e) => handleCommand(e.results[0][0].transcript);
  recognizer.onerror = () => {};
  recognizer.onend = () => { ui.listening = false; renderOverlays(); };
  ui.listening = true; renderOverlays(); haptic(15);
  try { recognizer.start(); } catch (e) { ui.listening = false; renderOverlays(); }
}

function handleCommand(raw) {
  const s = ' ' + norm(raw) + ' ';
  const has = (arr) => arr.some((w) => s.includes(norm(w)));
  const off = has(OFF_W), on = !off && has(ON_W);
  const all = has(ALL_W);
  const type = Object.keys(TYPE_W).find((k) => has(TYPE_W[k]));
  const room = S.rooms.find((r) => [nm(r.name, 'ar'), nm(r.name, 'en'), ...(r.aliases || [])].some((a) => a && s.includes(norm(a))));

  // Security
  if (has(['حمايه', 'انذار', 'alarm', 'security', 'arm'])) {
    setSecurity(off || has(['عطل', 'disarm']) ? 'off' : 'away');
    return addVoiceLog(raw);
  }
  // Scenes (only when no explicit device/room)
  if (!type && !room) {
    const sc = Object.keys(SCENE_W).find((k) => has(SCENE_W[k]));
    if (sc) { runScene(sc); return addVoiceLog(raw); }
    if (off && all) { runScene('alloff'); return addVoiceLog(raw); }
  }
  if (!on && !off) return toast(t('not_understood', raw));

  const targets = [];
  const roomsToUse = room && !all ? [room] : S.rooms;
  roomsToUse.forEach((r) => r.devices.forEach((d) => {
    if (type ? d.type === type : d.type === 'light') targets.push([d, r]);
  }));
  if (!targets.length) return toast(t('not_understood', raw));
  targets.forEach(([d, r]) => setDevice(d, r, on, { log: false }));
  addVoiceLog(raw);
  save(); render();
  toast(t('done_cmd', raw));
}
function addVoiceLog(raw) { addLog('log_voice', { ar: raw, en: raw }); save(); }

/* ---------------- PWA install ---------------- */
let deferredPrompt = null;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const canInstall = () => !!deferredPrompt && !isStandalone();

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  render();
});
window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  S.onboarded = true; save();
  toast(t('installed'));
  render();
});
async function doInstall() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice.catch(() => null);
    deferredPrompt = null;
    if (choice && choice.outcome === 'accepted') S.onboarded = true;
    save(); render();
  } else {
    toast(isIOS ? t('ios_steps') : t('android_steps'), undefined, undefined, 7000);
  }
}

/* ---------------- Events ---------------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  // clicks inside a switch are handled by the 'change' event
  if (e.target.closest('.switch')) return;
  const { action, id } = el.dataset;
  switch (action) {
    case 'nav': ui.view = el.dataset.view; ui.room = null; history.replaceState(null, '', '#' + ui.view); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); break;
    case 'open-room': ui.room = id; haptic(8); renderSheet(true); break;
    case 'close-sheet': ui.room = null; renderSheet(); break;
    case 'scene': runScene(id); break;
    case 'all-lights': setAllLights(el.dataset.on === '1'); haptic(); save(); render(); break;
    case 'ac-step': { const [d, r] = findDevice(id); d.target = Math.min(30, Math.max(16, d.target + +el.dataset.delta)); Backend.send(d, r); haptic(6); save(); renderSheet(); break; }
    case 'fan-speed': { const [d, r] = findDevice(id); d.level = +el.dataset.level; Backend.send(d, r); haptic(6); save(); render(); break; }
    case 'sec-mode': setSecurity(id); break;
    case 'sensor-test': triggerSensor(id); break;
    case 'dismiss-alarm': ui.alarm = null; renderOverlays(); break;
    case 'add-rule': ui.modal = { type: 'rule', data: {}, days: [0, 1, 2, 3, 4, 5, 6] }; renderModal(); break;
    case 'edit-rule': { const a = S.automations.find((x) => x.id === id); ui.modal = { type: 'rule', data: a, days: [...a.days] }; renderModal(); break; }
    case 'del-rule': S.automations = S.automations.filter((a) => a.id !== id); save(); render(); break;
    case 'run-rule': { const a = S.automations.find((x) => x.id === id); addLog('log_auto', a.name); runAction(a.action, 'auto'); toast(t('log_auto', nm(a.name))); break; }
    case 'day': { e.preventDefault(); const d = +id; const days = ui.modal.days; ui.modal.days = days.includes(d) ? days.filter((x) => x !== d) : [...days, d]; el.classList.toggle('active'); break; }
    case 'pick-icon': ui.modal.icon = id; el.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === el)); break;
    case 'close-modal': ui.modal = null; renderModal(); break;
    case 'add-room': ui.modal = { type: 'room', data: {}, icon: 'sofa' }; renderModal(); break;
    case 'edit-room': { const r = roomById(id); ui.modal = { type: 'room', data: r, icon: r.icon }; renderModal(); break; }
    case 'del-room': { const r = roomById(id); if (confirm(t('delete_room_confirm', nm(r.name)))) { S.rooms = S.rooms.filter((x) => x.id !== id); save(); render(); } break; }
    case 'lang': S.lang = id; save(); render(); break;
    case 'accent': S.accent = id; save(); render(); break;
    case 'theme': S.theme = id; save(); render(); break;
    case 'theme-toggle': S.theme = resolvedTheme() === 'light' ? 'dark' : 'light'; haptic(8); save(); render(); break;
    case 'install': doInstall(); break;
    case 'welcome-done': S.onboarded = true; save(); renderOverlays(); break;
    case 'voice': startVoice(); break;
    case 'stop-voice': recognizer?.stop(); break;
    case 'export': exportBackup(); break;
    case 'reset': if (confirm(t('reset_confirm'))) { const lang = S.lang; S = structuredClone(DEFAULTS); S.lang = lang; S.onboarded = true; ui.room = null; save(); render(); } break;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (ui.modal) { ui.modal = null; renderModal(); } else if (ui.room) { ui.room = null; renderSheet(); }
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.room-card')) { e.preventDefault(); ui.room = e.target.dataset.id; renderSheet(true); }
});

document.addEventListener('change', (e) => {
  const el = e.target;
  const { action, id } = el.dataset;
  if (!action) return;
  haptic();
  switch (action) {
    case 'device': { const [d, r] = findDevice(id); setDevice(d, r, el.checked); break; }
    case 'room-lights': { const r = roomById(id); r.devices.filter((d) => d.type === 'light').forEach((d) => setDevice(d, r, el.checked)); break; }
    case 'level': { const [d, r] = findDevice(id); d.level = +el.value; if (d.type === 'curtain') d.on = d.level > 0; ui.dragging = false; Backend.send(d, r); break; }
    case 'rule-toggle': { const a = S.automations.find((x) => x.id === id); a.enabled = el.checked; break; }
    case 'haptics': S.haptics = el.checked; break;
    case 'notify': return toggleNotify(el);
    case 'price': S.price = Math.max(0, parseFloat(el.value) || 0); break;
    default: return;
  }
  save(); render();
});

document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.dataset.action !== 'level') return;
  ui.dragging = true;
  const [d] = findDevice(el.dataset.id);
  d.level = +el.value;
  const o = $('#o-' + d.id); if (o) o.textContent = d.level + '%';
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'modal-form') { e.preventDefault(); submitModal(e.target); }
});

async function toggleNotify(el) {
  if (!el.checked) { S.notify = false; save(); return; }
  if (!('Notification' in window)) { el.checked = false; return toast(t('notif_denied')); }
  const p = await Notification.requestPermission();
  S.notify = p === 'granted';
  el.checked = S.notify;
  if (!S.notify) toast(t('notif_denied'));
  save();
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `smart-home-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast(t('backup_done'));
}

/* ---------------- Live simulation ---------------- */
function simulate() {
  S.rooms.forEach((r) => {
    const ac = r.devices.find((d) => d.type === 'ac' && d.on);
    const target = ac ? ac.target : 23.5 + Math.sin(Date.now() / 3.6e6) * 1.5;
    r.temp += (target - r.temp) * (ac ? 0.08 : 0.02) + (Math.random() - 0.5) * 0.06;
    r.hum = Math.min(80, Math.max(30, r.hum + (Math.random() - 0.5) * 0.4));
  });
  save();
  if (ui.dragging || ui.modal) return;
  renderTopbar();
  if (ui.view === 'home' || ui.view === 'energy') renderView();
  if (ui.room) renderSheet();
}

/* ---------------- Online / offline ---------------- */
window.addEventListener('offline', () => { toast(t('offline')); render(); });
window.addEventListener('online', () => { toast(t('online')); render(); });

/* ---------------- Service worker ---------------- */
function registerSW() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.register('sw.js').then((reg) => {
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw?.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          toast(t('update_ready'), t('reload'), () => nw.postMessage('skipWaiting'));
        }
      });
    });
  }).catch(() => {});
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!refreshing) { refreshing = true; location.reload(); } });
}

/* ---------------- Boot ---------------- */
function boot() {
  const hash = location.hash.slice(1);
  if (NAV.some(([v]) => v === hash)) ui.view = hash;
  const params = new URLSearchParams(location.search);
  if (isStandalone()) S.onboarded = true;
  render();
  // App shortcuts from the home-screen icon (long-press): ?scene=night
  const sc = params.get('scene');
  if (sc && SCENES[sc]) { runScene(sc); history.replaceState(null, '', location.pathname + location.hash); }
  registerSW();
  setInterval(simulate, 5000);
  setInterval(checkAutomations, 15000);
  checkAutomations();
}
boot();
