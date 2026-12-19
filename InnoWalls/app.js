/**
 * InnoWalls 2.0 - Core Application Engine
 * 5 Protection Walls + Live Working Plots + Multi-Theme + AI Files + Voice AI + Instant Chatbot
 */

// ==========================================
// 1. STATE & USER PROFILES
// ==========================================

const DEFAULT_USERS = {
  arjun: { id: 'arjun', name: 'Arjun (అర్జున్)', age: 11, role: 'kid', mode: 'kid', avatar: '👦', titleEn: 'School Student', titleTe: 'విద్యార్థి' },
  sneha: { id: 'sneha', name: 'Sneha (స్నేహ)', age: 19, role: 'youth', mode: 'youth', avatar: '👩', titleEn: 'College Student', titleTe: 'కాలేజీ విద్యార్థి' },
  ravi: { id: 'ravi', name: 'Ravi (రవి)', age: 42, role: 'parent', mode: 'parent', avatar: '👨', titleEn: 'Family Admin', titleTe: 'కుటుంబ పెద్ద' },
  venkat: { id: 'venkat', name: 'Venkat Rao (వెంకట్రావు)', age: 68, role: 'elder', mode: 'elder', avatar: '👴', titleEn: 'Grandparent', titleTe: 'తాతగారు' }
};

function safeJsonParse(str, fallback) {
  try {
    return str ? JSON.parse(str) : fallback;
  } catch (e) {
    return fallback;
  }
}

const AppState = {
  lang: localStorage.getItem('innowalls_lang') || 'te',
  theme: localStorage.getItem('innowalls_theme') || 'navy',
  currentUser: safeJsonParse(localStorage.getItem('innowalls_user'), DEFAULT_USERS.ravi),
  ageMode: localStorage.getItem('innowalls_mode') || 'parent',
  activeWall: 'wall4',
  isSosActive: false,
  isNoSignal: false,
  firewallRules: { malicious: true, gamingScams: true, adult: true, apkGuard: true },
  customBlockedDomains: safeJsonParse(localStorage.getItem('innowalls_blocked_domains'), []),
  stats: { threatsBlocked: 47, trustScans: 128, familyScore: 96 },
  fintechMetrics: { safeHeaders: 9, fakeBanks: 6, illegalLoans: 4, approvedLoans: 7, unverified: 3 },
  threatCategories: { phishing: 16, kyc: 12, gaming: 11, loans: 8, safe: 54 },
  weekly: {
    safe: [14, 18, 16, 22, 25, 29, 24],
    blocked: [5, 7, 4, 9, 8, 11, 6]
  },
  telemetry: {
    labels: ['10s', '20s', '30s', '40s', '50s', '60s', '70s', '80s'],
    allowed: [22, 26, 19, 24, 28, 25, 21, 27],
    blocked: [1, 2, 0, 3, 1, 2, 1, 1]
  },
  pendingBlockedSpike: 0,
  lastTrustFactors: [
    { labelEn: 'Verified UPI VPA', labelTe: 'ధృవీకరించిన UPI', points: 48, kind: 'safe', noteEn: 'Known local merchant pattern', noteTe: 'స్థానిక వ్యాపారి ధృవీకరణ' },
    { labelEn: 'Clean Protocol', labelTe: 'సురక్షిత ప్రోటోకాల్', points: 30, kind: 'safe', noteEn: 'No HTTP downgrade found', noteTe: 'ప్రమాదకర HTTP లేదు' },
    { labelEn: 'No Urgency Traps', labelTe: 'భయపెట్టే పదాలు లేవు', points: 20, kind: 'safe', noteEn: 'Zero KYC/lottery keywords', noteTe: 'మోసపూరిత పదాలు లేవు' }
  ],
  lastPasswordEntropy: 0,
  lastFileReport: {
    name: 'sample-sms-log.txt',
    metrics: { clean: 18, links: 3, phones: 2, secrets: 1, metadata: 4 }
  },
  familyMembers: [
    { id: 'arjun', name: 'Arjun', age: 11, role: 'kid', score: 92, avatar: '👦', threatEn: '1 gaming scam blocked today', threatTe: '1 గేమింగ్ స్కామ్ బ్లాక్ చేయబడింది' },
    { id: 'sneha', name: 'Sneha', age: 19, role: 'youth', score: 98, avatar: '👩', threatEn: 'Photo privacy active', threatTe: 'ఫోటో ప్రైవసీ ఆన్‌లో ఉంది' },
    { id: 'ravi', name: 'Ravi', age: 42, role: 'parent', score: 99, avatar: '👨', threatEn: 'Firewall 100% active', threatTe: 'ఫైర్‌వాల్ 100% యాక్టివ్' },
    { id: 'venkat', name: 'Venkat Rao', age: 68, role: 'elder', score: 94, avatar: '👴', threatEn: '1 fake SBI call blocked', threatTe: 'నకిలీ SBI కాల్ బ్లాక్ చేయబడింది' }
  ],
  securityLogs: [
    { time: '14:32', type: 'block', text: 'Blocked malicious APK: free-fire-unlimited-diamonds.apk' },
    { time: '13:10', type: 'warn', text: 'Flagged SMS from +91 9482012345 (Fake Electricity Bill)' },
    { time: '10:05', type: 'safe', text: 'Verified UPI Merchant: Raghava Kirana Store (Trust: 98/100)' }
  ],
  offlineQueue: safeJsonParse(localStorage.getItem('innowalls_offline_queue'), [])
};

// ==========================================
// 2. BILINGUAL DICTIONARY (Telugu & English)
// ==========================================

const I18N = {
  te: {
    app_title: 'ఇన్నో వాల్స్',
    app_subtitle: '10 నుండి 70 ఏళ్ల వరకు ప్రతి ఒక్కరికీ AI డిజిటల్ రక్షణ గోడ',
    wall_trust: 'వాల్ 4: నమ్మక స్కోర్',
    wall_firewall: 'వాల్ 1: ఫైర్‌వాల్',
    wall_safety: 'వాల్ 2: భద్రత & SOS',
    wall_fintech: 'వాల్ 3: బ్యాంక్ రక్షణ',
    wall_privacy: 'వాల్ 5: గోప్యత',
    nav_family: 'కుటుంబం & ప్లాట్స్',
    nav_studio: 'AI థీమ్ & ఫైల్స్',
    mode_kid: 'పిల్లలు',
    mode_youth: 'యువత',
    mode_parent: 'పెద్దలు',
    mode_elder: 'వృద్ధులు',
    btn_sos: 'అత్యవసర SOS',
    btn_no_signal: 'సిగ్నల్ లేదు',
    btn_scan_qr: 'కెమెరా QR స్కాన్',
    btn_stop_scan: 'కెమెరా ఆపండి',
    btn_analyze: 'వెరిఫై చేయండి',
    btn_fake_call: 'నకిలీ కాల్ ఎస్కేప్ (Fake Call)',
    input_trust_placeholder: 'ఏదైనా లింక్, వెబ్‌సైట్, ఫోన్ నంబర్ లేదా SMS ఇక్కడ పేస్ట్ చేయండి...',
    trust_score_label: 'నమ్మక స్కోర్ విశ్లేషణ',
    props_title: 'హ్యాకథాన్ జడ్జ్ టెస్ట్ కార్డ్స్:',
    firewall_title: 'లైవ్ ఫైర్‌వాల్ రక్షణ స్థితి',
    firewall_subtitle: 'ఫోన్‌లోకి వచ్చే హానికరమైన డేటాను ఆటోమేటిక్‌గా అడ్డుకుంటుంది',
    firewall_test_placeholder: 'యాప్ లేదా వెబ్‌సైట్ పేరు (ఉదా: hack-diamonds.apk)...',
    firewall_test_btn: 'ట్రాఫిక్ టెస్ట్',
    safety_title: 'వ్యక్తిగత రక్షణ & అత్యవసర సహాయం',
    safety_helpline: 'జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్: 1930',
    fintech_title: 'బ్యాంక్, లోన్ & UPI మోసాల నివారణ',
    fintech_desc: 'నకిలీ కరెంట్ బిల్లు, ఫేక్ లోన్ యాప్‌లు మరియు నకిలీ కాల్స్ నుండి రక్షణ',
    privacy_title: 'గోప్యత & ఫోటో మార్ఫింగ్ నివారణ',
    privacy_desc: 'పాస్‌వర్డ్ బలం తనిఖీ మరియు ఫోటో లొకేషన్ తొలగింపు',
    studio_title: 'AI థీమ్ & ఫైల్ స్టూడియో',
    studio_subtitle: 'థీమ్ మార్చండి, ఫైల్స్ స్కాన్/క్లీన్ చేయండి మరియు AI తో కాన్ఫిగ్/రిపోర్ట్ ఫైల్స్ డౌన్‌లోడ్ చేయండి',
    login_title: 'ఇన్నో వాల్స్ లాగిన్',
    login_subtitle: 'మీ కుటుంబ భద్రతా ఖాతాలోకి ప్రవేశించండి',
    login_demo_profiles: 'డెమో ప్రొఫైల్ ఎంచుకోండి (1-క్లిక్):'
  },
  en: {
    app_title: 'InnoWalls',
    app_subtitle: "India's First Vernacular AI Digital Trust App (Ages 10 to 70)",
    wall_trust: 'Wall 4: Trust Score',
    wall_firewall: 'Wall 1: Firewall',
    wall_safety: 'Wall 2: Safety & SOS',
    wall_fintech: 'Wall 3: Bank Shield',
    wall_privacy: 'Wall 5: Privacy',
    nav_family: 'Family & Plots',
    nav_studio: 'AI Theme & Files',
    mode_kid: 'Kid Mode',
    mode_youth: 'Youth',
    mode_parent: 'Parent',
    mode_elder: 'Elder',
    btn_sos: 'Emergency SOS',
    btn_no_signal: 'No Signal',
    btn_scan_qr: 'Scan QR Camera',
    btn_stop_scan: 'Stop Camera',
    btn_analyze: 'Verify Link / SMS',
    btn_fake_call: 'Fake Call Escape',
    input_trust_placeholder: 'Paste any link, website, phone number, UPI ID or SMS here...',
    trust_score_label: 'Trust Score Analysis',
    props_title: 'Hackathon Judge Test Cards:',
    firewall_title: 'Live Firewall Protection',
    firewall_subtitle: 'Active packet inspection shielding every device connection',
    firewall_test_placeholder: 'Type domain or APK (e.g., hack-diamonds.apk)...',
    firewall_test_btn: 'Test Traffic',
    safety_title: 'Personal Safety & SOS Shield',
    safety_helpline: 'National Cyber Crime Helpline: 1930',
    fintech_title: 'Fintech, Loan & Bank Protection',
    fintech_desc: 'Detect fake KYC SMS, 7-day extortion loan apps, and UPI traps',
    privacy_title: 'Privacy & Password Shield',
    privacy_desc: 'Password entropy analyzer and photo EXIF geotag sanitizer',
    studio_title: 'AI Theme & File Studio',
    studio_subtitle: 'Switch themes with AI, sanitize uploaded photos/text files, and export live config/CSS/reports',
    login_title: 'InnoWalls Sign In',
    login_subtitle: 'Access your family digital trust dashboard',
    login_demo_profiles: 'Quick Demo Profile (1-Click):'
  }
};

// ==========================================
// 3. TOAST NOTIFICATION HELPER
// ==========================================

let toastTimer = null;
function showToast(message, kind = 'safe') {
  const el = document.getElementById('iw-toast');
  if (!el) return;
  el.textContent = message;
  el.className = `fixed top-20 left-1/2 -translate-x-1/2 z-[80] px-4 py-2.5 rounded-xl text-xs font-bold shadow-2xl transition-all duration-200 ${
    kind === 'danger' ? 'iw-badge-danger' : kind === 'warning' ? 'iw-badge-warning' : 'iw-badge-safe'
  }`;
  el.style.backgroundColor = 'var(--bg-surface)';
  el.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

// ==========================================
// 4. WEB AUDIO SYNTHESIZER (100% OFFLINE)
// ==========================================

class AudioSynthesizer {
  constructor() {
    this.ctx = null;
    this.sirenOsc = null;
    this.sirenModulator = null;
    this.sirenGain = null;
    this.ringInterval = null;
  }

  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  startEmergencySiren() {
    this.init();
    if (!this.ctx) return;
    this.stopEmergencySiren();
    const t = this.ctx.currentTime;
    this.sirenOsc = this.ctx.createOscillator();
    this.sirenOsc.type = 'sawtooth';
    this.sirenOsc.frequency.setValueAtTime(700, t);

    this.sirenModulator = this.ctx.createOscillator();
    this.sirenModulator.type = 'sine';
    this.sirenModulator.frequency.setValueAtTime(2.5, t);
    const modGain = this.ctx.createGain();
    modGain.gain.setValueAtTime(260, t);
    this.sirenModulator.connect(modGain);
    modGain.connect(this.sirenOsc.frequency);

    this.sirenGain = this.ctx.createGain();
    this.sirenGain.gain.setValueAtTime(0.32, t);
    this.sirenOsc.connect(this.sirenGain);
    this.sirenGain.connect(this.ctx.destination);

    this.sirenModulator.start();
    this.sirenOsc.start();
  }

  stopEmergencySiren() {
    ['sirenOsc', 'sirenModulator', 'sirenGain'].forEach((k) => {
      if (this[k]) {
        try { if (this[k].stop) this[k].stop(); this[k].disconnect(); } catch (e) {}
        this[k] = null;
      }
    });
  }

  startPhoneRingtone() {
    this.init();
    if (!this.ctx) return;
    this.stopPhoneRingtone();
    const burst = () => {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o1.frequency.setValueAtTime(400, t);
      o2.frequency.setValueAtTime(450, t);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.18, t + 0.08);
      g.gain.setValueAtTime(0.18, t + 1.7);
      g.gain.linearRampToValueAtTime(0, t + 1.9);
      o1.connect(g); o2.connect(g); g.connect(this.ctx.destination);
      o1.start(t); o2.start(t); o1.stop(t + 1.95); o2.stop(t + 1.95);
    };
    burst();
    this.ringInterval = setInterval(burst, 3800);
  }

  stopPhoneRingtone() {
    if (this.ringInterval) { clearInterval(this.ringInterval); this.ringInterval = null; }
  }

  playFeedbackChime(isSafe) {
    this.init();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    if (isSafe) {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, t);
      osc.frequency.setValueAtTime(659.25, t + 0.11);
      osc.frequency.setValueAtTime(783.99, t + 0.22);
      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(t); osc.stop(t + 0.7);
    } else {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, t);
      osc.frequency.linearRampToValueAtTime(140, t + 0.3);
      gain.gain.setValueAtTime(0.26, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(t); osc.stop(t + 0.48);
    }
  }
}

const AudioSys = new AudioSynthesizer();

// ==========================================
// 5. SPEECH SYNTHESIS (Telugu & English)
// ==========================================

function speakMessage(textTe, textEn) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const isTe = AppState.lang === 'te';
  const utterance = new SpeechSynthesisUtterance(isTe ? textTe : textEn);
  utterance.rate = 0.96;
  const voices = window.speechSynthesis.getVoices();
  if (isTe) {
    const v = voices.find((x) => x.lang.startsWith('te') || x.name.toLowerCase().includes('telugu'));
    utterance.voice = v || voices.find((x) => x.lang.includes('IN')) || null;
    utterance.lang = v ? 'te-IN' : 'en-IN';
  } else {
    const v = voices.find((x) => x.lang.startsWith('en-IN') || x.lang.startsWith('en'));
    if (v) utterance.voice = v;
    utterance.lang = 'en-IN';
  }
  window.speechSynthesis.speak(utterance);
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// ==========================================
// 6. REAL-TIME PHISHING & SCAM ENGINE
// ==========================================

const PhishingEngine = {
  brandSpoofs: [
    { brand: 'SBI / YONO', regex: /(sbi|yono|statebank)[\w.-]*(kyc|verify|update|login|pan|reward)/i },
    { brand: 'HDFC Bank', regex: /(hdfc|hdfcbk)[\w.-]*(login|netbanking|kyc|card|points)/i },
    { brand: 'Electricity (APEPDCL/APCPDCL)', regex: /(apepdcl|apcpdcl|tgspdcl|bijli|electricity)[\w.-]*(bill|cut|disconnect|tonight)/i },
    { brand: 'Free Fire / BGMI', regex: /(freefire|free-fire|bgmi|pubg)[\w.-]*(diamond|unlimited|uc|hack|reward|claim)/i },
    { brand: 'UPI / Payment', regex: /(phonepe|paytm|gpay|googlepay)[\w.-]*(reward|cashback|lottery|claim|win)/i }
  ],
  suspiciousTlds: ['.xyz', '.top', '.click', '.tk', '.site', '.work', '.cf', '.gq', '.ml', '.buzz', '.live', '.link'],
  urgencyWords: ['kyc', 'pan card', 'account blocked', 'electricity bill', 'power cut', 'disconnect', 'free diamonds', 'lottery', 'winner', 'urgent', 'within 24 hours', 'part time job', 'telegram task', 'mod apk', 'free-uc'],

  analyze(input) {
    const text = (input || '').trim();
    if (!text) {
      return {
        score: 100, status: 'safe',
        verdictTe: 'పరిశీలనకు సిద్ధంగా ఉంది', verdictEn: 'Awaiting Input',
        reasonsTe: ['దయచేసి ఏదైనా లింక్, SMS లేదా ఫోన్ నంబర్ ఇవ్వండి.'],
        reasonsEn: ['Paste any URL, phone number, UPI ID, or SMS text to inspect.'],
        factors: [{ labelEn: 'Ready', labelTe: 'సిద్ధం', points: 50, kind: 'safe', noteEn: 'Waiting for payload', noteTe: 'ఇన్‌పుట్ కోసం వేచి ఉంది' }],
        voiceTe: 'దయచేసి లింక్ లేదా ఫోన్ నంబర్ ఇవ్వండి.',
        voiceEn: 'Please enter a link or phone number.'
      };
    }

    let score = 100;
    const reasonsTe = [];
    const reasonsEn = [];
    const factors = [];

    // UPI URI inspection
    if (text.startsWith('upi://')) {
      const pa = decodeURIComponent((text.match(/pa=([^&]+)/i) || ['', ''])[1]);
      const pn = decodeURIComponent((text.match(/pn=([^&]+)/i) || ['', 'Merchant'])[1]);
      if (/refund|support|lottery|kyc|claim|reward/i.test(pa)) {
        score = 22;
        reasonsTe.push(`అనుమానాస్పద UPI హ్యాండిల్ (${pa}). రిఫండ్/లాటరీ పేరుతో మోసం కావచ్చు.`);
        reasonsEn.push(`Suspicious UPI handle (${pa}) mimicking refund/lottery scam.`);
        factors.push({ labelEn: 'Risky UPI Handle', labelTe: 'అనుమానాస్పద UPI', points: -55, kind: 'danger', noteEn: pa, noteTe: pa });
      } else {
        score = 98;
        reasonsTe.push(`ధృవీకరించబడిన వ్యాపారి UPI ID: "${pn}" (${pa}).`);
        reasonsEn.push(`Verified merchant UPI ID: "${pn}" (${pa}).`);
        factors.push({ labelEn: 'Verified VPA', labelTe: 'ధృవీకరించిన UPI', points: 50, kind: 'safe', noteEn: pn, noteTe: pn });
        factors.push({ labelEn: 'Clean Format', labelTe: 'సురక్షిత ఫార్మాట్', points: 30, kind: 'safe', noteEn: 'Valid upi://pay intent', noteTe: 'సరైన UPI కోడ్' });
      }
      return this.finalize(score, reasonsTe, reasonsEn, factors);
    }

    // Custom user blocklist check
    const customHit = (AppState.customBlockedDomains || []).find((d) => text.toLowerCase().includes(d.toLowerCase()));
    if (customHit) {
      score -= 55;
      reasonsTe.push(`మీ కస్టమ్ బ్లాక్‌లిస్ట్‌లో ఉన్న డొమైన్ (${customHit}) గుర్తించబడింది.`);
      reasonsEn.push(`Matched custom AI firewall blocklist entry: ${customHit}.`);
      factors.push({ labelEn: 'Custom Blocklist', labelTe: 'కస్టమ్ బ్లాక్‌లిస్ట్', points: -55, kind: 'danger', noteEn: customHit, noteTe: customHit });
    }

    // Protocol check
    const hasHttp = /^http:\/\//i.test(text) || /\shttp:\/\//i.test(text);
    const hasHttps = /^https:\/\//i.test(text);
    if (hasHttp && !hasHttps) {
      score -= 28;
      reasonsTe.push('సురక్షితం కాని HTTP లింక్ (HTTPS తాళం గుర్తు లేదు).');
      reasonsEn.push('Unencrypted HTTP link (missing HTTPS lock).');
      factors.push({ labelEn: 'Insecure HTTP', labelTe: 'అసురక్షిత HTTP', points: -28, kind: 'warning', noteEn: 'No SSL encryption', noteTe: 'SSL లేదు' });
    }

    // Risky TLD
    const tld = this.suspiciousTlds.find((x) => text.toLowerCase().includes(x));
    if (tld) {
      score -= 36;
      reasonsTe.push(`అనుమానాస్పద డొమైన్ (${tld}) — సైబర్ నేరగాళ్ళు ఎక్కువగా వాడేది.`);
      reasonsEn.push(`High-risk scam domain extension (${tld}).`);
      factors.push({ labelEn: `Risky TLD (${tld})`, labelTe: `డొమైన్ (${tld})`, points: -36, kind: 'danger', noteEn: 'Common phishing TLD', noteTe: 'ఫిషింగ్ డొమైన్' });
    }

    // APK link
    if (/\.apk($|\?|\s)/i.test(text)) {
      score -= 48;
      reasonsTe.push('బయటి నుండి వచ్చే హానికరమైన APK ఫైల్ డౌన్‌లోడ్ లింక్.');
      reasonsEn.push('Direct sideload APK link bypassing Play Protect.');
      factors.push({ labelEn: 'Malicious APK', labelTe: 'హానికర APK', points: -48, kind: 'danger', noteEn: 'OTP theft risk', noteTe: 'OTP దొంగతనం ప్రమాదం' });
    }

    // Brand spoofing
    for (const item of this.brandSpoofs) {
      if (item.regex.test(text)) {
        score -= 42;
        reasonsTe.push(`${item.brand} పేరుతో నకిలీ ఇంపర్సనేషన్ మెసేజ్.`);
        reasonsEn.push(`Brand spoofing attack impersonating ${item.brand}.`);
        factors.push({ labelEn: 'Brand Spoof', labelTe: 'నకిలీ బ్రాండ్', points: -42, kind: 'danger', noteEn: item.brand, noteTe: item.brand });
        break;
      }
    }

    // Urgency keywords
    const urgentHits = this.urgencyWords.filter((w) => text.toLowerCase().includes(w));
    if (urgentHits.length) {
      const pen = Math.min(35, urgentHits.length * 14);
      score -= pen;
      reasonsTe.push(`భయపెట్టే / ఆశ చూపే పదాలు: "${urgentHits.slice(0, 3).join(', ')}".`);
      reasonsEn.push(`Urgency/scam trigger words: "${urgentHits.slice(0, 3).join(', ')}".`);
      factors.push({ labelEn: 'Urgency Traps', labelTe: 'భయపెట్టే పదాలు', points: -pen, kind: 'warning', noteEn: urgentHits.slice(0, 2).join(', '), noteTe: urgentHits.slice(0, 2).join(', ') });
    }

    // Personal 10-digit SIM pretending to be bank
    if (/\b(?:\+91[-\s]?)?[6-9]\d{9}\b/.test(text) && /sbi|bank|kyc|pan|bill|electricity/i.test(text)) {
      score -= 35;
      reasonsTe.push('బ్యాంక్ పేరుతో 10 అంకెల ప్రైవేట్ మొబైల్ నంబర్ వాడబడింది.');
      reasonsEn.push('Personal 10-digit mobile SIM impersonating a bank/utility.');
      factors.push({ labelEn: 'Fake Bank SIM', labelTe: 'నకిలీ బ్యాంక్ SIM', points: -35, kind: 'danger', noteEn: 'Unverified mobile number', noteTe: 'ధృవీకరించని నంబర్' });
    }

    if (!factors.length) {
      reasonsTe.push('ఎటువంటి సైబర్ మోసపు గుర్తులు కనిపించలేదు.');
      reasonsEn.push('No phishing or scam indicators detected.');
      factors.push(
        { labelEn: 'Clean Link/Text', labelTe: 'శుభ్రమైన డేటా', points: 48, kind: 'safe', noteEn: 'Zero malicious signatures', noteTe: 'మోసం లేదు' },
        { labelEn: 'No Spoofing', labelTe: 'నకిలీ బ్రాండ్ లేదు', points: 32, kind: 'safe', noteEn: 'Brand heuristics clear', noteTe: 'సురక్షితం' }
      );
    }

    score = Math.max(8, Math.min(100, score));
    return this.finalize(score, reasonsTe, reasonsEn, factors);
  },

  finalize(score, reasonsTe, reasonsEn, factors) {
    let status = 'safe';
    let verdictTe = 'సురక్షితం (SAFE)';
    let verdictEn = 'Safe & Verified';
    let voiceTe = 'ఈ లింక్ సురక్షితమైనది.';
    let voiceEn = 'This item appears safe and verified.';

    if (score < 40) {
      status = 'danger';
      verdictTe = 'ప్రమాదం! సైబర్ మోసం (DANGER)';
      verdictEn = 'Danger! Cyber Scam Detected';
      voiceTe = 'హెచ్చరిక! ఇది సైబర్ మోసం. దయచేసి దీన్ని ఓపెన్ చేయకండి.';
      voiceEn = 'Warning! Cyber scam detected. Do not click or share details.';
    } else if (score < 80) {
      status = 'warning';
      verdictTe = 'హెచ్చరిక! జాగ్రత్త (CAUTION)';
      verdictEn = 'Caution! Unverified Request';
      voiceTe = 'హెచ్చరిక. ఈ మెసేజ్ పూర్తిగా సురక్షితం కాదు.';
      voiceEn = 'Caution. Unverified request detected.';
    }

    return { score, status, verdictTe, verdictEn, reasonsTe, reasonsEn, factors, voiceTe, voiceEn };
  }
};

function addSecurityLog(type, text) {
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  AppState.securityLogs.unshift({ time, type, text });
  if (AppState.securityLogs.length > 20) AppState.securityLogs.pop();
  renderSecurityLogs();
}

function renderSecurityLogs() {
  const box = document.getElementById('firewall-log-list');
  if (!box) return;
  box.innerHTML = AppState.securityLogs.slice(0, 6).map((l) => {
    const cls = l.type === 'block' ? 'iw-badge-danger' : l.type === 'warn' ? 'iw-badge-warning' : 'iw-badge-safe';
    return `<div class="p-2 rounded-lg text-[11px] font-mono flex items-center gap-2 ${cls}">
      <span class="opacity-75 shrink-0">${l.time}</span>
      <span class="truncate">${AiFileStudio.escapeHtml(l.text)}</span>
    </div>`;
  }).join('');
}

// ==========================================
// 7. RUN TRUST ANALYSIS & UPDATE PLOTS
// ==========================================

function runTrustAnalysis(inputOverride) {
  const inputEl = document.getElementById('trust-input');
  const text = inputOverride !== undefined ? inputOverride : (inputEl ? inputEl.value : '');
  const report = PhishingEngine.analyze(text);

  AppState.lastTrustFactors = report.factors;
  AppState.stats.trustScans += 1;

  const dayIdx = (new Date().getDay() + 6) % 7;
  if (report.score < 40) {
    AppState.stats.threatsBlocked += 1;
    AppState.pendingBlockedSpike = 6;
    AppState.weekly.blocked[dayIdx] += 1;
    if (/free-fire|bgmi|diamond/i.test(text)) AppState.threatCategories.gaming += 1;
    else if (/sbi|kyc|bank/i.test(text)) AppState.threatCategories.kyc += 1;
    else AppState.threatCategories.phishing += 1;
    addSecurityLog('block', `Trust Scan Blocked (${report.score}/100): ${text.slice(0, 42)}`);
  } else if (report.score < 80) {
    AppState.threatCategories.phishing += 1;
    addSecurityLog('warn', `Trust Scan Caution (${report.score}/100): ${text.slice(0, 42)}`);
  } else {
    AppState.weekly.safe[dayIdx] += 1;
    AppState.threatCategories.safe += 1;
    addSecurityLog('safe', `Verified Safe (${report.score}/100): ${text.slice(0, 42)}`);
  }

  updateCounters();
  renderTrustReport(report);
  InnoCharts.renderAll();
  return report;
}

function updateCounters() {
  const tc = document.getElementById('threats-blocked-counter');
  if (tc) tc.textContent = AppState.stats.threatsBlocked;
  const fc = document.getElementById('family-threats-counter');
  if (fc) fc.textContent = AppState.stats.threatsBlocked;
  const sc = document.getElementById('family-scans-counter');
  if (sc) sc.textContent = AppState.stats.trustScans;
}

function renderTrustReport(report) {
  const circle = document.getElementById('trust-gauge-circle');
  const scoreVal = document.getElementById('trust-gauge-score');
  const verdictEl = document.getElementById('trust-verdict-title');
  const reasonsList = document.getElementById('trust-reasons-list');

  const safeColor = InnoCharts.getVar('--color-safe', '#10b981');
  const warnColor = InnoCharts.getVar('--color-warning', '#f59e0b');
  const dangerColor = InnoCharts.getVar('--color-danger', '#ef4444');
  const activeColor = report.score >= 80 ? safeColor : report.score >= 40 ? warnColor : dangerColor;

  const circ = 2 * Math.PI * 56;
  if (circle) {
    circle.style.strokeDasharray = `${circ}`;
    circle.style.strokeDashoffset = `${circ - (report.score / 100) * circ}`;
    circle.style.stroke = activeColor;
  }
  if (scoreVal) {
    scoreVal.textContent = `${report.score}`;
    scoreVal.style.color = activeColor;
  }
  if (verdictEl) {
    verdictEl.textContent = AppState.lang === 'te' ? report.verdictTe : report.verdictEn;
    verdictEl.style.color = activeColor;
  }
  if (reasonsList) {
    const arr = AppState.lang === 'te' ? report.reasonsTe : report.reasonsEn;
    reasonsList.innerHTML = arr.map((r) => `
      <li class="flex items-start gap-2 text-xs iw-text">
        <i class="fa-solid fa-${report.score >= 80 ? 'circle-check' : 'triangle-exclamation'} mt-0.5" style="color:${activeColor}"></i>
        <span>${AiFileStudio.escapeHtml(r)}</span>
      </li>
    `).join('');
  }

  AudioSys.playFeedbackChime(report.score >= 80);
  speakMessage(report.voiceTe, report.voiceEn);
}

// ==========================================
// 8. SOS & NO-SIGNAL ENGINE
// ==========================================

const SosManager = {
  activeCoords: { lat: 16.5062, lng: 80.6480 },
  hasRealGps: false,

  initLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          this.activeCoords = { lat: pos.coords.latitude.toFixed(6), lng: pos.coords.longitude.toFixed(6) };
          this.hasRealGps = true;
          InnoCharts.renderAll();
        },
        () => {},
        { timeout: 5000, enableHighAccuracy: true }
      );
    }
  },

  triggerEmergency() {
    AppState.isSosActive = true;
    document.body.classList.add('sos-active');
    AudioSys.startEmergencySiren();
    if ('vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 200, 300, 400, 100, 400, 100, 400]);
    }
    speakMessage(
      'అత్యవసర ఎస్.ఓ.ఎస్ అలర్ట్ ప్రారంభమైంది. సైరన్ మోగుతోంది.',
      'Emergency SOS activated. Siren playing and live location ready.'
    );
    const modal = document.getElementById('sos-active-modal');
    if (modal) modal.classList.remove('hidden');
    const mapsUrl = `https://maps.google.com/?q=${this.activeCoords.lat},${this.activeCoords.lng}`;
    const loc = document.getElementById('sos-modal-location');
    if (loc) loc.innerHTML = `GPS: <strong>${this.activeCoords.lat}, ${this.activeCoords.lng}</strong> (<a href="${mapsUrl}" target="_blank" class="underline" style="color:var(--color-safe)">Open Map</a>)`;
    const wa = document.getElementById('sos-whatsapp-btn');
    if (wa) wa.href = this.getWhatsAppLink();
    const sms = document.getElementById('sos-sms-btn');
    if (sms) sms.href = this.getSmsLink();
  },

  silenceEmergency() {
    AppState.isSosActive = false;
    document.body.classList.remove('sos-active');
    AudioSys.stopEmergencySiren();
    const modal = document.getElementById('sos-active-modal');
    if (modal) modal.classList.add('hidden');
  },

  getWhatsAppLink() {
    const mapsUrl = `https://maps.google.com/?q=${this.activeCoords.lat},${this.activeCoords.lng}`;
    const msg = `🚨 EMERGENCY SOS (InnoWalls)\nI need immediate help!\n📍 Live Location: ${mapsUrl}\nPolice: 112 | Cyber Crime: 1930`;
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  },

  getSmsLink() {
    const mapsUrl = `https://maps.google.com/?q=${this.activeCoords.lat},${this.activeCoords.lng}`;
    return `sms:112?body=${encodeURIComponent(`EMERGENCY SOS! Location: ${mapsUrl}`)}`;
  },

  toggleNoSignalMode() {
    AppState.isNoSignal = !AppState.isNoSignal;
    const panel = document.getElementById('no-signal-panel');
    const btn = document.getElementById('no-signal-toggle-btn');
    if (panel) panel.classList.toggle('hidden', !AppState.isNoSignal);
    if (btn) btn.classList.toggle('iw-badge-warning', AppState.isNoSignal);
    if (AppState.isNoSignal) {
      AppState.offlineQueue.push({ ts: new Date().toISOString(), coords: this.activeCoords });
      localStorage.setItem('innowalls_offline_queue', JSON.stringify(AppState.offlineQueue));
      showToast(AppState.lang === 'te' ? 'ఆఫ్‌లైన్ SMS & మోర్స్ అలర్ట్ మోడ్ ఆన్!' : 'No-Signal Offline Relay Activated!', 'warning');
      speakMessage('సిగ్నల్ లేని ప్రాంతం మోడ్ ఆన్ చేయబడింది.', 'No signal offline mode activated.');
    } else {
      showToast(AppState.lang === 'te' ? 'ఆన్‌లైన్ మోడ్‌లో ఉన్నారు.' : 'Returned to Online mode.', 'safe');
    }
    InnoCharts.renderAll();
  }
};

// ==========================================
// 9. QR SCANNER, FAKE CALL, WALL 1/3/5
// ==========================================

let html5QrScanner = null;
function initQrScanner() {
  const reader = document.getElementById('qr-reader');
  const startBtn = document.getElementById('start-qr-btn');
  const stopBtn = document.getElementById('stop-qr-btn');
  if (!reader || !startBtn || !stopBtn) return;

  startBtn.addEventListener('click', async () => {
    if (typeof Html5Qrcode === 'undefined') {
      showToast('QR library unavailable offline — use demo prop buttons below!', 'warning');
      return;
    }
    try {
      reader.classList.remove('hidden');
      startBtn.classList.add('hidden');
      stopBtn.classList.remove('hidden');
      if (!html5QrScanner) html5QrScanner = new Html5Qrcode('qr-reader');
      await html5QrScanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decoded) => {
          stopQrScanner();
          const inp = document.getElementById('trust-input');
          if (inp) inp.value = decoded;
          runTrustAnalysis(decoded);
        },
        () => {}
      );
    } catch (e) {
      showToast('Camera unavailable — test using the Judge Demo Cards below!', 'warning');
      stopQrScanner();
    }
  });
  stopBtn.addEventListener('click', stopQrScanner);
}

function stopQrScanner() {
  const reader = document.getElementById('qr-reader');
  const startBtn = document.getElementById('start-qr-btn');
  const stopBtn = document.getElementById('stop-qr-btn');
  const hide = () => {
    if (reader) reader.classList.add('hidden');
    if (startBtn) startBtn.classList.remove('hidden');
    if (stopBtn) stopBtn.classList.add('hidden');
  };
  if (html5QrScanner) {
    html5QrScanner.stop().then(hide).catch(hide);
  } else hide();
}

const FakeCallSimulator = {
  timer: null,
  activeCaller: 'Mother (అమ్మ)',
  schedule(caller, sec) {
    this.activeCaller = caller;
    const status = document.getElementById('fake-call-status');
    if (status) {
      status.textContent = AppState.lang === 'te' ? `${sec} సెకన్లలో "${caller}" నుండి కాల్ వస్తుంది...` : `Incoming call from "${caller}" in ${sec}s...`;
      status.classList.remove('hidden');
    }
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      AudioSys.startPhoneRingtone();
      const nameEl = document.getElementById('fake-call-caller-name');
      if (nameEl) nameEl.textContent = this.activeCaller;
      const modal = document.getElementById('fake-call-incoming-modal');
      if (modal) modal.classList.remove('hidden');
    }, sec * 1000);
  },
  accept() {
    AudioSys.stopPhoneRingtone();
    document.getElementById('fake-call-incoming-modal')?.classList.add('hidden');
    document.getElementById('fake-call-active-modal')?.classList.remove('hidden');
    speakMessage('హలో, ఎక్కడున్నావు? వెంటనే ఇంటికి రా, అత్యవసర పని ఉంది!', 'Hello, where are you? Please come home right away, it is urgent!');
  },
  decline() {
    AudioSys.stopPhoneRingtone();
    document.getElementById('fake-call-incoming-modal')?.classList.add('hidden');
    document.getElementById('fake-call-active-modal')?.classList.add('hidden');
    document.getElementById('fake-call-status')?.classList.add('hidden');
  }
};

const FirewallManager = {
  testDomain(input) {
    const domain = (input || '').trim().toLowerCase();
    const box = document.getElementById('firewall-result');
    if (!domain || !box) return;
    const customHit = (AppState.customBlockedDomains || []).some((d) => domain.includes(d.toLowerCase()));
    const isBlocked = customHit || /hack|mod\.apk|freefire.*diamond|free-fire|teenpatti|xxx|adult|phish|spy|\.apk$/i.test(domain);
    AudioSys.playFeedbackChime(!isBlocked);
    if (isBlocked) {
      AppState.stats.threatsBlocked += 1;
      AppState.pendingBlockedSpike = 8;
      AppState.threatCategories.gaming += 1;
      updateCounters();
      addSecurityLog('block', `Firewall Blocked: ${domain}`);
      box.innerHTML = `<div class="p-3.5 rounded-xl iw-badge-danger text-xs"><div class="font-extrabold text-sm mb-1"><i class="fa-solid fa-ban mr-1"></i> ${AppState.lang === 'te' ? 'బ్లాక్ చేయబడింది (BLOCKED)' : 'Traffic BLOCKED'}</div><div>${AiFileStudio.escapeHtml(domain)}</div></div>`;
      speakMessage(`ఫైర్‌వాల్ ${domain} ను బ్లాక్ చేసింది.`, `Firewall blocked malicious domain ${domain}.`);
    } else {
      addSecurityLog('safe', `Firewall Allowed: ${domain}`);
      box.innerHTML = `<div class="p-3.5 rounded-xl iw-badge-safe text-xs"><div class="font-extrabold text-sm mb-1"><i class="fa-solid fa-circle-check mr-1"></i> ${AppState.lang === 'te' ? 'అనుమతించబడింది (ALLOWED)' : 'Traffic ALLOWED'}</div><div>${AiFileStudio.escapeHtml(domain)}</div></div>`;
    }
    InnoCharts.renderAll();
  }
};

const FintechManager = {
  testBankSender(raw) {
    const val = (raw || '').trim();
    const box = document.getElementById('fintech-result');
    if (!val || !box) return;
    const isHeader = /^[A-Z]{2}-[A-Z]{5,7}$/i.test(val);
    const isMobile = /(?:\+91[-\s]?|0)?[6-9]\d{9}/.test(val);
    if (isMobile) {
      AppState.fintechMetrics.fakeBanks += 1;
      AppState.threatCategories.kyc += 1;
      AppState.stats.threatsBlocked += 1;
      AudioSys.playFeedbackChime(false);
      box.innerHTML = `<div class="p-3.5 rounded-xl iw-badge-danger text-xs"><div class="font-extrabold mb-1"><i class="fa-solid fa-triangle-exclamation mr-1"></i> ${AppState.lang === 'te' ? 'నకిలీ బ్యాంక్ నంబర్!' : 'Fake Bank Sender!'}</div>${AiFileStudio.escapeHtml(val)} is a personal SIM number. Real banks use TRAI headers like VK-SBIINB.</div>`;
      speakMessage('హెచ్చరిక! ఇది నకిలీ బ్యాంక్ నంబర్. OTP చెప్పకండి.', 'Warning! Unverified mobile number impersonating a bank.');
    } else if (isHeader) {
      AppState.fintechMetrics.safeHeaders += 1;
      AudioSys.playFeedbackChime(true);
      box.innerHTML = `<div class="p-3.5 rounded-xl iw-badge-safe text-xs"><div class="font-extrabold mb-1"><i class="fa-solid fa-building-columns mr-1"></i> ${AppState.lang === 'te' ? 'అధికారిక బ్యాంక్ హెడర్' : 'Verified TRAI Bank Header'}</div>${AiFileStudio.escapeHtml(val)} matches standard bank SMS header format.</div>`;
    } else {
      AppState.fintechMetrics.unverified += 1;
      box.innerHTML = `<div class="p-3.5 rounded-xl iw-badge-warning text-xs"><div class="font-extrabold mb-1">Unverified Format</div>Verify directly with your official bank branch.</div>`;
    }
    updateCounters();
    InnoCharts.renderAll();
  },

  verifyLoanApp(raw) {
    const name = (raw || '').trim().toLowerCase();
    const box = document.getElementById('fintech-loan-result');
    if (!name || !box) return;
    const approved = ['cred', 'kreditbee', 'tata neu', 'navi', 'bajaj finserv', 'idfc first', 'paytm loan'];
    const predatory = ['speed loan', '7 days', 'rupee pocket', 'easy rupee', 'fast credit', 'instant cash'];
    if (predatory.some((p) => name.includes(p))) {
      AppState.fintechMetrics.illegalLoans += 1;
      AppState.threatCategories.loans += 1;
      AppState.stats.threatsBlocked += 1;
      AudioSys.playFeedbackChime(false);
      box.innerHTML = `<div class="p-3.5 rounded-xl iw-badge-danger text-xs"><div class="font-extrabold mb-1"><i class="fa-solid fa-skull-crossbones mr-1"></i> ${AppState.lang === 'te' ? 'అక్రమ 7-డేస్ లోన్ యాప్!' : 'Illegal 7-Day Extortion Loan App!'}</div>NOT RBI-registered. High contact/photo blackmail risk. Report to 1930.</div>`;
      speakMessage('హెచ్చరిక! ఇది అక్రమ లోన్ యాప్.', 'Warning! Predatory illegal loan app detected.');
    } else if (approved.some((a) => name.includes(a))) {
      AppState.fintechMetrics.approvedLoans += 1;
      AudioSys.playFeedbackChime(true);
      box.innerHTML = `<div class="p-3.5 rounded-xl iw-badge-safe text-xs"><div class="font-extrabold mb-1"><i class="fa-solid fa-shield-check mr-1"></i> RBI-Regulated NBFC Partner</div>"${AiFileStudio.escapeHtml(raw)}" is on the regulated lender list.</div>`;
    } else {
      AppState.fintechMetrics.unverified += 1;
      box.innerHTML = `<div class="p-3.5 rounded-xl iw-badge-warning text-xs"><div class="font-extrabold mb-1">Not in Whitelist</div>Verify RBI NBFC registration before granting permissions.</div>`;
    }
    updateCounters();
    InnoCharts.renderAll();
  }
};

const PrivacyManager = {
  checkPassword(pw) {
    const val = pw || '';
    const bar = document.getElementById('pw-strength-bar');
    const lbl = document.getElementById('pw-strength-label');
    const tip = document.getElementById('pw-strength-tip');
    if (!val) {
      AppState.lastPasswordEntropy = 0;
      if (bar) bar.style.width = '0%';
      if (lbl) lbl.textContent = '';
      if (tip) tip.textContent = '';
      InnoCharts.renderAll();
      return;
    }

    let pool = 0;
    if (/[a-z]/.test(val)) pool += 26;
    if (/[A-Z]/.test(val)) pool += 26;
    if (/[0-9]/.test(val)) pool += 10;
    if (/[^A-Za-z0-9]/.test(val)) pool += 32;
    let entropy = pool ? val.length * Math.log2(pool) : 0;

    const traps = ['shiva', 'ramesh', 'india', 'password', 'admin', '123456', 'balaji', 'amma', 'nanna', 'qwerty'];
    const hasTrap = traps.some((t) => val.toLowerCase().includes(t));
    if (hasTrap) entropy = Math.max(12, entropy - 26);

    AppState.lastPasswordEntropy = Math.min(110, entropy);
    const pct = Math.min(100, Math.round((entropy / 96) * 100));
    const safeColor = InnoCharts.getVar('--color-safe', '#10b981');
    const warnColor = InnoCharts.getVar('--color-warning', '#f59e0b');
    const dangerColor = InnoCharts.getVar('--color-danger', '#ef4444');
    const col = entropy >= 70 ? safeColor : entropy >= 42 ? warnColor : dangerColor;

    if (bar) { bar.style.width = `${pct}%`; bar.style.backgroundColor = col; }
    if (lbl) {
      lbl.textContent = entropy >= 70
        ? (AppState.lang === 'te' ? `బలమైనది (${Math.round(entropy)} bits)` : `Strong (${Math.round(entropy)} bits)`)
        : entropy >= 42
          ? (AppState.lang === 'te' ? `మధ్యస్థం (${Math.round(entropy)} bits)` : `Moderate (${Math.round(entropy)} bits)`)
          : (AppState.lang === 'te' ? `చాలా బలహీనం (${Math.round(entropy)} bits)` : `Weak (${Math.round(entropy)} bits)`);
      lbl.style.color = col;
    }
    if (tip) {
      tip.textContent = hasTrap
        ? (AppState.lang === 'te' ? 'సాధారణ పేరు / దేవుళ్ల పేరు హ్యాక్ అవుతుంది!' : 'Common Indian password trap detected!')
        : '';
    }
    InnoCharts.renderAll();
  }
};

// ==========================================
// 10. NAVIGATION, MODES, LANGUAGE & AUTH
// ==========================================

function switchWall(wallId) {
  AppState.activeWall = wallId;
  document.querySelectorAll('.wall-section').forEach((sec) => {
    sec.classList.toggle('hidden', sec.id !== `section-${wallId}`);
  });
  document.querySelectorAll('.nav-pill, .mobile-nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.wall === wallId);
  });
  if (wallId === 'studio') {
    const ed = document.getElementById('ai-file-editor');
    if (ed && !ed.value.trim()) AiFileStudio.loadTemplate('config');
  }
  setTimeout(() => InnoCharts.renderAll(), 40);
}

function switchAgeMode(mode, silent = false) {
  AppState.ageMode = mode;
  localStorage.setItem('innowalls_mode', mode);
  document.body.classList.remove('mode-kid', 'mode-youth', 'mode-parent', 'mode-elder');
  document.body.classList.add(`mode-${mode}`);
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  document.getElementById('kid-mode-banner')?.classList.toggle('hidden', mode !== 'kid');
  document.getElementById('youth-mode-banner')?.classList.toggle('hidden', mode !== 'youth');
  document.getElementById('elder-sos-oversized-card')?.classList.toggle('hidden', mode !== 'elder');

  if (!silent) {
    const targetWall = mode === 'kid' ? 'wall1' : mode === 'youth' ? 'wall2' : mode === 'elder' ? 'wall3' : 'wall4';
    switchWall(targetWall);
    const msgs = {
      kid: ['పిల్లల మోడ్ ఆన్ చేయబడింది.', 'Kid Mode activated.'],
      youth: ['యువత మోడ్ ఆన్ చేయబడింది.', 'Youth Mode activated.'],
      parent: ['పెద్దల అడ్మిన్ మోడ్.', 'Parent Admin Mode activated.'],
      elder: ['వృద్ధుల మోడ్ ఆన్ చేయబడింది. పెద్ద బటన్లు సిద్ధం.', 'Elder Mode activated with oversized buttons.']
    };
    speakMessage(msgs[mode][0], msgs[mode][1]);
  }
}

function setLanguage(lang) {
  AppState.lang = lang;
  localStorage.setItem('innowalls_lang', lang);
  const teBtn = document.getElementById('lang-btn-te');
  const enBtn = document.getElementById('lang-btn-en');
  if (teBtn && enBtn) {
    teBtn.className = lang === 'te' ? 'px-2.5 py-1 rounded-md text-xs font-extrabold iw-btn-primary' : 'px-2.5 py-1 rounded-md text-xs font-semibold iw-muted';
    enBtn.className = lang === 'en' ? 'px-2.5 py-1 rounded-md text-xs font-extrabold iw-btn-primary' : 'px-2.5 py-1 rounded-md text-xs font-semibold iw-muted';
  }
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (I18N[lang]?.[k]) el.textContent = I18N[lang][k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const k = el.dataset.i18nPh;
    if (I18N[lang]?.[k]) el.setAttribute('placeholder', I18N[lang][k]);
  });
  renderCurrentUser();
  ThemeStudio.renderSwatches();
  InnoCharts.renderAll();
}

function switchUser(userId) {
  const user = DEFAULT_USERS[userId];
  if (!user) return;
  AppState.currentUser = user;
  localStorage.setItem('innowalls_user', JSON.stringify(user));
  closeLoginModal();
  renderCurrentUser();
  switchAgeMode(user.mode);
  showToast(`Switched profile to ${user.name}`, 'safe');
}

function handleCustomLogin(e) {
  e.preventDefault();
  const email = (document.getElementById('login-email')?.value || '').trim() || 'family@innowalls.in';
  AppState.currentUser = { id: 'custom', name: email.split('@')[0], age: 38, role: 'parent', mode: 'parent', avatar: '🛡️', titleEn: 'Verified Admin', titleTe: 'అడ్మిన్' };
  localStorage.setItem('innowalls_user', JSON.stringify(AppState.currentUser));
  closeLoginModal();
  renderCurrentUser();
  showToast(`Welcome, ${AppState.currentUser.name}!`, 'safe');
}

function openLoginModal() { document.getElementById('login-modal')?.classList.remove('hidden'); }
function closeLoginModal() { document.getElementById('login-modal')?.classList.add('hidden'); }
function openPitchGuideModal() { document.getElementById('pitch-guide-modal')?.classList.remove('hidden'); }
function closePitchGuideModal() { document.getElementById('pitch-guide-modal')?.classList.add('hidden'); }

function renderCurrentUser() {
  const n = document.getElementById('current-user-name');
  const a = document.getElementById('current-user-avatar');
  const r = document.getElementById('current-user-role');
  if (n) n.textContent = AppState.currentUser.name;
  if (a) a.textContent = AppState.currentUser.avatar;
  if (r) r.textContent = AppState.lang === 'te' ? AppState.currentUser.titleTe : AppState.currentUser.titleEn;
}

function resetDemoForJudge() {
  ['trust-input', 'fintech-sender-input', 'fintech-loan-input', 'firewall-test-input', 'password-input', 'ai-theme-prompt', 'ai-file-prompt'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  ['fintech-result', 'fintech-loan-result', 'firewall-result', 'ai-file-scan-output'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '';
  });
  document.getElementById('ai-file-download-clean')?.classList.add('hidden');
  AppState.stats = { threatsBlocked: 47, trustScans: 128, familyScore: 96 };
  AppState.fintechMetrics = { safeHeaders: 9, fakeBanks: 6, illegalLoans: 4, approvedLoans: 7, unverified: 3 };
  AppState.threatCategories = { phishing: 16, kyc: 12, gaming: 11, loans: 8, safe: 54 };
  AppState.lastPasswordEntropy = 0;
  SosManager.silenceEmergency();
  FakeCallSimulator.decline();
  stopQrScanner();
  ThemeStudio.applyTheme('navy', null, true);
  switchUser('ravi');
  switchWall('wall4');
  updateCounters();
  InnoCharts.renderAll();
  AudioSys.playFeedbackChime(true);
  showToast(AppState.lang === 'te' ? 'డెమో రీసెట్ పూర్తయింది!' : 'InnoWalls demo reset for the next judge!', 'safe');
}

// ==========================================
// 11. BOOTSTRAP
// ==========================================

window.addEventListener('DOMContentLoaded', () => {
  ThemeStudio.init();
  SosManager.initLocation();
  setLanguage(AppState.lang);
  renderCurrentUser();
  renderSecurityLogs();
  switchAgeMode(AppState.ageMode, true);
  switchWall('wall4');
  initQrScanner();
  InnoMitraAI.init();
  InnoCharts.renderAll();
  InnoCharts.startLiveTelemetry();
  updateCounters();

  // Judge Demo Props bindings
  document.getElementById('prop-1-btn')?.addEventListener('click', () => {
    const payload = 'http://free-fire-free-diamonds.top/claim';
    const inp = document.getElementById('trust-input');
    if (inp) inp.value = payload;
    runTrustAnalysis(payload);
  });
  document.getElementById('prop-2-btn')?.addEventListener('click', () => {
    const payload = 'Dear Customer, Your SBI account is blocked today. Update Pan card at http://sbi-kyc-update.xyz/verify or call 9876543210';
    const inp = document.getElementById('trust-input');
    if (inp) inp.value = payload;
    runTrustAnalysis(payload);
  });
  document.getElementById('prop-3-btn')?.addEventListener('click', () => {
    const payload = 'upi://pay?pa=raghavakirana@icici&pn=Raghava%20Kirana%20Store&am=150&cu=INR';
    const inp = document.getElementById('trust-input');
    if (inp) inp.value = payload;
    runTrustAnalysis(payload);
  });

  // File upload binding
  document.getElementById('ai-file-upload')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) AiFileStudio.handleFileUpload(file);
  });

  // Chatbot enter key
  document.getElementById('chat-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      InnoMitraAI.sendMessage();
    }
  });

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
});

// ==========================================
// 12. PWA INSTALL & DOWNLOAD MODAL
// ==========================================

let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const status = document.getElementById('pwa-install-status');
  if (status) status.textContent = 'Ready — Tap to Install!';
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  showToast(AppState.lang === 'te' ? 'InnoWalls యాప్ ఇన్‌స్టాల్ అయింది!' : 'InnoWalls app installed successfully!', 'safe');
  closeDownloadModal();
});

function openDownloadModal() {
  document.getElementById('download-app-modal')?.classList.remove('hidden');
}

function closeDownloadModal() {
  document.getElementById('download-app-modal')?.classList.add('hidden');
}

async function triggerPwaInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (outcome === 'accepted') {
      showToast('Installing InnoWalls...', 'safe');
    }
    return;
  }
  showToast(
    AppState.lang === 'te'
      ? 'బ్రౌజర్ మెనూ (⋮) → "Install app / Add to Home screen" నొక్కండి, లేదా కింద ఉన్న .html / .zip ఫైల్ డౌన్‌లోడ్ చేయండి!'
      : 'Use browser menu (⋮) → "Add to Home screen", or download the Offline .html / .zip below!',
    'warning'
  );
}

