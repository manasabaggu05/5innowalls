/**
 * InnoWalls 2.0 - AI Theme Studio, AI File Inspector/Cleaner,
 * Instant Bilingual Chatbot & Bidirectional Voice AI (InnoMitra)
 */

// ==========================================
// 1. AI THEME STUDIO
// ==========================================

const ThemeStudio = {
  presets: {
    navy: {
      id: 'navy',
      nameEn: 'Trust Navy',
      nameTe: 'ట్రస్ట్ నేవీ',
      descEn: 'Deep Navy + Emerald',
      descTe: 'డీప్ నేవీ + ఎమరాల్డ్',
      preview: ['#0a1020', '#121c33', '#10b981', '#ef4444']
    },
    daylight: {
      id: 'daylight',
      nameEn: 'Daylight Clean',
      nameTe: 'డేలైట్ క్లీన్',
      descEn: 'Bright White (Sunlight/Elders)',
      descTe: 'తెలుపు (బయట & పెద్దలకు)',
      preview: ['#f1f5f9', '#ffffff', '#059669', '#dc2626']
    },
    sapphire: {
      id: 'sapphire',
      nameEn: 'Royal Sapphire',
      nameTe: 'రాయల్ సఫైర్',
      descEn: 'Midnight Blue + Cyan',
      descTe: 'బ్లూ + సియాన్',
      preview: ['#071329', '#0e2245', '#38bdf8', '#f43f5e']
    },
    heritage: {
      id: 'heritage',
      nameEn: 'Warm Heritage',
      nameTe: 'వార్మ్ హెరిటేజ్',
      descEn: 'Warm Dark + Gold',
      descTe: 'వెచ్చని డార్క్ + గోల్డ్',
      preview: ['#181310', '#241c17', '#f59e0b', '#ef4444']
    },
    highcontrast: {
      id: 'highcontrast',
      nameEn: 'High Contrast',
      nameTe: 'హై కాంట్రాస్ట్',
      descEn: 'Black + Neon Safe/Danger',
      descTe: 'నలుపు + స్పష్టమైన రంగులు',
      preview: ['#000000', '#0a0a0a', '#00ff9d', '#ff4444']
    }
  },

  customVars: null,

  init() {
    const savedTheme = localStorage.getItem('innowalls_theme') || 'navy';
    const savedCustom = localStorage.getItem('innowalls_custom_vars');
    if (savedCustom) {
      try {
        this.customVars = JSON.parse(savedCustom);
      } catch (e) {
        this.customVars = null;
      }
    }
    this.applyTheme(savedTheme, this.customVars, true);
    this.renderSwatches();
  },

  applyTheme(themeId, customOverrides = null, silent = false) {
    const valid = this.presets[themeId] ? themeId : 'navy';
    document.documentElement.setAttribute('data-theme', valid);

    // Clear previous inline custom overrides
    const varKeys = ['--bg-base', '--bg-header', '--bg-surface', '--bg-elevated', '--bg-input', '--text-primary', '--text-secondary', '--border-color', '--accent', '--accent-contrast', '--accent-soft', '--color-safe', '--font-scale'];
    varKeys.forEach((k) => document.documentElement.style.removeProperty(k));

    if (customOverrides && Object.keys(customOverrides).length) {
      this.customVars = customOverrides;
      Object.entries(customOverrides).forEach(([k, v]) => {
        document.documentElement.style.setProperty(k, v);
      });
      localStorage.setItem('innowalls_custom_vars', JSON.stringify(customOverrides));
    } else {
      this.customVars = null;
      localStorage.removeItem('innowalls_custom_vars');
    }

    localStorage.setItem('innowalls_theme', valid);
    AppState.theme = valid;

    this.renderSwatches();
    if (typeof InnoCharts !== 'undefined') {
      setTimeout(() => InnoCharts.renderAll(), 40);
    }

    if (!silent) {
      const p = this.presets[valid];
      const msg = AppState.lang === 'te' ? `థీమ్ "${p.nameTe}" కు మార్చబడింది!` : `Theme switched to ${p.nameEn}!`;
      if (typeof showToast === 'function') showToast(msg, 'safe');
    }
  },

  renderSwatches() {
    const wrap = document.getElementById('theme-swatches');
    if (!wrap) return;
    const te = AppState.lang === 'te';
    const active = AppState.theme || 'navy';
    wrap.innerHTML = Object.values(this.presets).map((p) => `
      <button onclick="ThemeStudio.applyTheme('${p.id}')" class="theme-swatch ${active === p.id ? 'active' : ''} p-3 iw-card-elevated text-left w-full">
        <div class="flex items-center gap-1.5 mb-2">
          ${p.preview.map((c) => `<span class="w-4 h-4 rounded-full border border-black/20" style="background:${c}"></span>`).join('')}
        </div>
        <div class="text-xs font-extrabold iw-text">${te ? p.nameTe : p.nameEn}</div>
        <div class="text-[10px] iw-muted">${te ? p.descTe : p.descEn}</div>
      </button>
    `).join('');
  },

  // Natural-language AI Theme Generator (English + Telugu + hex codes)
  generateFromPrompt(promptText) {
    const p = (promptText || '').toLowerCase().trim();
    if (!p) return null;

    let base = 'navy';
    const overrides = {};
    let labelEn = 'AI Custom Theme';
    let labelTe = 'AI కస్టమ్ థీమ్';

    if (/light|white|day|sun|bright|తెలుపు|పగలు|లైట్|డేలైట్/i.test(p)) {
      base = 'daylight';
      labelEn = 'Daylight Clean';
      labelTe = 'డేలైట్ క్లీన్';
    } else if (/high\s*contrast|black|blind|vision|నలుపు|హై\s*కాంట్రాస్ట్/i.test(p)) {
      base = 'highcontrast';
      labelEn = 'High Contrast';
      labelTe = 'హై కాంట్రాస్ట్';
    } else if (/blue|ocean|sapphire|water|sea|sky|నీలం|బ్లూ/i.test(p)) {
      base = 'sapphire';
      labelEn = 'Royal Sapphire';
      labelTe = 'రాయల్ సఫైర్';
    } else if (/warm|gold|amber|sunset|orange|heritage|బంగారు|నారింజ|వెచ్చని/i.test(p)) {
      base = 'heritage';
      labelEn = 'Warm Heritage';
      labelTe = 'వార్మ్ హెరిటేజ్';
    } else if (/green|emerald|forest|nature|ఆకుపచ్చ|పచ్చ/i.test(p)) {
      base = 'navy';
      overrides['--bg-base'] = '#071712';
      overrides['--bg-surface'] = '#0e2820';
      overrides['--bg-elevated'] = '#153a2e';
      overrides['--border-color'] = '#235947';
      overrides['--accent'] = '#10b981';
      labelEn = 'Emerald Forest';
      labelTe = 'ఎమరాల్డ్ ఫారెస్ట్';
    } else if (/purple|violet|lavender|cyber|neon|పర్పుల్|ఊదా/i.test(p)) {
      base = 'navy';
      overrides['--bg-base'] = '#120a24';
      overrides['--bg-surface'] = '#1e123b';
      overrides['--bg-elevated'] = '#2b1b52';
      overrides['--border-color'] = '#442b80';
      overrides['--accent'] = '#a855f7';
      overrides['--accent-contrast'] = '#ffffff';
      overrides['--accent-soft'] = 'rgba(168, 85, 247, 0.2)';
      labelEn = 'Cyber Violet';
      labelTe = 'సైబర్ వయోలెట్';
    } else if (/teal|mint|aqua|calm/i.test(p)) {
      base = 'navy';
      overrides['--bg-base'] = '#07191f';
      overrides['--bg-surface'] = '#0e2933';
      overrides['--bg-elevated'] = '#153a47';
      overrides['--border-color'] = '#22596b';
      overrides['--accent'] = '#14b8a6';
      labelEn = 'Calm Teal';
      labelTe = 'కామ్ టీల్';
    } else if (/rose|pink|magenta|గులాబీ/i.test(p)) {
      base = 'navy';
      overrides['--bg-base'] = '#1b0a14';
      overrides['--bg-surface'] = '#2b1220';
      overrides['--bg-elevated'] = '#3c1a2d';
      overrides['--border-color'] = '#5e2846';
      overrides['--accent'] = '#f43f5e';
      overrides['--accent-contrast'] = '#ffffff';
      labelEn = 'Rose Shield';
      labelTe = 'రోజ్ షీల్డ్';
    }

    // Check explicit hex color in user prompt
    const hexMatch = p.match(/#[0-9a-f]{6}\b/i);
    if (hexMatch) {
      overrides['--accent'] = hexMatch[0];
      labelEn += ` (${hexMatch[0]})`;
      labelTe += ` (${hexMatch[0]})`;
    }

    // Accessibility / font sizing cues
    if (/big|large|elder|grand|huge|పెద్ద|తాత|అమ్మమ్మ/i.test(p)) {
      overrides['--font-scale'] = '1.14';
      if (typeof switchAgeMode === 'function') switchAgeMode('elder', true);
    } else if (/compact|small|dense|చిన్న/i.test(p)) {
      overrides['--font-scale'] = '0.94';
    }

    this.applyTheme(base, Object.keys(overrides).length ? overrides : null, true);
    this.syncEditorToCss();
    const msg = AppState.lang === 'te'
      ? `AI థీమ్ "${labelTe}" అప్లై చేయబడింది!`
      : `AI generated and applied "${labelEn}"!`;
    if (typeof showToast === 'function') showToast(msg, 'safe');
    return { base, overrides, labelEn, labelTe };
  },

  exportThemeCss() {
    const cs = getComputedStyle(document.documentElement);
    const vars = [
      '--bg-base', '--bg-surface', '--bg-elevated', '--bg-input',
      '--text-primary', '--text-secondary', '--border-color',
      '--accent', '--accent-contrast', '--color-safe', '--color-danger', '--color-warning', '--font-scale'
    ];
    const lines = vars.map((v) => `  ${v}: ${cs.getPropertyValue(v).trim()};`).join('\n');
    return `/* Generated by InnoWalls AI Theme Studio */\n:root {\n${lines}\n}\n`;
  },

  syncEditorToCss() {
    const editor = document.getElementById('ai-file-editor');
    const nameEl = document.getElementById('ai-editor-filename');
    if (editor && nameEl && nameEl.textContent.endsWith('.css')) {
      editor.value = this.exportThemeCss();
    }
  }
};

// ==========================================
// 2. AI FILE INSPECTOR, CLEANER & EDITOR STUDIO
// ==========================================

const AiFileStudio = {
  currentFileType: 'config', // 'config' | 'css' | 'report'
  sanitizedBlobUrl: null,
  sanitizedFilename: 'innowalls-cleaned.txt',

  triggerFileUpload() {
    const input = document.getElementById('ai-file-upload');
    if (input) input.click();
  },

  async handleFileUpload(file) {
    if (!file) return;
    const statusBox = document.getElementById('ai-file-scan-output');
    const dlBtn = document.getElementById('ai-file-download-clean');
    if (this.sanitizedBlobUrl) {
      URL.revokeObjectURL(this.sanitizedBlobUrl);
      this.sanitizedBlobUrl = null;
    }

    const isImage = file.type.startsWith('image/');
    if (isImage) {
      this.processImageFile(file, statusBox, dlBtn);
      return;
    }

    // Text / CSV / JSON / HTML / Log file inspection & sanitization
    const text = await file.text();
    this.processTextFile(file, text, statusBox, dlBtn);
  },

  processImageFile(file, statusBox, dlBtn) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        canvas.toBlob((blob) => {
          if (!blob) return;
          const savedBytes = Math.max(0, file.size - blob.size);
          this.sanitizedBlobUrl = URL.createObjectURL(blob);
          this.sanitizedFilename = `safe-${file.name.replace(/[^\w.-]/g, '_')}`;

          AppState.lastFileReport = {
            name: file.name,
            metrics: { clean: 10, links: 0, phones: 0, secrets: 0, metadata: Math.max(1, Math.round(savedBytes / 1024) + 2) }
          };
          if (typeof InnoCharts !== 'undefined') InnoCharts.renderAll();

          const te = AppState.lang === 'te';
          if (statusBox) {
            statusBox.innerHTML = `
              <div class="p-4 rounded-xl iw-badge-safe text-xs space-y-1.5">
                <div class="font-extrabold text-sm flex items-center gap-2">
                  <i class="fa-solid fa-shield-check"></i>
                  ${te ? 'ఫోటో EXIF మెటాడేటా AI ద్వారా తొలగించబడింది!' : 'Image EXIF Metadata Stripped & Sanitized!'}
                </div>
                <div>${te ? 'ఫైల్' : 'File'}: <strong>${this.escapeHtml(file.name)}</strong> (${img.width}×${img.height}px)</div>
                <div>${te ? 'అసలు సైజు' : 'Original'}: <strong>${(file.size / 1024).toFixed(1)} KB</strong> → ${te ? 'క్లీన్ సైజు' : 'Clean'}: <strong>${(blob.size / 1024).toFixed(1)} KB</strong></div>
                <div class="opacity-85">${te ? 'GPS లొకేషన్, కెమెరా సీరియల్ మరియు టైమ్‌స్టాంప్ పూర్తిగా తొలగించబడ్డాయి.' : 'GPS coordinates, device model, and embedded EXIF headers removed via canvas re-encoding.'}</div>
              </div>`;
          }
          if (dlBtn) {
            dlBtn.href = this.sanitizedBlobUrl;
            dlBtn.download = this.sanitizedFilename;
            dlBtn.classList.remove('hidden');
          }
          if (typeof AudioSys !== 'undefined') AudioSys.playFeedbackChime(true);
        }, outType, 0.92);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  },

  processTextFile(file, rawText, statusBox, dlBtn) {
    const lines = rawText.split(/\r?\n/);
    let linksFound = 0;
    let phonesFound = 0;
    let secretsFound = 0;
    let cleanLines = 0;
    const findings = [];

    const urlRegex = /https?:\/\/[^\s"'<>)]+/gi;
    const phoneRegex = /\b(?:\+91[-\s]?)?[6-9]\d{9}\b/g;
    const secretRegex = /(password\s*[:=]\s*\S+|api[_-]?key\s*[:=]\s*\S+|AKIA[0-9A-Z]{16}|\b\d{4}\s\d{4}\s\d{4}\b|\b[A-Z]{5}\d{4}[A-Z]\b)/gi;

    let sanitized = rawText;

    lines.forEach((line, idx) => {
      let flagged = false;
      const urls = line.match(urlRegex) || [];
      urls.forEach((u) => {
        const rep = PhishingEngine.analyze(u);
        if (rep.score < 70) {
          linksFound++;
          flagged = true;
          findings.push(`Line ${idx + 1}: Risky URL (${u.slice(0, 48)}) — Score ${rep.score}/100`);
          sanitized = sanitized.replaceAll(u, '[BLOCKED_UNSAFE_URL]');
        }
      });

      const phones = line.match(phoneRegex) || [];
      if (phones.length && /sbi|kyc|bank|bill|otp|loan|free|win/i.test(line)) {
        phonesFound += phones.length;
        flagged = true;
        findings.push(`Line ${idx + 1}: Suspicious bank/scam mobile number(s)`);
        phones.forEach((ph) => { sanitized = sanitized.replaceAll(ph, '[REDACTED_PHONE]'); });
      }

      const secs = line.match(secretRegex) || [];
      if (secs.length) {
        secretsFound += secs.length;
        flagged = true;
        findings.push(`Line ${idx + 1}: Sensitive credential / Aadhaar / PAN pattern`);
        secs.forEach((s) => { sanitized = sanitized.replaceAll(s, '[AI_REDACTED_SECRET]'); });
      }

      if (!flagged && line.trim()) cleanLines++;
    });

    const totalIssues = linksFound + phonesFound + secretsFound;
    const blob = new Blob([sanitized], { type: 'text/plain;charset=utf-8' });
    this.sanitizedBlobUrl = URL.createObjectURL(blob);
    this.sanitizedFilename = `ai-safe-${file.name}`;

    AppState.lastFileReport = {
      name: file.name,
      metrics: {
        clean: Math.max(1, cleanLines),
        links: linksFound,
        phones: phonesFound,
        secrets: secretsFound,
        metadata: 0
      }
    };
    if (typeof InnoCharts !== 'undefined') InnoCharts.renderAll();

    const te = AppState.lang === 'te';
    const badgeCls = totalIssues > 0 ? 'iw-badge-danger' : 'iw-badge-safe';
    if (statusBox) {
      statusBox.innerHTML = `
        <div class="p-4 rounded-xl ${badgeCls} text-xs space-y-2">
          <div class="font-extrabold text-sm flex items-center gap-2">
            <i class="fa-solid fa-${totalIssues > 0 ? 'triangle-exclamation' : 'circle-check'}"></i>
            ${totalIssues > 0
              ? (te ? `${totalIssues} ప్రమాదకర అంశాలు గుర్తించి శుభ్రపరిచాం!` : `${totalIssues} Risks Found & Auto-Sanitized!`)
              : (te ? 'ఫైల్ సురక్షితంగా ఉంది!' : 'File Looks Clean & Safe!')}
          </div>
          <div>${te ? 'ఫైల్' : 'File'}: <strong>${this.escapeHtml(file.name)}</strong> (${lines.length} lines)</div>
          ${findings.length ? `<ul class="list-disc list-inside space-y-0.5 opacity-90 max-h-28 overflow-y-auto">${findings.slice(0, 8).map((f) => `<li>${this.escapeHtml(f)}</li>`).join('')}</ul>` : ''}
        </div>`;
    }

    if (dlBtn) {
      dlBtn.href = this.sanitizedBlobUrl;
      dlBtn.download = this.sanitizedFilename;
      dlBtn.classList.remove('hidden');
    }

    if (typeof AudioSys !== 'undefined') AudioSys.playFeedbackChime(totalIssues === 0);
    if (typeof speakMessage === 'function') {
      speakMessage(
        totalIssues > 0 ? `ఫైల్ స్కాన్ పూర్తయింది. ${totalIssues} అనుమానాస్పద అంశాలు తొలగించబడ్డాయి.` : 'మీ ఫైల్ సురక్షితంగా ఉంది.',
        totalIssues > 0 ? `File scan complete. ${totalIssues} risky items were sanitized.` : 'Your file is clean and safe.'
      );
    }
  },

  loadTemplate(type) {
    this.currentFileType = type;
    const editor = document.getElementById('ai-file-editor');
    const nameEl = document.getElementById('ai-editor-filename');
    if (!editor || !nameEl) return;

    if (type === 'config') {
      nameEl.textContent = 'innowalls-config.json';
      editor.value = JSON.stringify({
        appName: 'InnoWalls',
        language: AppState.lang,
        theme: AppState.theme,
        ageMode: AppState.ageMode,
        firewallRules: AppState.firewallRules,
        customBlockedDomains: AppState.customBlockedDomains || [],
        emergencyContacts: ['112', '1930'],
        updatedAt: new Date().toISOString()
      }, null, 2);
    } else if (type === 'css') {
      nameEl.textContent = 'innowalls-theme.css';
      editor.value = ThemeStudio.exportThemeCss();
    } else if (type === 'report') {
      nameEl.textContent = 'innowalls-safety-report.html';
      editor.value = this.buildReportHtml();
    }
  },

  buildReportHtml() {
    const memberRows = AppState.familyMembers.map((m) =>
      `<tr><td>${m.avatar} ${m.name} (${m.age})</td><td>${m.score}/100</td><td>${m.threatEn}</td></tr>`
    ).join('');
    const logRows = AppState.securityLogs.slice(0, 12).map((l) =>
      `<li><strong>${l.time}</strong> [${l.type.toUpperCase()}] ${this.escapeHtml(l.text)}</li>`
    ).join('');
    return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>InnoWalls Safety Report</title>
<style>body{font-family:Arial,sans-serif;max-width:760px;margin:2rem auto;padding:1rem;background:#f8fafc;color:#0f172a}
h1{color:#059669}table{width:100%;border-collapse:collapse;margin:1rem 0}td,th{border:1px solid #cbd5e1;padding:8px;text-align:left}</style></head>
<body>
<h1>InnoWalls Family Digital Safety Report</h1>
<p>Generated: ${new Date().toLocaleString()} | Family Score: <strong>${AppState.stats.familyScore}/100</strong> | Threats Blocked: <strong>${AppState.stats.threatsBlocked}</strong></p>
<h2>Household Members</h2>
<table><tr><th>Member</th><th>Safety Score</th><th>Latest Note</th></tr>${memberRows}</table>
<h2>Recent Security Logs</h2>
<ul>${logRows}</ul>
</body></html>`;
  },

  // Let AI rewrite the active config/CSS file from natural language instructions
  modifyEditorWithAI(promptText) {
    const p = (promptText || '').trim();
    const editor = document.getElementById('ai-file-editor');
    if (!p || !editor) return;

    const lower = p.toLowerCase();

    // Theme changes inside file editor
    if (/theme|color|light|dark|blue|green|purple|gold|warm|contrast|daylight|big|font/i.test(lower)) {
      ThemeStudio.generateFromPrompt(p);
      this.loadTemplate('css');
      return;
    }

    // Add blocked domain rule
    const blockMatch = lower.match(/block\s+([a-z0-9.-]+\.[a-z]{2,}|[a-z0-9_-]+)/i);
    if (blockMatch && this.currentFileType === 'config') {
      const dom = blockMatch[1].toLowerCase();
      AppState.customBlockedDomains = AppState.customBlockedDomains || [];
      if (!AppState.customBlockedDomains.includes(dom)) {
        AppState.customBlockedDomains.push(dom);
        localStorage.setItem('innowalls_blocked_domains', JSON.stringify(AppState.customBlockedDomains));
      }
      this.loadTemplate('config');
      if (typeof showToast === 'function') showToast(`AI added "${dom}" to firewall blocklist file!`, 'safe');
      return;
    }

    // Language switch inside config
    if (/telugu|english/i.test(lower)) {
      const targetLang = /telugu/i.test(lower) ? 'te' : 'en';
      setLanguage(targetLang);
      this.loadTemplate('config');
      return;
    }

    // Generate report
    if (/report|summary|export|log/i.test(lower)) {
      this.loadTemplate('report');
      if (typeof showToast === 'function') showToast('AI generated live HTML safety report!', 'safe');
      return;
    }

    // Default: refresh current config with updated timestamp & note
    if (this.currentFileType === 'config') {
      try {
        const obj = JSON.parse(editor.value);
        obj.aiLastInstruction = p;
        obj.updatedAt = new Date().toISOString();
        editor.value = JSON.stringify(obj, null, 2);
      } catch (e) {
        this.loadTemplate('config');
      }
    } else if (this.currentFileType === 'css') {
      editor.value += `\n/* AI Note: ${p} */\n`;
    } else {
      this.loadTemplate('report');
    }
    if (typeof showToast === 'function') showToast('AI updated the file editor!', 'safe');
  },

  applyEditorLive() {
    const editor = document.getElementById('ai-file-editor');
    if (!editor) return;
    const content = editor.value;

    if (this.currentFileType === 'config') {
      try {
        const cfg = JSON.parse(content);
        if (cfg.language === 'te' || cfg.language === 'en') setLanguage(cfg.language);
        if (cfg.theme) ThemeStudio.applyTheme(cfg.theme, null, true);
        if (cfg.ageMode) switchAgeMode(cfg.ageMode, true);
        if (Array.isArray(cfg.customBlockedDomains)) {
          AppState.customBlockedDomains = cfg.customBlockedDomains;
          localStorage.setItem('innowalls_blocked_domains', JSON.stringify(cfg.customBlockedDomains));
        }
        if (typeof showToast === 'function') showToast('Applied JSON config live to InnoWalls!', 'safe');
      } catch (e) {
        if (typeof showToast === 'function') showToast('Invalid JSON syntax — please fix before applying.', 'danger');
      }
    } else if (this.currentFileType === 'css') {
      let tag = document.getElementById('ai-live-css-override');
      if (!tag) {
        tag = document.createElement('style');
        tag.id = 'ai-live-css-override';
        document.head.appendChild(tag);
      }
      tag.textContent = content;
      setTimeout(() => InnoCharts.renderAll(), 40);
      if (typeof showToast === 'function') showToast('Applied CSS theme file live!', 'safe');
    } else {
      const win = window.open('', '_blank');
      if (win) {
        win.document.write(content);
        win.document.close();
      }
    }
  },

  downloadEditorFile() {
    const editor = document.getElementById('ai-file-editor');
    const nameEl = document.getElementById('ai-editor-filename');
    if (!editor || !nameEl) return;
    const blob = new Blob([editor.value], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nameEl.textContent.trim();
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
};

// ==========================================
// 3. INNOMITRA: INSTANT CHATBOT + VOICE AI
// ==========================================

const InnoMitraAI = {
  isOpen: false,
  isListening: false,
  autoSpeak: true,
  recognition: null,
  history: [],

  init() {
    this.apiKey = localStorage.getItem('innowalls_gemini_key') || '';
    const keyInput = document.getElementById('ai-gemini-key-input');
    if (keyInput && this.apiKey) keyInput.value = this.apiKey;
    this.updateEngineBadge();

    // Seed welcome message
    if (!this.history.length) {
      const te = AppState.lang === 'te';
      this.appendMessage(
        'ai',
        te
          ? 'నమస్కారం! నేను ఇన్నోమిత్ర AI. మీరు టైప్ చేయండి లేదా మైక్ నొక్కి మాట్లాడండి — నేను థీమ్ మార్చగలను, ఫైల్స్ స్కాన్/ఎడిట్ చేయగలను, లింక్‌లు చెక్ చేయగలను, SOS సైరన్ ఆన్ చేయగలను!'
          : 'Hello! I am InnoMitra AI. Type or tap the mic to speak — I can change themes, edit & clean files, scan scam links, explain plots, switch age modes, or trigger SOS!'
      );
    }

    this.setupSpeechRecognition();
  },

  setupSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;

    this.recognition.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      const input = document.getElementById('chat-input');
      if (input) input.value = transcript;
      if (event.results[event.results.length - 1].isFinal && transcript.trim()) {
        this.sendMessage(transcript.trim(), true);
      }
    };

    this.recognition.onerror = (err) => {
      this.setListeningState(false);
      if (err.error === 'not-allowed') {
        showToast('Microphone permission denied — please allow mic access.', 'danger');
      }
    };

    this.recognition.onend = () => {
      this.setListeningState(false);
    };
  },

  toggleVoiceInput() {
    if (!this.recognition) {
      const te = AppState.lang === 'te';
      showToast(te ? 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సపోర్ట్ లేదు. Chrome/Edge వాడండి.' : 'Voice recognition not supported here. Use Chrome/Edge.', 'warning');
      return;
    }
    if (!this.isOpen) this.toggleDrawer(true);
    if (this.isListening) {
      this.recognition.stop();
      this.setListeningState(false);
    } else {
      try {
        this.recognition.lang = AppState.lang === 'te' ? 'te-IN' : 'en-IN';
        this.recognition.start();
        this.setListeningState(true);
      } catch (e) {
        this.setListeningState(false);
      }
    }
  },

  setListeningState(active) {
    this.isListening = active;
    const micBtn = document.getElementById('chat-mic-btn');
    const wave = document.getElementById('voice-listening-bar');
    const headerMic = document.getElementById('header-voice-btn');
    if (micBtn) {
      micBtn.classList.toggle('iw-btn-danger', active);
      micBtn.classList.toggle('pulse-danger-ring', active);
    }
    if (headerMic) {
      headerMic.classList.toggle('iw-badge-danger', active);
    }
    if (wave) wave.classList.toggle('hidden', !active);
  },

  toggleDrawer(forceState) {
    const drawer = document.getElementById('chat-drawer');
    if (!drawer) return;
    this.isOpen = typeof forceState === 'boolean' ? forceState : !this.isOpen;
    drawer.classList.toggle('hidden', !this.isOpen);
    if (this.isOpen) {
      setTimeout(() => {
        const inp = document.getElementById('chat-input');
        if (inp) inp.focus();
      }, 120);
    }
  },

  toggleAutoSpeak() {
    this.autoSpeak = !this.autoSpeak;
    const btn = document.getElementById('chat-speak-toggle');
    if (btn) {
      btn.innerHTML = this.autoSpeak
        ? '<i class="fa-solid fa-volume-high"></i>'
        : '<i class="fa-solid fa-volume-xmark"></i>';
    }
  },

  toggleSettings() {
    const panel = document.getElementById('chat-settings-panel');
    if (panel) panel.classList.toggle('hidden');
  },

  saveApiKey() {
    const inp = document.getElementById('ai-gemini-key-input');
    this.apiKey = inp ? inp.value.trim() : '';
    if (this.apiKey) localStorage.setItem('innowalls_gemini_key', this.apiKey);
    else localStorage.removeItem('innowalls_gemini_key');
    this.updateEngineBadge();
    showToast(this.apiKey ? 'Gemini Live AI enabled!' : 'Using Instant Offline AI Engine.', 'safe');
  },

  updateEngineBadge() {
    const badge = document.getElementById('chat-engine-badge');
    if (!badge) return;
    badge.textContent = this.apiKey ? 'Gemini Live' : 'Instant AI';
  },

  appendMessage(role, text, actionChips = []) {
    const body = document.getElementById('chat-messages');
    if (!body) return;
    const div = document.createElement('div');
    div.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'}`;

    const bubble = document.createElement('div');
    bubble.className = `${role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'} px-3.5 py-2.5 text-xs leading-relaxed max-w-[88%] whitespace-pre-wrap`;
    bubble.textContent = text;

    if (actionChips.length && role === 'ai') {
      const chipWrap = document.createElement('div');
      chipWrap.className = 'flex flex-wrap gap-1.5 mt-2';
      actionChips.forEach((chip) => {
        const b = document.createElement('button');
        b.className = 'px-2 py-1 rounded-lg text-[10px] font-bold iw-btn-ghost';
        b.textContent = chip.label;
        b.onclick = chip.onClick;
        chipWrap.appendChild(b);
      });
      bubble.appendChild(chipWrap);
    }

    div.appendChild(bubble);
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    this.history.push({ role, text });
  },

  async sendMessage(rawText, fromVoice = false) {
    const input = document.getElementById('chat-input');
    const text = (rawText !== undefined ? rawText : (input ? input.value : '')).trim();
    if (!text) return;
    if (input) input.value = '';

    this.appendMessage('user', text);

    // 1. First execute local instant intents/commands (themes, files, navigation, scans, SOS)
    const localReply = this.handleLocalIntent(text);
    if (localReply) {
      this.appendMessage('ai', localReply.text, localReply.chips || []);
      if (this.autoSpeak || fromVoice) {
        speakMessage(localReply.speakTe || localReply.text, localReply.speakEn || localReply.text);
      }
      return;
    }

    // 2. If user configured a Gemini API key, call live Gemini Interactions API
    if (this.apiKey) {
      this.appendMessage('ai', AppState.lang === 'te' ? 'ఆలోచిస్తున్నాను...' : 'Thinking...');
      const body = document.getElementById('chat-messages');
      const loadingNode = body ? body.lastChild : null;
      const cloudText = await this.callGeminiRest(text);
      if (loadingNode) loadingNode.remove();
      this.appendMessage('ai', cloudText);
      if (this.autoSpeak || fromVoice) speakMessage(cloudText, cloudText);
      return;
    }

    // 3. Smart fallback knowledge response
    const fallback = AppState.lang === 'te'
      ? 'నేను ఇన్నోమిత్ర AI. మీరు ఇవి అడగవచ్చు:\n• "డేలైట్ థీమ్ పెట్టు" లేదా "నీలం థీమ్"\n• "SBI KYC SMS నిజమా?"\n• "http://free-fire-free-diamonds.top చెక్ చేయి"\n• "పెద్దల మోడ్ ఆన్ చేయి"\n• "ఫైల్ స్కాన్ ఓపెన్ చేయి"\n• "SOS సైరన్ మోగించు"'
      : 'I can help right away! Try asking:\n• "Change theme to daylight" or "cyber purple theme"\n• "Check http://free-fire-free-diamonds.top"\n• "Open AI file studio" or "export report"\n• "Switch to elder mode"\n• "Is SBI KYC SMS real?"\n• "Show threat plots" or "trigger SOS"';
    this.appendMessage('ai', fallback);
    if (this.autoSpeak || fromVoice) speakMessage(fallback, fallback);
  },

  async callGeminiRest(userText) {
    try {
      const sys = `You are InnoMitra, a concise helpful cyber safety assistant inside InnoWalls (a bilingual Telugu + English family digital safety app for ages 10 to 70 in Andhra Pradesh). Reply clearly in ${AppState.lang === 'te' ? 'Telugu' : 'English'} in under 80 words. Current stats: Family Score ${AppState.stats.familyScore}/100, Threats Blocked ${AppState.stats.threatsBlocked}.`;
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': this.apiKey
        },
        body: JSON.stringify({
          model: 'gemini-3.8-flash',
          input: `${sys}\n\nUser: ${userText}`
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (Array.isArray(data.steps)) {
        const parts = [];
        data.steps.forEach((step) => {
          if (step.type === 'model_output' && Array.isArray(step.content)) {
            step.content.forEach((c) => { if (c.type === 'text' && c.text) parts.push(c.text); });
          }
        });
        if (parts.length) return parts.join('\n').trim();
      }
      if (Array.isArray(data.outputs) && data.outputs.length && data.outputs[data.outputs.length - 1].text) {
        return data.outputs[data.outputs.length - 1].text;
      }
      return 'Received an unexpected response format from Gemini API.';
    } catch (err) {
      return `Live Gemini error (${err.message}). Check your API key or internet — local instant commands still work offline!`;
    }
  },

  handleLocalIntent(text) {
    const t = text.toLowerCase();
    const te = AppState.lang === 'te';

    // 1. Direct URL / UPI scan inside chat
    if (/https?:\/\/\S+|upi:\/\/\S+|\.(xyz|top|click|apk|tk|site)/i.test(text)) {
      const input = document.getElementById('trust-input');
      if (input) input.value = text;
      switchWall('wall4');
      const report = runTrustAnalysis(text);
      return {
        text: te
          ? `స్కాన్ ఫలితం: ${report.score}/100 — ${report.verdictTe}\n${report.reasonsTe[0]}`
          : `Scan Result: ${report.score}/100 — ${report.verdictEn}\n${report.reasonsEn[0]}`,
        speakTe: report.voiceTe,
        speakEn: report.voiceEn
      };
    }

    // 2. Theme commands
    if (/theme|color|colour|daylight|dark mode|light mode|sapphire|heritage|high contrast|purple|forest|teal|rose|pink|థీమ్|రంగు|తెలుపు|నలుపు|నీలం/i.test(t)) {
      const res = ThemeStudio.generateFromPrompt(text);
      const name = te ? res.labelTe : res.labelEn;
      return {
        text: te
          ? `అద్భుతం! "${name}" థీమ్ అప్లై చేయబడింది. అన్ని గ్రాఫ్‌లు మరియు కార్డ్స్ కొత్త రంగులకు మారాయి.`
          : `Done! Applied "${name}" theme across the whole app and updated every live plot.`,
        chips: [{ label: te ? 'CSS ఫైల్ డౌన్‌లోడ్' : 'Open Theme CSS', onClick: () => { switchWall('studio'); AiFileStudio.loadTemplate('css'); } }]
      };
    }

    // 3. File editing / cleaning / export commands
    if (/file|exif|photo|report|export|config|css|json|clean|sanitize|ఫైల్|ఫోటో|రిపోర్ట్/i.test(t)) {
      switchWall('studio');
      if (/report|summary|రిపోర్ట్/i.test(t)) {
        AiFileStudio.loadTemplate('report');
      } else if (/css|theme/i.test(t)) {
        AiFileStudio.loadTemplate('css');
      } else {
        AiFileStudio.modifyEditorWithAI(text);
      }
      return {
        text: te
          ? 'AI ఫైల్ & థీమ్ స్టూడియో ఓపెన్ చేశాను! అక్కడ ఫోటో EXIF తొలగించవచ్చు, టెక్స్ట్/SMS ఫైల్స్ స్కాన్ చేయవచ్చు లేదా కస్టమ్ ఫైల్ డౌన్‌లోడ్ చేయవచ్చు.'
          : 'Opened AI File & Theme Studio! Upload a photo to strip EXIF metadata, scan a .txt/SMS log, or customize & download your config/CSS/report files.',
        chips: [{ label: te ? 'ఫైల్ అప్‌లోడ్' : 'Upload File', onClick: () => AiFileStudio.triggerFileUpload() }]
      };
    }

    // 4. SOS / Emergency / Siren
    if (/stop siren|silence|ఆపు|సైరన్ ఆపు/i.test(t)) {
      SosManager.silenceEmergency();
      return { text: te ? 'SOS సైరన్ ఆపబడింది.' : 'Emergency siren silenced.' };
    }
    if (/\bsos\b|emergency|help me|siren|danger|సైరన్|అత్యవసర|సహాయం/i.test(t)) {
      SosManager.triggerEmergency();
      return { text: te ? 'అత్యవసర SOS సైరన్ ప్రారంభమైంది! వాట్సాప్ & SMS 112 లింక్స్ సిద్ధంగా ఉన్నాయి.' : 'Emergency SOS triggered! Siren active with WhatsApp GPS & SMS 112 ready.' };
    }

    // 5. Fake Call
    if (/fake call|escape call|నకిలీ కాల్|ఫేక్ కాల్/i.test(t)) {
      switchWall('wall2');
      FakeCallSimulator.schedule('Mother (అమ్మ)', 5);
      return { text: te ? '5 సెకన్లలో అమ్మ నుండి నకిలీ కాల్ వస్తుంది!' : 'Scheduling a fake escape call from Mother in 5 seconds!' };
    }

    // 6. No signal mode
    if (/no signal|offline mode|సిగ్నల్ లేదు|ఆఫ్‌లైన్/i.test(t)) {
      if (!AppState.isNoSignal) SosManager.toggleNoSignalMode();
      return { text: te ? 'సిగ్నల్ లేని ప్రాంతం (ఆఫ్‌లైన్ SOS) మోడ్ ఆన్ చేయబడింది.' : 'No-Signal Offline Relay mode is now active.' };
    }

    // 7. Age Modes
    if (/elder|grand|old|senior|పెద్దల|తాత|వృద్ధుల/i.test(t)) {
      switchAgeMode('elder');
      return { text: te ? 'పెద్దల మోడ్ ఆన్ చేయబడింది — పెద్ద బటన్లు మరియు వాయిస్ అలర్ట్స్ సిద్ధం.' : 'Switched to Elder Mode with oversized buttons and voice alerts.' };
    }
    if (/kid|child|gaming mode|పిల్లల/i.test(t)) {
      switchAgeMode('kid');
      return { text: te ? 'పిల్లల మోడ్ ఆన్ చేయబడింది — గేమింగ్ స్కామ్ రక్షణ సిద్ధం.' : 'Switched to Kid Mode with Gaming Scam Shield.' };
    }
    if (/youth|teen|college|యువత/i.test(t)) {
      switchAgeMode('youth');
      return { text: te ? 'యువత మోడ్ ఆన్ చేయబడింది — యాంటీ-మార్ఫింగ్ & 1930 సహాయం సిద్ధం.' : 'Switched to Youth Mode with Anti-Morphing defense & 1930 helpline.' };
    }
    if (/parent|admin|తల్లిదండ్రుల/i.test(t)) {
      switchAgeMode('parent');
      return { text: te ? 'తల్లిదండ్రుల అడ్మిన్ మోడ్ ఆన్ చేయబడింది.' : 'Switched to Parent Admin Mode.' };
    }

    // 8. Language switch
    if (/speak telugu|switch.*telugu|in telugu|తెలుగులో/i.test(t)) {
      setLanguage('te');
      return { text: 'భాష తెలుగులోకి మార్చబడింది! నేను మీకు ఎలా సహాయం చేయగలను?' };
    }
    if (/speak english|switch.*english|in english|ఇంగ్లీష్/i.test(t)) {
      setLanguage('en');
      return { text: 'Language switched to English! How can I help protect your family?' };
    }

    // 9. Navigation & plots
    if (/firewall|traffic|block|ఫైర్‌వాల్/i.test(t)) {
      switchWall('wall1');
      return { text: te ? 'వాల్ 1 ఫైర్‌వాల్ మరియు లైవ్ ట్రాఫిక్ గ్రాఫ్ ఓపెన్ చేశాను.' : 'Opened Wall 1 Firewall with the live streaming traffic plot.' };
    }
    if (/family|dashboard|chart|plot|graph|stats|గ్రాఫ్|ప్లాట్|కుటుంబం/i.test(t)) {
      switchWall('family');
      return {
        text: te
          ? `కుటుంబ డాష్‌బోర్డ్ ఓపెన్ చేశాను! కుటుంబ స్కోర్: ${AppState.stats.familyScore}/100, బ్లాక్ చేసిన ముప్పులు: ${AppState.stats.threatsBlocked}.`
          : `Opened Family Dashboard! Overall Score: ${AppState.stats.familyScore}/100, Threats Blocked: ${AppState.stats.threatsBlocked}. All 3 live plots are updated.`
      };
    }
    if (/bank|fintech|loan|kyc|upi|బ్యాంక్|లోన్/i.test(t)) {
      if (/real|safe|fake|how|ఎలా|నిజమా/i.test(t)) {
        return {
          text: te
            ? 'అసలు బ్యాంకులు ఎప్పుడూ 10 అంకెల మొబైల్ నంబర్ నుండి KYC లింక్ పంపవు లేదా డబ్బులు రావడానికి UPI PIN అడగవు. అధికారిక TRAI హెడర్ (ఉదా: VK-SBIINB) మాత్రమే నమ్మండి.'
            : 'Real banks NEVER send KYC links from 10-digit mobile numbers or ask for your UPI PIN to receive money. Trust only official TRAI headers (e.g., VK-SBIINB).',
          chips: [{ label: te ? 'వాల్ 3 ఓపెన్ చేయి' : 'Open Fintech Wall', onClick: () => switchWall('wall3') }]
        };
      }
      switchWall('wall3');
      return { text: te ? 'వాల్ 3 బ్యాంక్ & లోన్ యాప్ రక్షణ ఓపెన్ చేశాను.' : 'Opened Wall 3 Fintech & Bank Shield.' };
    }
    if (/password|privacy|morph|1930|పాస్‌వర్డ్|గోప్యత/i.test(t)) {
      if (/1930|morph|blackmail|బ్లాక్‌మెయిల్/i.test(t)) {
        return {
          text: te
            ? 'ఫోటో మార్ఫింగ్ లేదా బ్లాక్‌మెయిల్ జరిగితే ఒక్క రూపాయి కూడా చెల్లించకండి. వెంటనే 1930 హెల్ప్‌లైన్‌కు కాల్ చేసి cybercrime.gov.in లో ఫిర్యాదు చేయండి.'
            : 'If someone blackmails you with morphed photos, NEVER pay them. Save screenshots and immediately call 1930 or report at cybercrime.gov.in.'
        };
      }
      switchWall('wall5');
      return { text: te ? 'వాల్ 5 గోప్యత మరియు పాస్‌వర్డ్ ఎంట్రోపీ గ్రాఫ్ ఓపెన్ చేశాను.' : 'Opened Wall 5 Privacy & Password Entropy Plot.' };
    }

    // 10. Quick reset
    if (/reset|రీసెట్/i.test(t)) {
      resetDemoForJudge();
      return { text: te ? 'డెమో రీసెట్ పూర్తయింది!' : 'Demo state reset for the next judge!' };
    }

    // 11. Greetings
    if (/^(hi|hello|hey|namaste|namaskaram|హలో|నమస్కారం)/i.test(t)) {
      return {
        text: te
          ? 'నమస్కారం! నేను ఇన్నోమిత్ర AI. మీ కుటుంబాన్ని సైబర్ మోసాల నుండి రక్షించడానికి సిద్ధంగా ఉన్నాను.'
          : 'Namaste! I am InnoMitra AI. Ask me to change themes, scan links, clean files, explain plots, or switch modes!'
      };
    }

    return null;
  }
};
