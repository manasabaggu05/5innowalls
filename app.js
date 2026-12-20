/**
 * InnoWalls 3.0 - Core Engine (100% Offline-First + Live API + Face & Hand Touchless)
 */

const DEFAULT_USERS = {
  arjun: { id: 'arjun', name: 'Arjun (అర్జున్)', age: 11, role: 'kid', mode: 'kid', avatar: '👦', titleEn: 'School Student', titleTe: 'విద్యార్థి' },
  sneha: { id: 'sneha', name: 'Sneha (స్నేహ)', age: 19, role: 'youth', mode: 'youth', avatar: '👩', titleEn: 'College Student', titleTe: 'కాలేజీ విద్యార్థి' },
  ravi: { id: 'ravi', name: 'Ravi (రవి)', age: 42, role: 'parent', mode: 'parent', avatar: '👨', titleEn: 'Family Admin', titleTe: 'కుటుంబ పెద్ద' },
  venkat: { id: 'venkat', name: 'Venkat Rao (వెంకట్రావు)', age: 68, role: 'elder', mode: 'elder', avatar: '👴', titleEn: 'Grandparent', titleTe: 'తాతగారు' }
};

function safeJson(str, fb) { try { return str ? JSON.parse(str) : fb; } catch (e) { return fb; } }

const AppState = {
  lang: localStorage.getItem('innowalls_lang') || 'te',
  theme: localStorage.getItem('innowalls_theme') || 'aurora',
  currentUser: safeJson(localStorage.getItem('innowalls_user'), DEFAULT_USERS.ravi),
  ageMode: localStorage.getItem('innowalls_mode') || 'parent',
  activeWall: 'wall4',
  isSosActive: false,
  isNoSignal: false,
  customBlockedDomains: safeJson(localStorage.getItem('innowalls_blocked_domains'), []),
  stats: { threatsBlocked: 47, trustScans: 128, familyScore: 96, touchlessActions: 14 },
  fintechMetrics: { safeHeaders: 9, fakeBanks: 6, illegalLoans: 4, approvedLoans: 7, unverified: 3 },
  threatCategories: { phishing: 16, kyc: 12, gaming: 11, loans: 8, safe: 54 },
  weekly: { safe: [14, 18, 16, 22, 25, 29, 24], blocked: [5, 7, 4, 9, 8, 11, 6] },
  telemetry: { labels: ['10s', '20s', '30s', '40s', '50s', '60s', '70s', '80s'], allowed: [22, 26, 19, 24, 28, 25, 21, 27], blocked: [1, 2, 0, 3, 1, 2, 1, 1] },
  pendingBlockedSpike: 0,
  lastTrustFactors: [
    { labelEn: 'Verified UPI VPA', labelTe: 'ధృవీకరించిన UPI', points: 48, kind: 'safe', noteEn: 'Merchant pattern OK', noteTe: 'వ్యాపారి ధృవీకరణ' },
    { labelEn: 'Clean Protocol', labelTe: 'సురక్షిత ప్రోటోకాల్', points: 30, kind: 'safe', noteEn: 'No HTTP downgrade', noteTe: 'HTTP లేదు' },
    { labelEn: 'No Urgency Traps', labelTe: 'భయపెట్టే పదాలు లేవు', points: 20, kind: 'safe', noteEn: 'Clean text', noteTe: 'సురక్షితం' }
  ],
  lastPasswordEntropy: 0,
  lastFileReport: { name: 'sample-sms-log.txt', metrics: { clean: 18, links: 3, phones: 2, secrets: 1, metadata: 4 } },
  familyMembers: [
    { id: 'arjun', name: 'Arjun', age: 11, score: 92, avatar: '👦', threatEn: '1 gaming scam blocked', threatTe: '1 గేమింగ్ స్కామ్ బ్లాక్' },
    { id: 'sneha', name: 'Sneha', age: 19, score: 98, avatar: '👩', threatEn: 'Photo privacy active', threatTe: 'ఫోటో ప్రైవసీ ఆన్' },
    { id: 'ravi', name: 'Ravi', age: 42, score: 99, avatar: '👨', threatEn: 'Firewall 100% active', threatTe: 'ఫైర్‌వాల్ యాక్టివ్' },
    { id: 'venkat', name: 'Venkat Rao', age: 68, score: 94, avatar: '👴', threatEn: 'Fake SBI call blocked', threatTe: 'నకిలీ SBI కాల్ బ్లాక్' }
  ],
  securityLogs: [
    { time: '14:32', type: 'block', text: 'Blocked malicious APK: free-fire-unlimited-diamonds.apk' },
    { time: '13:10', type: 'warn', text: 'Flagged SMS from +91 9482012345 (Fake Electricity Bill)' },
    { time: '10:05', type: 'safe', text: 'Verified UPI Merchant: Raghava Kirana Store (Trust: 98/100)' }
  ],
  offlineQueue: safeJson(localStorage.getItem('innowalls_offline_queue'), [])
};

const I18N = {
  te: {
    app_title: 'ఇన్నో వాల్స్',
    app_subtitle: '100% ఆఫ్‌లైన్ + లైవ్ API + ఫేస్ & హ్యాండ్ టచ్‌లెస్ రక్షణ',
    wall_trust: 'ట్రస్ట్ & QR',
    wall_firewall: 'ఫైర్‌వాల్',
    wall_safety: 'SOS భద్రత',
    wall_fintech: 'బ్యాంక్ & UPI',
    wall_privacy: 'గోప్యత',
    nav_family: 'ప్లాట్స్ & టెస్ట్',
    nav_studio: 'AI థీమ్/ఫైల్',
    nav_handsfree: 'ఫేస్/హ్యాండ్',
    mode_kid: 'పిల్లలు',
    mode_youth: 'యువత',
    mode_parent: 'పెద్దలు',
    mode_elder: 'వృద్ధులు',
    btn_analyze: 'వెరిఫై చేయండి',
    btn_scan_qr: 'QR కెమెరా',
    btn_stop_scan: 'కెమెరా ఆపు',
    input_trust_placeholder: 'ఏదైనా లింక్, SMS, UPI లేదా ఫోన్ నంబర్ పేస్ట్ చేయండి...'
  },
  en: {
    app_title: 'InnoWalls',
    app_subtitle: '100% Offline + Live API + Face & Hand Touchless Digital Trust',
    wall_trust: 'Trust & QR',
    wall_firewall: 'Firewall',
    wall_safety: 'SOS Safety',
    wall_fintech: 'Bank & UPI',
    wall_privacy: 'Privacy',
    nav_family: 'Plots & Test',
    nav_studio: 'AI Theme/File',
    nav_handsfree: 'Face & Hand',
    mode_kid: 'Kid Mode',
    mode_youth: 'Youth',
    mode_parent: 'Parent',
    mode_elder: 'Elder',
    btn_analyze: 'Verify Link / SMS',
    btn_scan_qr: 'QR Camera',
    btn_stop_scan: 'Stop Camera',
    input_trust_placeholder: 'Paste any URL, phone number, UPI ID, or SMS text...'
  }
};

let toastTimer = null;
function showToast(msg, kind = 'safe') {
  const el = document.getElementById('iw-toast');
  if (!el) return;
  el.textContent = msg;
  el.className = `iw-toast badge ${kind === 'danger' ? 'badge-danger' : kind === 'warning' ? 'badge-warn' : 'badge-safe'}`;
  el.style.background = 'var(--bg-surface)';
  el.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

class AudioSynthesizer {
  constructor() { this.ctx = null; this.sirenOsc = null; this.sirenMod = null; this.sirenGain = null; this.ringTimer = null; }
  init() {
    if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  startEmergencySiren() {
    this.init(); if (!this.ctx) return; this.stopEmergencySiren();
    const t = this.ctx.currentTime;
    this.sirenOsc = this.ctx.createOscillator(); this.sirenOsc.type = 'sawtooth'; this.sirenOsc.frequency.setValueAtTime(700, t);
    this.sirenMod = this.ctx.createOscillator(); this.sirenMod.type = 'sine'; this.sirenMod.frequency.setValueAtTime(2.5, t);
    const mg = this.ctx.createGain(); mg.gain.setValueAtTime(260, t);
    this.sirenMod.connect(mg); mg.connect(this.sirenOsc.frequency);
    this.sirenGain = this.ctx.createGain(); this.sirenGain.gain.setValueAtTime(0.32, t);
    this.sirenOsc.connect(this.sirenGain); this.sirenGain.connect(this.ctx.destination);
    this.sirenMod.start(); this.sirenOsc.start();
  }
  stopEmergencySiren() {
    ['sirenOsc', 'sirenMod', 'sirenGain'].forEach((k) => { if (this[k]) { try { if (this[k].stop) this[k].stop(); this[k].disconnect(); } catch (e) {} this[k] = null; } });
  }
  startPhoneRingtone() {
    this.init(); if (!this.ctx) return; this.stopPhoneRingtone();
    const burst = () => {
      if (!this.ctx) return; const t = this.ctx.currentTime;
      const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator(), g = this.ctx.createGain();
      o1.frequency.setValueAtTime(400, t); o2.frequency.setValueAtTime(450, t);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.18, t + 0.08); g.gain.setValueAtTime(0.18, t + 1.7); g.gain.linearRampToValueAtTime(0, t + 1.9);
      o1.connect(g); o2.connect(g); g.connect(this.ctx.destination);
      o1.start(t); o2.start(t); o1.stop(t + 1.95); o2.stop(t + 1.95);
    };
    burst(); this.ringTimer = setInterval(burst, 3800);
  }
  stopPhoneRingtone() { if (this.ringTimer) { clearInterval(this.ringTimer); this.ringTimer = null; } }
  playFeedbackChime(isSafe) {
    this.init(); if (!this.ctx) return; const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    if (isSafe) {
      o.type = 'triangle'; o.frequency.setValueAtTime(523.25, t); o.frequency.setValueAtTime(659.25, t + 0.11); o.frequency.setValueAtTime(783.99, t + 0.22);
      g.gain.setValueAtTime(0.22, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + 0.65);
    } else {
      o.type = 'sawtooth'; o.frequency.setValueAtTime(220, t); o.frequency.linearRampToValueAtTime(140, t + 0.3);
      g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + 0.48);
    }
  }
}
const AudioSys = new AudioSynthesizer();

function speakMessage(teText, enText) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const isTe = AppState.lang === 'te';
  const u = new SpeechSynthesisUtterance(isTe ? teText : enText);
  u.rate = 0.96;
  const vs = window.speechSynthesis.getVoices();
  if (isTe) {
    const v = vs.find((x) => x.lang.startsWith('te') || x.name.toLowerCase().includes('telugu'));
    u.voice = v || vs.find((x) => x.lang.includes('IN')) || null;
    u.lang = v ? 'te-IN' : 'en-IN';
  } else {
    const v = vs.find((x) => x.lang.startsWith('en-IN') || x.lang.startsWith('en'));
    if (v) u.voice = v; u.lang = 'en-IN';
  }
  window.speechSynthesis.speak(u);
}

const PhishingEngine = {
  brandSpoofs: [
    { brand: 'SBI / YONO', regex: /(sbi|yono|statebank)[\w.-]*(kyc|verify|update|login|pan|reward)/i },
    { brand: 'HDFC Bank', regex: /(hdfc|hdfcbk)[\w.-]*(login|netbanking|kyc|card|points)/i },
    { brand: 'Electricity (APEPDCL)', regex: /(apepdcl|apcpdcl|tgspdcl|bijli|electricity)[\w.-]*(bill|cut|disconnect|tonight)/i },
    { brand: 'Free Fire / BGMI', regex: /(freefire|free-fire|bgmi|pubg)[\w.-]*(diamond|unlimited|uc|hack|reward|claim)/i },
    { brand: 'UPI / Payment', regex: /(phonepe|paytm|gpay|googlepay)[\w.-]*(reward|cashback|lottery|claim|win)/i }
  ],
  tlds: ['.xyz', '.top', '.click', '.tk', '.site', '.work', '.cf', '.gq', '.ml', '.buzz', '.live', '.link'],
  urgency: ['kyc', 'pan card', 'account blocked', 'electricity bill', 'power cut', 'disconnect', 'free diamonds', 'lottery', 'winner', 'urgent', 'within 24 hours', 'part time job', 'telegram task', 'mod apk', 'free-uc'],

  analyze(input) {
    const text = (input || '').trim();
    if (!text) return { score: 100, status: 'safe', verdictEn: 'Awaiting Input', verdictTe: 'పరిశీలనకు సిద్ధం', reasonsEn: ['Paste any link, phone, UPI ID, or SMS.'], reasonsTe: ['ఏదైనా లింక్, ఫోన్ నంబర్ లేదా SMS పేస్ట్ చేయండి.'], factors: [{ labelEn: 'Ready', labelTe: 'సిద్ధం', points: 50, kind: 'safe', noteEn: 'Offline ready', noteTe: 'సిద్ధం' }], voiceEn: 'Please enter a link.', voiceTe: 'లింక్ ఇవ్వండి.' };
    let score = 100; const rEn = [], rTe = [], factors = [];
    if (text.toLowerCase().startsWith('upi://')) {
      const pa = decodeURIComponent((text.match(/pa=([^&]+)/i) || ['', ''])[1]);
      const pn = decodeURIComponent((text.match(/pn=([^&]+)/i) || ['', 'Merchant'])[1]);
      if (/refund|support|lottery|kyc|claim|reward/i.test(pa)) {
        score = 22; rEn.push(`Suspicious UPI handle (${pa}).`); rTe.push(`అనుమానాస్పద UPI (${pa}).`);
        factors.push({ labelEn: 'Risky UPI', labelTe: 'ప్రమాద UPI', points: -55, kind: 'danger', noteEn: pa, noteTe: pa });
      } else {
        score = 98; rEn.push(`Verified merchant UPI: "${pn}" (${pa}).`); rTe.push(`ధృవీకరించిన వ్యాపారి UPI: "${pn}" (${pa}).`);
        factors.push({ labelEn: 'Verified VPA', labelTe: 'ధృవీకరించిన UPI', points: 50, kind: 'safe', noteEn: pn, noteTe: pn });
        factors.push({ labelEn: 'Clean Format', labelTe: 'సురక్షిత ఫార్మాట్', points: 30, kind: 'safe', noteEn: 'Valid intent', noteTe: 'సరైన కోడ్' });
      }
      return this.finalize(score, rEn, rTe, factors);
    }
    const cust = (AppState.customBlockedDomains || []).find((d) => text.toLowerCase().includes(d.toLowerCase()));
    if (cust) { score -= 55; rEn.push(`Custom blocklist match: ${cust}`); rTe.push(`బ్లాక్‌లిస్ట్ మ్యాచ్: ${cust}`); factors.push({ labelEn: 'Blocklist', labelTe: 'బ్లాక్‌లిస్ట్', points: -55, kind: 'danger', noteEn: cust, noteTe: cust }); }
    if (/(^|\s)http:\/\//i.test(text) && !/^https:\/\//i.test(text)) { score -= 28; rEn.push('Unencrypted HTTP link.'); rTe.push('సురక్షితం కాని HTTP లింక్.'); factors.push({ labelEn: 'HTTP Risk', labelTe: 'HTTP ప్రమాదం', points: -28, kind: 'warning', noteEn: 'No SSL', noteTe: 'SSL లేదు' }); }
    const tld = this.tlds.find((t) => text.toLowerCase().includes(t));
    if (tld) { score -= 36; rEn.push(`Risky domain ending (${tld}).`); rTe.push(`అనుమానాస్పద డొమైన్ (${tld}).`); factors.push({ labelEn: `TLD ${tld}`, labelTe: `డొమైన్ ${tld}`, points: -36, kind: 'danger', noteEn: 'Phishing TLD', noteTe: 'ఫిషింగ్' }); }
    if (/\.apk($|\?|\s)/i.test(text)) { score -= 48; rEn.push('Sideload APK malware risk.'); rTe.push('హానికర APK డౌన్‌లోడ్ లింక్.'); factors.push({ labelEn: 'Unsafe APK', labelTe: 'హానికర APK', points: -48, kind: 'danger', noteEn: 'OTP risk', noteTe: 'OTP ప్రమాదం' }); }
    for (const b of this.brandSpoofs) {
      if (b.regex.test(text)) { score -= 42; rEn.push(`Brand spoof targeting ${b.brand}.`); rTe.push(`${b.brand} నకిలీ మెసేజ్.`); factors.push({ labelEn: 'Brand Spoof', labelTe: 'నకిలీ బ్రాండ్', points: -42, kind: 'danger', noteEn: b.brand, noteTe: b.brand }); break; }
    }
    const urg = this.urgency.filter((w) => text.toLowerCase().includes(w));
    if (urg.length) { const p = Math.min(35, urg.length * 14); score -= p; rEn.push(`Urgency traps: ${urg.slice(0, 3).join(', ')}`); rTe.push(`భయపెట్టే పదాలు: ${urg.slice(0, 3).join(', ')}`); factors.push({ labelEn: 'Urgency', labelTe: 'భయపెట్టే పదాలు', points: -p, kind: 'warning', noteEn: urg[0], noteTe: urg[0] }); }
    if (/\b(?:\+91[-\s]?)?[6-9]\d{9}\b/.test(text) && /sbi|bank|kyc|pan|bill|electricity/i.test(text)) { score -= 35; rEn.push('Personal 10-digit SIM posing as bank.'); rTe.push('నకిలీ బ్యాంక్ మొబైల్ నంబర్.'); factors.push({ labelEn: 'Fake SIM', labelTe: 'నకిలీ SIM', points: -35, kind: 'danger', noteEn: 'Mobile number', noteTe: 'వ్యక్తిగత నంబర్' }); }
    if (!factors.length) { rEn.push('No scam patterns found.'); rTe.push('ఎటువంటి మోసం గుర్తులు లేవు.'); factors.push({ labelEn: 'Clean Data', labelTe: 'సురక్షితం', points: 48, kind: 'safe', noteEn: 'Zero traps', noteTe: 'మోసం లేదు' }); }
    return this.finalize(Math.max(8, Math.min(100, score)), rEn, rTe, factors);
  },

  finalize(score, rEn, rTe, factors) {
    if (score < 40) return { score, status: 'danger', verdictEn: 'Danger! Cyber Scam Detected', verdictTe: 'ప్రమాదం! సైబర్ మోసం', reasonsEn: rEn, reasonsTe: rTe, factors, voiceEn: 'Warning! Cyber scam detected.', voiceTe: 'హెచ్చరిక! ఇది సైబర్ మోసం.' };
    if (score < 80) return { score, status: 'warning', verdictEn: 'Caution! Unverified Request', verdictTe: 'హెచ్చరిక! జాగ్రత్త', reasonsEn: rEn, reasonsTe: rTe, factors, voiceEn: 'Caution. Unverified request.', voiceTe: 'హెచ్చరిక. జాగ్రత్తగా ఉండండి.' };
    return { score, status: 'safe', verdictEn: 'Safe & Verified', verdictTe: 'సురక్షితం (SAFE)', reasonsEn: rEn, reasonsTe: rTe, factors, voiceEn: 'Verified as safe.', voiceTe: 'ఇది సురక్షితమైనది.' };
  }
};

function addSecurityLog(type, text) {
  const d = new Date();
  const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  AppState.securityLogs.unshift({ time, type, text });
  if (AppState.securityLogs.length > 20) AppState.securityLogs.pop();
  renderSecurityLogs();
}

function renderSecurityLogs() {
  const box = document.getElementById('firewall-log-list');
  if (!box) return;
  box.innerHTML = AppState.securityLogs.slice(0, 6).map((l) => `
    <div class="log-row ${l.type === 'block' ? 'badge-danger' : l.type === 'warn' ? 'badge-warn' : 'badge-safe'}">
      <span style="opacity:.75">${l.time}</span>
      <span class="truncate">${AiFileStudio.escapeHtml(l.text)}</span>
    </div>`).join('');
}

function updateCounters() {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
  set('threats-blocked-counter', AppState.stats.threatsBlocked);
  set('family-threats-counter', AppState.stats.threatsBlocked);
  set('family-scans-counter', AppState.stats.trustScans);
  set('hf-actions-counter', AppState.stats.touchlessActions || 0);
}

async function runTrustAnalysis(inputOverride) {
  const text = inputOverride !== undefined ? inputOverride : (document.getElementById('trust-input')?.value || '');
  let report = await InnoAPI.post('/api/wall4/trust', { text });
  if (report && report.stats) {
    AppState.stats = { ...AppState.stats, ...report.stats };
    if (report.threatCategories) AppState.threatCategories = report.threatCategories;
    if (report.weekly) AppState.weekly = report.weekly;
    addSecurityLog(report.score < 40 ? 'block' : report.score < 80 ? 'warn' : 'safe', `API Trust (${report.score}/100): ${text.slice(0, 42)}`);
  } else {
    report = PhishingEngine.analyze(text);
    report.source = 'OFFLINE';
    AppState.stats.trustScans += 1;
    const di = (new Date().getDay() + 6) % 7;
    if (report.score < 40) { AppState.stats.threatsBlocked += 1; AppState.weekly.blocked[di] += 1; AppState.threatCategories.phishing += 1; addSecurityLog('block', `Offline Blocked (${report.score}/100): ${text.slice(0, 42)}`); }
    else { AppState.weekly.safe[di] += 1; AppState.threatCategories.safe += 1; addSecurityLog('safe', `Offline Safe (${report.score}/100): ${text.slice(0, 42)}`); }
  }
  AppState.lastTrustFactors = report.factors;
  if (report.score < 40) AppState.pendingBlockedSpike = 7;
  updateCounters();
  renderTrustReport(report);
  InnoCharts.renderAll();
  return report;
}

function renderTrustReport(rep) {
  const safe = InnoCharts.getVar('--color-safe', '#10b981');
  const warn = InnoCharts.getVar('--color-warning', '#f59e0b');
  const danger = InnoCharts.getVar('--color-danger', '#ef4444');
  const col = rep.score >= 80 ? safe : rep.score >= 40 ? warn : danger;
  const circ = 2 * Math.PI * 56;
  const c = document.getElementById('trust-gauge-circle');
  if (c) { c.style.strokeDasharray = `${circ}`; c.style.strokeDashoffset = `${circ - (rep.score / 100) * circ}`; c.style.stroke = col; }
  const s = document.getElementById('trust-gauge-score');
  if (s) { s.textContent = rep.score; s.style.color = col; }
  const v = document.getElementById('trust-verdict-title');
  if (v) { v.textContent = `${AppState.lang === 'te' ? rep.verdictTe : rep.verdictEn}`; v.style.color = col; }
  const src = document.getElementById('trust-source-badge');
  if (src) src.textContent = rep.source === 'LIVE_API' ? 'LIVE API ✓' : 'OFFLINE ✓';
  const list = document.getElementById('trust-reasons-list');
  if (list) {
    const arr = AppState.lang === 'te' ? rep.reasonsTe : rep.reasonsEn;
    list.innerHTML = arr.map((r) => `<li class="text-xs"><span style="color:${col};font-weight:900">${rep.score >= 80 ? '✓' : '⚠'}</span> ${AiFileStudio.escapeHtml(r)}</li>`).join('');
  }
  AudioSys.playFeedbackChime(rep.score >= 80);
  speakMessage(rep.voiceTe, rep.voiceEn);
}

const SosManager = {
  activeCoords: { lat: 16.5062, lng: 80.6480 },
  hasRealGps: false,
  initLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        this.activeCoords = { lat: pos.coords.latitude.toFixed(6), lng: pos.coords.longitude.toFixed(6) };
        this.hasRealGps = true; InnoCharts.renderAll();
      }, () => {}, { timeout: 5000 });
    }
  },
  async triggerEmergency() {
    AppState.isSosActive = true; document.body.classList.add('sos-active');
    AudioSys.startEmergencySiren();
    if ('vibrate' in navigator) navigator.vibrate([200, 100, 200, 100, 200, 300, 400, 100, 400]);
    const apiRes = await InnoAPI.post('/api/wall2/sos', { lat: this.activeCoords.lat, lng: this.activeCoords.lng, user: AppState.currentUser.name });
    document.getElementById('sos-active-modal')?.classList.remove('hidden');
    const mapsUrl = apiRes?.mapsUrl || `https://maps.google.com/?q=${this.activeCoords.lat},${this.activeCoords.lng}`;
    const loc = document.getElementById('sos-modal-location');
    if (loc) loc.innerHTML = `GPS: <strong>${this.activeCoords.lat}, ${this.activeCoords.lng}</strong> (<a href="${mapsUrl}" target="_blank" class="underline" style="color:var(--color-safe)">Open Map</a>)`;
    const wa = document.getElementById('sos-whatsapp-btn'); if (wa) wa.href = apiRes?.whatsappUrl || this.getWhatsAppLink();
    const sms = document.getElementById('sos-sms-btn'); if (sms) sms.href = apiRes?.smsUrl || this.getSmsLink();
    speakMessage('అత్యవసర ఎస్.ఓ.ఎస్ సైరన్ మోగుతోంది.', 'Emergency SOS siren activated.');
  },
  silenceEmergency() { AppState.isSosActive = false; document.body.classList.remove('sos-active'); AudioSys.stopEmergencySiren(); document.getElementById('sos-active-modal')?.classList.add('hidden'); },
  getWhatsAppLink() { return `https://wa.me/?text=${encodeURIComponent(`🚨 EMERGENCY SOS (InnoWalls)\nLocation: https://maps.google.com/?q=${this.activeCoords.lat},${this.activeCoords.lng}\nPolice: 112 | Cyber: 1930`)}`; },
  getSmsLink() { return `sms:112?body=${encodeURIComponent(`EMERGENCY SOS! Location: https://maps.google.com/?q=${this.activeCoords.lat},${this.activeCoords.lng}`)}`; },
  toggleNoSignalMode() {
    AppState.isNoSignal = !AppState.isNoSignal;
    document.getElementById('no-signal-panel')?.classList.toggle('hidden', !AppState.isNoSignal);
    document.getElementById('no-signal-toggle-btn')?.classList.toggle('badge-warn', AppState.isNoSignal);
    if (AppState.isNoSignal) { AppState.offlineQueue.push({ ts: new Date().toISOString() }); localStorage.setItem('innowalls_offline_queue', JSON.stringify(AppState.offlineQueue)); showToast('No-Signal Offline Relay Active!', 'warning'); }
    InnoCharts.renderAll();
  }
};

// 100% Offline Native BarcodeDetector QR Camera Scanner
let qrStream = null;
let qrTimer = null;
async function startOfflineQrScanner() {
  const box = document.getElementById('qr-reader');
  const vid = document.getElementById('qr-video');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('Live camera blocked on plain HTTP — open http://localhost:8080 or use Demo Prop Cards!', 'warning');
    return;
  }
  try {
    try {
      qrStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
    } catch (firstErr) {
      if (firstErr && (firstErr.name === 'NotAllowedError' || firstErr.name === 'PermissionDeniedError')) throw firstErr;
      qrStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    }
    vid.srcObject = qrStream; await vid.play();
    box.classList.remove('hidden');
    document.getElementById('start-qr-btn')?.classList.add('hidden');
    document.getElementById('stop-qr-btn')?.classList.remove('hidden');
    if ('BarcodeDetector' in window) {
      const det = new BarcodeDetector({ formats: ['qr_code'] });
      qrTimer = setInterval(async () => {
        try {
          const codes = await det.detect(vid);
          if (codes && codes.length) {
            const val = codes[0].rawValue;
            stopQrScanner();
            const inp = document.getElementById('trust-input'); if (inp) inp.value = val;
            runTrustAnalysis(val);
          }
        } catch (e) {}
      }, 300);
    } else {
      showToast('Camera preview live! Use Demo Prop Cards or Chrome Android for native QR auto-decode.', 'warning');
    }
  } catch (e) {
    showToast('Camera permission denied — click the lock icon to allow Camera, or use Demo Prop Cards!', 'danger');
  }
}

function stopQrScanner() {
  if (qrTimer) { clearInterval(qrTimer); qrTimer = null; }
  if (qrStream) { qrStream.getTracks().forEach((t) => t.stop()); qrStream = null; }
  document.getElementById('qr-reader')?.classList.add('hidden');
  document.getElementById('start-qr-btn')?.classList.remove('hidden');
  document.getElementById('stop-qr-btn')?.classList.add('hidden');
}

const FakeCallSimulator = {
  timer: null, caller: 'Mother (అమ్మ)',
  schedule(c, s) {
    this.caller = c;
    const st = document.getElementById('fake-call-status');
    if (st) { st.textContent = `Incoming call from "${c}" in ${s}s...`; st.classList.remove('hidden'); }
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => { AudioSys.startPhoneRingtone(); document.getElementById('fake-call-caller-name').textContent = c; document.getElementById('fake-call-incoming-modal')?.classList.remove('hidden'); }, s * 1000);
  },
  accept() { AudioSys.stopPhoneRingtone(); document.getElementById('fake-call-incoming-modal')?.classList.add('hidden'); document.getElementById('fake-call-active-modal')?.classList.remove('hidden'); speakMessage('హలో, వెంటనే ఇంటికి రా!', 'Hello, please come home immediately!'); },
  decline() { AudioSys.stopPhoneRingtone(); document.getElementById('fake-call-incoming-modal')?.classList.add('hidden'); document.getElementById('fake-call-active-modal')?.classList.add('hidden'); document.getElementById('fake-call-status')?.classList.add('hidden'); }
};

const FirewallManager = {
  async testDomain(raw) {
    const domain = (raw || '').trim().toLowerCase();
    const box = document.getElementById('firewall-result');
    if (!domain || !box) return;
    let res = await InnoAPI.post('/api/wall1/firewall', { domain });
    let blocked;
    if (res) { blocked = res.blocked; AppState.stats = { ...AppState.stats, ...res.stats }; AppState.threatCategories = res.threatCategories; }
    else {
      blocked = (AppState.customBlockedDomains || []).some((d) => domain.includes(d.toLowerCase())) || /hack|mod\.apk|free-fire|teenpatti|xxx|adult|phish|spy|\.apk$/i.test(domain);
      if (blocked) { AppState.stats.threatsBlocked += 1; AppState.threatCategories.gaming += 1; } else AppState.threatCategories.safe += 1;
    }
    if (blocked) { AppState.pendingBlockedSpike = 8; addSecurityLog('block', `Firewall Blocked: ${domain}`); } else addSecurityLog('safe', `Firewall Allowed: ${domain}`);
    AudioSys.playFeedbackChime(!blocked);
    box.innerHTML = `<div class="card-inner ${blocked ? 'badge-danger' : 'badge-safe'}" style="display:block"><strong>${blocked ? '✕ BLOCKED' : '✓ ALLOWED'}</strong> · ${AiFileStudio.escapeHtml(domain)} (${res ? 'LIVE API' : 'OFFLINE'})</div>`;
    updateCounters(); InnoCharts.renderAll();
  }
};

const FintechManager = {
  async testBankSender(raw) {
    const val = (raw || '').trim(); const box = document.getElementById('fintech-result'); if (!val || !box) return;
    const api = await InnoAPI.post('/api/wall3/fintech/sender', { sender: val });
    let kind;
    if (api) { kind = api.kind; AppState.fintechMetrics = api.fintechMetrics; AppState.stats = { ...AppState.stats, ...api.stats }; AppState.threatCategories = api.threatCategories; }
    else if (/(?:\+91[-\s]?|0)?[6-9]\d{9}/.test(val)) { kind = 'fake_mobile'; AppState.fintechMetrics.fakeBanks++; AppState.stats.threatsBlocked++; }
    else if (/^[A-Z]{2}-[A-Z]{5,7}$/i.test(val)) { kind = 'verified_header'; AppState.fintechMetrics.safeHeaders++; }
    else { kind = 'unverified'; AppState.fintechMetrics.unverified++; }
    AudioSys.playFeedbackChime(kind === 'verified_header');
    const cls = kind === 'fake_mobile' ? 'badge-danger' : kind === 'verified_header' ? 'badge-safe' : 'badge-warn';
    const msg = kind === 'fake_mobile' ? `Fake Bank SIM! Personal number ${val}` : kind === 'verified_header' ? `Verified TRAI Bank Header: ${val}` : `Unverified sender: ${val}`;
    box.innerHTML = `<div class="card-inner ${cls}" style="display:block"><strong>${msg}</strong> (${api ? 'LIVE API' : 'OFFLINE'})</div>`;
    updateCounters(); InnoCharts.renderAll();
  },
  async verifyLoanApp(raw) {
    const name = (raw || '').trim(); const box = document.getElementById('fintech-loan-result'); if (!name || !box) return;
    const api = await InnoAPI.post('/api/wall3/fintech/loan', { appName: name });
    let kind;
    if (api) { kind = api.kind; AppState.fintechMetrics = api.fintechMetrics; AppState.stats = { ...AppState.stats, ...api.stats }; AppState.threatCategories = api.threatCategories; }
    else if (['speed loan', '7 days', 'rupee pocket', 'easy rupee'].some((p) => name.toLowerCase().includes(p))) { kind = 'predatory'; AppState.fintechMetrics.illegalLoans++; AppState.stats.threatsBlocked++; }
    else if (['cred', 'kreditbee', 'tata neu', 'navi', 'bajaj finserv'].some((a) => name.toLowerCase().includes(a))) { kind = 'approved'; AppState.fintechMetrics.approvedLoans++; }
    else { kind = 'unverified'; AppState.fintechMetrics.unverified++; }
    AudioSys.playFeedbackChime(kind === 'approved');
    const cls = kind === 'predatory' ? 'badge-danger' : kind === 'approved' ? 'badge-safe' : 'badge-warn';
    const msg = kind === 'predatory' ? 'Illegal 7-Day Loan Trap! Report to 1930.' : kind === 'approved' ? 'RBI-Regulated NBFC Partner' : 'Not on certified whitelist.';
    box.innerHTML = `<div class="card-inner ${cls}" style="display:block"><strong>${msg}</strong> (${api ? 'LIVE API' : 'OFFLINE'})</div>`;
    updateCounters(); InnoCharts.renderAll();
  }
};

const PrivacyManager = {
  async checkPassword(pw) {
    const val = pw || '';
    const bar = document.getElementById('pw-strength-bar'), lbl = document.getElementById('pw-strength-label'), tip = document.getElementById('pw-strength-tip');
    if (!val) { AppState.lastPasswordEntropy = 0; if (bar) bar.style.width = '0%'; if (lbl) lbl.textContent = ''; if (tip) tip.textContent = ''; InnoCharts.renderAll(); return; }
    let pool = 0; if (/[a-z]/.test(val)) pool += 26; if (/[A-Z]/.test(val)) pool += 26; if (/[0-9]/.test(val)) pool += 10; if (/[^A-Za-z0-9]/.test(val)) pool += 32;
    let ent = pool ? val.length * Math.log2(pool) : 0;
    const trap = ['shiva', 'ramesh', 'india', 'password', 'admin', '123456', 'balaji', 'amma', 'nanna'].some((t) => val.toLowerCase().includes(t));
    if (trap) ent = Math.max(12, ent - 26);
    ent = Math.min(110, ent);
    AppState.lastPasswordEntropy = ent;
    const col = ent >= 70 ? InnoCharts.getVar('--color-safe', '#10b981') : ent >= 42 ? InnoCharts.getVar('--color-warning', '#f59e0b') : InnoCharts.getVar('--color-danger', '#ef4444');
    if (bar) { bar.style.width = `${Math.min(100, Math.round((ent / 96) * 100))}%`; bar.style.background = col; }
    if (lbl) { lbl.textContent = `${ent >= 70 ? 'Strong' : ent >= 42 ? 'Moderate' : 'Weak'} (${Math.round(ent)} bits)`; lbl.style.color = col; }
    if (tip) tip.textContent = trap ? 'Avoid common names/words!' : '';
    InnoCharts.renderAll();
  }
};

function switchWall(id) {
  AppState.activeWall = id;
  document.querySelectorAll('.wall-section').forEach((s) => s.classList.toggle('hidden', s.id !== `section-${id}`));
  document.querySelectorAll('.nav-pill, .mobile-nav button').forEach((b) => b.classList.toggle('active', b.dataset.wall === id));
  if (id === 'studio') { const ed = document.getElementById('ai-file-editor'); if (ed && !ed.value.trim()) AiFileStudio.loadTemplate('config'); }
  setTimeout(() => InnoCharts.renderAll(), 40);
}

function switchAgeMode(mode, silent = false) {
  AppState.ageMode = mode; localStorage.setItem('innowalls_mode', mode);
  document.body.classList.remove('mode-kid', 'mode-youth', 'mode-parent', 'mode-elder');
  document.body.classList.add(`mode-${mode}`);
  document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  document.getElementById('kid-mode-banner')?.classList.toggle('hidden', mode !== 'kid');
  document.getElementById('youth-mode-banner')?.classList.toggle('hidden', mode !== 'youth');
  document.getElementById('elder-sos-oversized-card')?.classList.toggle('hidden', mode !== 'elder');
  if (!silent) switchWall(mode === 'kid' ? 'wall1' : mode === 'youth' ? 'wall2' : mode === 'elder' ? 'wall3' : 'wall4');
}

function setLanguage(lang) {
  AppState.lang = lang; localStorage.setItem('innowalls_lang', lang);
  document.getElementById('lang-btn-te')?.classList.toggle('active', lang === 'te');
  document.getElementById('lang-btn-en')?.classList.toggle('active', lang === 'en');
  document.querySelectorAll('[data-i18n]').forEach((el) => { const k = el.dataset.i18n; if (I18N[lang]?.[k]) el.textContent = I18N[lang][k]; });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { const k = el.dataset.i18nPh; if (I18N[lang]?.[k]) el.setAttribute('placeholder', I18N[lang][k]); });
  ThemeStudio.renderSwatches(); InnoCharts.renderAll();
}

function switchUser(id) {
  const u = DEFAULT_USERS[id]; if (!u) return;
  AppState.currentUser = u; localStorage.setItem('innowalls_user', JSON.stringify(u));
  document.getElementById('login-modal')?.classList.add('hidden');
  document.getElementById('current-user-avatar').textContent = u.avatar;
  document.getElementById('current-user-name').textContent = u.name;
  switchAgeMode(u.mode); showToast(`Switched to ${u.name}`, 'safe');
}

async function handleCustomLogin(e) {
  e.preventDefault();
  const email = (document.getElementById('login-email')?.value || 'family@innowalls.in').trim();
  await InnoAPI.post('/api/auth/login', { email });
  AppState.currentUser = { id: 'custom', name: email.split('@')[0], age: 38, role: 'parent', mode: 'parent', avatar: '🛡️' };
  document.getElementById('current-user-avatar').textContent = '🛡️';
  document.getElementById('current-user-name').textContent = AppState.currentUser.name;
  document.getElementById('login-modal')?.classList.add('hidden');
  showToast(`Signed in as ${AppState.currentUser.name}`, 'safe');
}

function openLoginModal() { document.getElementById('login-modal')?.classList.remove('hidden'); }
function closeLoginModal() { document.getElementById('login-modal')?.classList.add('hidden'); }
function openDownloadModal() { document.getElementById('download-app-modal')?.classList.remove('hidden'); }
function closeDownloadModal() { document.getElementById('download-app-modal')?.classList.add('hidden'); }
function openPitchGuideModal() { document.getElementById('pitch-guide-modal')?.classList.remove('hidden'); }
function closePitchGuideModal() { document.getElementById('pitch-guide-modal')?.classList.add('hidden'); }

async function resetDemoForJudge() {
  const api = await InnoAPI.post('/api/reset', {});
  if (api && api.stats) {
    AppState.stats = api.stats; AppState.fintechMetrics = api.fintechMetrics;
    AppState.threatCategories = api.threatCategories; AppState.weekly = api.weekly;
    AppState.securityLogs = api.securityLogs || AppState.securityLogs;
  } else {
    AppState.stats = { threatsBlocked: 47, trustScans: 128, familyScore: 96, touchlessActions: 14 };
    AppState.fintechMetrics = { safeHeaders: 9, fakeBanks: 6, illegalLoans: 4, approvedLoans: 7, unverified: 3 };
    AppState.threatCategories = { phishing: 16, kyc: 12, gaming: 11, loans: 8, safe: 54 };
  }
  ['trust-input', 'fintech-sender-input', 'fintech-loan-input', 'firewall-test-input', 'password-input', 'ai-theme-prompt', 'ai-file-prompt'].forEach((id) => { const el = document.getElementById(id); if (el) el.value = ''; });
  ['fintech-result', 'fintech-loan-result', 'firewall-result', 'ai-file-scan-output'].forEach((id) => { const el = document.getElementById(id); if (el) el.innerHTML = ''; });
  SosManager.silenceEmergency(); FakeCallSimulator.decline(); stopQrScanner(); HandsFreeEngine.stop();
  ThemeStudio.applyTheme('aurora', null, true); switchUser('ravi'); switchWall('wall4');
  updateCounters(); renderSecurityLogs(); InnoCharts.renderAll();
  showToast('Demo Reset Complete (100% Ready)!', 'safe');
}

let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); deferredInstallPrompt = e;
  const st = document.getElementById('pwa-install-status'); if (st) st.textContent = 'Ready — Tap to Install!';
});
window.addEventListener('appinstalled', () => { deferredInstallPrompt = null; closeDownloadModal(); showToast('InnoWalls Installed!', 'safe'); });
async function triggerPwaInstall() {
  if (deferredInstallPrompt) { deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; return; }
  showToast('Use browser menu (⋮) → "Add to Home screen", or download Offline .html / .zip below!', 'warning');
}

window.addEventListener('DOMContentLoaded', async () => {
  ThemeStudio.init();
  HandsFreeEngine.init();
  SosManager.initLocation();
  setLanguage(AppState.lang);
  document.getElementById('current-user-avatar').textContent = AppState.currentUser.avatar;
  document.getElementById('current-user-name').textContent = AppState.currentUser.name;
  renderSecurityLogs();
  switchAgeMode(AppState.ageMode, true);
  switchWall('wall4');
  InnoMitraAI.init();
  updateCounters();
  InnoCharts.renderAll();
  InnoCharts.startLiveTelemetry();

  // Probe live REST API; seamlessly runs 100% offline if unreachable
  await InnoAPI.probe();
  InnoMitraAI.updateBadge();

  document.getElementById('start-qr-btn')?.addEventListener('click', startOfflineQrScanner);
  document.getElementById('stop-qr-btn')?.addEventListener('click', stopQrScanner);
  document.getElementById('prop-1-btn')?.addEventListener('click', () => { const p = 'http://free-fire-free-diamonds.top/claim'; document.getElementById('trust-input').value = p; runTrustAnalysis(p); });
  document.getElementById('prop-2-btn')?.addEventListener('click', () => { const p = 'Dear Customer, Your SBI account is blocked today. Update Pan card at http://sbi-kyc-update.xyz/verify or call 9876543210'; document.getElementById('trust-input').value = p; runTrustAnalysis(p); });
  document.getElementById('prop-3-btn')?.addEventListener('click', () => { const p = 'upi://pay?pa=raghavakirana@icici&pn=Raghava%20Kirana%20Store&am=150&cu=INR'; document.getElementById('trust-input').value = p; runTrustAnalysis(p); });
  document.getElementById('ai-file-upload')?.addEventListener('change', (e) => { const f = e.target.files?.[0]; if (f) AiFileStudio.handleFileUpload(f); });
  document.getElementById('chat-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); InnoMitraAI.sendMessage(); } });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
});
