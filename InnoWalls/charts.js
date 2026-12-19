/**
 * InnoWalls 2.0 - Zero-Dependency Interactive Canvas Charting Engine
 * - Retina (HiDPI) crisp rendering
 * - Automatically adapts to any active theme or AI-generated CSS palette
 * - Hover tooltips across bars, points, and donut slices
 * - 100% offline capable
 */

const InnoCharts = {
  tooltipEl: null,
  liveTimer: null,
  hitBoxes: {},

  getVar(name, fallback) {
    const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return val || fallback;
  },

  ensureTooltip() {
    if (!this.tooltipEl) {
      this.tooltipEl = document.createElement('div');
      this.tooltipEl.className = 'chart-tooltip';
      document.body.appendChild(this.tooltipEl);
    }
    return this.tooltipEl;
  },

  hideTooltip() {
    if (this.tooltipEl) this.tooltipEl.classList.remove('visible');
  },

  showTooltip(x, y, html) {
    const el = this.ensureTooltip();
    el.innerHTML = html;
    const pad = 14;
    const left = Math.min(window.innerWidth - 190, Math.max(8, x + pad));
    const top = Math.max(8, y - 42);
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    el.classList.add('visible');
  },

  prepCanvas(id, height = 220) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const parent = canvas.parentElement;
    const width = Math.max(240, (parent ? parent.clientWidth : 400));
    if (width === 0) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (!canvas.dataset.tooltipBound) {
      canvas.dataset.tooltipBound = '1';
      canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const boxes = this.hitBoxes[id] || [];
        let found = null;
        for (const b of boxes) {
          if (b.type === 'arc') {
            const dx = mx - b.cx;
            const dy = my - b.cy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist >= b.rIn && dist <= b.rOut) {
              let ang = Math.atan2(dy, dx);
              if (ang < -Math.PI / 2) ang += Math.PI * 2;
              if (ang >= b.start && ang <= b.end) {
                found = b;
                break;
              }
            }
          } else if (mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h) {
            found = b;
            break;
          }
        }
        if (found) {
          this.showTooltip(e.clientX, e.clientY, found.label);
        } else {
          this.hideTooltip();
        }
      });
      canvas.addEventListener('mouseleave', () => this.hideTooltip());
    }

    this.hitBoxes[id] = [];
    return { ctx, width, height };
  },

  roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  },

  drawHorizontalBars(id, items, options = {}) {
    const h = options.height || Math.max(180, items.length * 42 + 30);
    const prep = this.prepCanvas(id, h);
    if (!prep) return;
    const { ctx, width } = prep;

    const textColor = this.getVar('--text-primary', '#f8fafc');
    const labelColor = this.getVar('--chart-label', '#94a3b8');
    const gridColor = this.getVar('--chart-grid', 'rgba(148,163,184,0.14)');
    const maxVal = options.maxVal || Math.max(10, ...items.map((i) => Math.abs(i.value)));
    const suffix = options.suffix || '';
    const leftPad = options.leftPad || Math.min(148, width * 0.36);
    const rightPad = 56;
    const topPad = 18;
    const plotW = Math.max(80, width - leftPad - rightPad);
    const rowH = (h - topPad - 12) / Math.max(1, items.length);

    // Subtle vertical grid lines
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const gx = leftPad + (plotW * g) / 4;
      ctx.beginPath();
      ctx.moveTo(gx, topPad - 4);
      ctx.lineTo(gx, h - 14);
      ctx.stroke();
    }

    ctx.font = '600 11px Inter, Noto Sans Telugu, sans-serif';
    items.forEach((item, idx) => {
      const cy = topPad + idx * rowH + rowH / 2;
      const barH = Math.min(20, rowH * 0.56);
      const y = cy - barH / 2;
      const ratio = Math.min(1, Math.max(0.02, Math.abs(item.value) / maxVal));
      const bw = plotW * ratio;

      // Track
      ctx.fillStyle = gridColor;
      this.roundRect(ctx, leftPad, y, plotW, barH, 6);
      ctx.fill();

      // Bar fill
      ctx.fillStyle = item.color;
      this.roundRect(ctx, leftPad, y, bw, barH, 6);
      ctx.fill();

      // Left label
      ctx.fillStyle = labelColor;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      const lbl = item.label.length > 20 ? item.label.slice(0, 19) + '…' : item.label;
      ctx.fillText(lbl, leftPad - 10, cy);

      // Right value
      ctx.fillStyle = textColor;
      ctx.textAlign = 'left';
      ctx.font = '700 11px Inter, sans-serif';
      ctx.fillText(`${item.display !== undefined ? item.display : item.value}${suffix}`, leftPad + plotW + 8, cy);
      ctx.font = '600 11px Inter, Noto Sans Telugu, sans-serif';

      this.hitBoxes[id].push({
        x: leftPad,
        y: y - 4,
        w: plotW,
        h: barH + 8,
        label: `${item.label}: <strong>${item.display !== undefined ? item.display : item.value}${suffix}</strong>${item.note ? `<br><span style="opacity:0.8">${item.note}</span>` : ''}`
      });
    });
  },

  drawVerticalBars(id, items, options = {}) {
    const h = options.height || 220;
    const prep = this.prepCanvas(id, h);
    if (!prep) return;
    const { ctx, width } = prep;

    const textColor = this.getVar('--text-primary', '#f8fafc');
    const labelColor = this.getVar('--chart-label', '#94a3b8');
    const gridColor = this.getVar('--chart-grid', 'rgba(148,163,184,0.14)');
    const maxVal = options.maxVal || Math.max(5, ...items.map((i) => i.value));
    const padL = 38;
    const padR = 14;
    const padT = 22;
    const padB = 34;
    const plotW = width - padL - padR;
    const plotH = h - padT - padB;

    // Horizontal grid
    ctx.strokeStyle = gridColor;
    ctx.fillStyle = labelColor;
    ctx.font = '500 10px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let g = 0; g <= 4; g++) {
      const val = Math.round((maxVal * g) / 4);
      const y = padT + plotH - (plotH * g) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      ctx.fillText(String(val), padL - 6, y);
    }

    const slot = plotW / Math.max(1, items.length);
    const barW = Math.min(44, slot * 0.56);

    items.forEach((item, i) => {
      const x = padL + i * slot + (slot - barW) / 2;
      const ratio = Math.min(1, Math.max(0, item.value / maxVal));
      const bh = Math.max(item.value > 0 ? 4 : 0, plotH * ratio);
      const y = padT + plotH - bh;

      ctx.fillStyle = item.color;
      this.roundRect(ctx, x, y, barW, bh, 6);
      ctx.fill();

      // Value above bar
      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.font = '700 11px Inter, sans-serif';
      ctx.fillText(`${item.value}${options.suffix || ''}`, x + barW / 2, Math.max(10, y - 9));

      // Label below bar
      ctx.fillStyle = labelColor;
      ctx.font = '600 10px Inter, Noto Sans Telugu, sans-serif';
      const lbl = item.label.length > 12 ? item.label.slice(0, 11) + '…' : item.label;
      ctx.fillText(lbl, x + barW / 2, h - 14);

      this.hitBoxes[id].push({
        x: x - 4,
        y: padT,
        w: barW + 8,
        h: plotH,
        label: `${item.label}: <strong>${item.value}${options.suffix || ''}</strong>`
      });
    });
  },

  drawAreaLines(id, labels, series, options = {}) {
    const h = options.height || 225;
    const prep = this.prepCanvas(id, h);
    if (!prep) return;
    const { ctx, width } = prep;

    const labelColor = this.getVar('--chart-label', '#94a3b8');
    const gridColor = this.getVar('--chart-grid', 'rgba(148,163,184,0.14)');
    const allVals = series.flatMap((s) => s.data);
    const maxVal = options.maxVal || Math.max(10, Math.ceil(Math.max(...allVals, 1) * 1.18));
    const padL = 36;
    const padR = 16;
    const padT = 26;
    const padB = 30;
    const plotW = width - padL - padR;
    const plotH = h - padT - padB;

    // Grid
    ctx.strokeStyle = gridColor;
    ctx.fillStyle = labelColor;
    ctx.font = '500 10px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let g = 0; g <= 4; g++) {
      const y = padT + plotH - (plotH * g) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      ctx.fillText(String(Math.round((maxVal * g) / 4)), padL - 6, y);
    }

    // Legend
    let lx = padL;
    ctx.font = '600 10px Inter, Noto Sans Telugu, sans-serif';
    ctx.textAlign = 'left';
    series.forEach((s) => {
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(lx + 4, 10, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = labelColor;
      ctx.fillText(s.name, lx + 12, 10);
      lx += ctx.measureText(s.name).width + 28;
    });

    const stepX = labels.length > 1 ? plotW / (labels.length - 1) : plotW;

    // X Labels
    ctx.fillStyle = labelColor;
    ctx.textAlign = 'center';
    const skip = Math.max(1, Math.ceil(labels.length / 8));
    labels.forEach((lbl, idx) => {
      if (idx % skip !== 0 && idx !== labels.length - 1) return;
      const x = padL + idx * stepX;
      ctx.fillText(lbl, x, h - 12);
    });

    // Draw each series
    series.forEach((s) => {
      const pts = s.data.map((v, i) => ({
        x: padL + i * stepX,
        y: padT + plotH - (Math.min(maxVal, Math.max(0, v)) / maxVal) * plotH,
        v
      }));

      // Area fill
      ctx.beginPath();
      pts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.lineTo(pts[pts.length - 1].x, padT + plotH);
      ctx.lineTo(pts[0].x, padT + plotH);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
      grad.addColorStop(0, this.hexToRgba(s.color, 0.28));
      grad.addColorStop(1, this.hexToRgba(s.color, 0.02));
      ctx.fillStyle = grad;
      ctx.fill();

      // Stroke
      ctx.beginPath();
      pts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2.5;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Dots & tooltip hitboxes
      pts.forEach((p, i) => {
        if (pts.length <= 16) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.fill();
        }
        this.hitBoxes[id].push({
          x: p.x - 10,
          y: p.y - 10,
          w: 20,
          h: 20,
          label: `${labels[i]} · ${s.name}: <strong>${p.v}</strong>`
        });
      });
    });
  },

  drawDonut(id, segments, options = {}) {
    const h = options.height || 225;
    const prep = this.prepCanvas(id, h);
    if (!prep) return;
    const { ctx, width } = prep;

    const textColor = this.getVar('--text-primary', '#f8fafc');
    const labelColor = this.getVar('--chart-label', '#94a3b8');
    const total = Math.max(1, segments.reduce((a, b) => a + b.value, 0));

    const compact = width < 360;
    const rOut = compact ? Math.min(62, h * 0.34) : Math.min(72, h * 0.36);
    const rIn = rOut * 0.58;
    const cx = compact ? width / 2 : Math.min(width * 0.32, 118);
    const cy = compact ? rOut + 18 : h / 2;

    let angle = -Math.PI / 2;
    segments.forEach((seg) => {
      const slice = (seg.value / total) * Math.PI * 2;
      if (slice <= 0) return;
      ctx.beginPath();
      ctx.arc(cx, cy, rOut, angle, angle + slice - 0.02);
      ctx.arc(cx, cy, rIn, angle + slice - 0.02, angle, true);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();

      const pct = Math.round((seg.value / total) * 100);
      this.hitBoxes[id].push({
        type: 'arc',
        cx,
        cy,
        rIn,
        rOut,
        start: angle,
        end: angle + slice,
        label: `${seg.label}: <strong>${seg.value} (${pct}%)</strong>`
      });
      angle += slice;
    });

    // Center total
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 22px Inter, sans-serif';
    ctx.fillText(String(total), cx, cy - 6);
    ctx.fillStyle = labelColor;
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillText(options.centerLabel || 'EVENTS', cx, cy + 13);

    // Legend
    ctx.textAlign = 'left';
    ctx.font = '600 11px Inter, Noto Sans Telugu, sans-serif';
    if (!compact) {
      const lx = cx + rOut + 24;
      const startY = Math.max(24, cy - (segments.length * 24) / 2);
      segments.forEach((seg, i) => {
        const ly = startY + i * 24;
        ctx.fillStyle = seg.color;
        this.roundRect(ctx, lx, ly - 5, 10, 10, 3);
        ctx.fill();
        ctx.fillStyle = textColor;
        const pct = Math.round((seg.value / total) * 100);
        ctx.fillText(`${seg.label} (${pct}%)`, lx + 16, ly);
      });
    } else {
      let lx = 12;
      let ly = cy + rOut + 22;
      segments.forEach((seg) => {
        const txt = `${seg.label}: ${seg.value}`;
        const tw = ctx.measureText(txt).width + 24;
        if (lx + tw > width - 8) {
          lx = 12;
          ly += 18;
        }
        ctx.fillStyle = seg.color;
        ctx.fillRect(lx, ly - 4, 8, 8);
        ctx.fillStyle = textColor;
        ctx.fillText(txt, lx + 12, ly);
        lx += tw;
      });
    }
  },

  hexToRgba(hex, alpha) {
    if (!hex || !hex.startsWith('#')) return `rgba(16,185,129,${alpha})`;
    const clean = hex.replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    const num = parseInt(full, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  },

  // ================= APP-SPECIFIC PLOT RENDERERS =================

  renderAll() {
    if (typeof AppState === 'undefined') return;
    const safe = this.getVar('--color-safe', '#10b981');
    const danger = this.getVar('--color-danger', '#ef4444');
    const warning = this.getVar('--color-warning', '#f59e0b');
    const accent = this.getVar('--accent', '#10b981');
    const te = AppState.lang === 'te';

    // 1. Trust Factor Breakdown (Wall 4)
    if (AppState.lastTrustFactors && AppState.lastTrustFactors.length) {
      this.drawHorizontalBars(
        'chart-trust-factors',
        AppState.lastTrustFactors.map((f) => ({
          label: te ? f.labelTe : f.labelEn,
          value: f.points,
          display: f.points > 0 ? `+${f.points}` : `${f.points}`,
          color: f.kind === 'safe' ? safe : f.kind === 'danger' ? danger : warning,
          note: te ? f.noteTe : f.noteEn
        })),
        { maxVal: 60, leftPad: 132, height: Math.max(165, AppState.lastTrustFactors.length * 40 + 20) }
      );
    }

    // 2. Firewall Live Streaming Traffic (Wall 1)
    this.drawAreaLines(
      'chart-firewall-live',
      AppState.telemetry.labels,
      [
        { name: te ? 'సురక్షిత ప్యాకెట్లు' : 'Allowed', color: safe, data: AppState.telemetry.allowed },
        { name: te ? 'బ్లాక్ చేసినవి' : 'Blocked', color: danger, data: AppState.telemetry.blocked }
      ],
      { height: 220 }
    );

    // 3. Safety Readiness Plot (Wall 2)
    this.drawVerticalBars(
      'chart-safety-readiness',
      [
        { label: te ? 'SOS సైరన్' : 'SOS Siren', value: 100, color: safe },
        { label: te ? 'GPS లాక్' : 'GPS Lock', value: SosManager.hasRealGps ? 98 : 82, color: SosManager.hasRealGps ? safe : warning },
        { label: te ? 'SMS 112' : 'SMS 112', value: AppState.isNoSignal ? 100 : 94, color: accent },
        { label: te ? 'ఫేక్ కాల్' : 'Fake Call', value: 96, color: safe },
        { label: te ? 'ఆఫ్‌లైన్ క్యూ' : 'Mesh Queue', value: Math.min(100, 60 + AppState.offlineQueue.length * 10), color: warning }
      ],
      { maxVal: 100, suffix: '%', height: 215 }
    );

    // 4. Fintech Scam Risk Breakdown (Wall 3)
    const f = AppState.fintechMetrics;
    this.drawVerticalBars(
      'chart-fintech-risk',
      [
        { label: te ? 'అధికారిక బ్యాంక్' : 'TRAI Safe', value: f.safeHeaders, color: safe },
        { label: te ? 'నకిలీ SMS' : 'Fake Bank', value: f.fakeBanks, color: danger },
        { label: te ? 'అక్రమ లోన్' : 'Loan Traps', value: f.illegalLoans, color: danger },
        { label: te ? 'RBI ఆమోదం' : 'RBI NBFC', value: f.approvedLoans, color: safe },
        { label: te ? 'అనుమానం' : 'Unverified', value: f.unverified, color: warning }
      ],
      { height: 215 }
    );

    // 5. Password Entropy Comparison Plot (Wall 5)
    const ent = AppState.lastPasswordEntropy || 0;
    const entColor = ent >= 70 ? safe : ent >= 42 ? warning : danger;
    this.drawHorizontalBars(
      'chart-password-entropy',
      [
        { label: te ? 'మీ పాస్‌వర్డ్' : 'Your Password', value: Math.round(ent), color: entColor, note: te ? 'ప్రస్తుత బలం' : 'Current input strength' },
        { label: te ? 'బలహీన స్థాయి' : 'Weak Baseline', value: 28, color: danger },
        { label: te ? 'మధ్యస్థ స్థాయి' : 'Moderate', value: 52, color: warning },
        { label: te ? 'బలమైన స్థాయి' : 'Strong Safe', value: 75, color: safe },
        { label: te ? 'బ్యాంక్ స్థాయి' : 'Bank Grade', value: 96, color: accent }
      ],
      { maxVal: 110, suffix: ' bits', leftPad: 118, height: 215 }
    );

    // 6. AI File Scanner Breakdown Plot (AI Studio)
    if (AppState.lastFileReport && AppState.lastFileReport.metrics) {
      const m = AppState.lastFileReport.metrics;
      this.drawVerticalBars(
        'chart-file-scan',
        [
          { label: te ? 'శుభ్రమైనవి' : 'Clean Items', value: m.clean, color: safe },
          { label: te ? 'ప్రమాద లింక్' : 'Scam Links', value: m.links, color: danger },
          { label: te ? 'ఫోన్/OTP' : 'Phone/OTP', value: m.phones, color: warning },
          { label: te ? 'రహస్య డేటా' : 'Secrets', value: m.secrets, color: danger },
          { label: te ? 'మెటాడేటా' : 'Metadata', value: m.metadata, color: accent }
        ],
        { height: 210 }
      );
    }

    // 7. Family Dashboard Plots
    this.drawAreaLines(
      'chart-family-weekly',
      te ? ['సోమ', 'మంగళ', 'బుధ', 'గురు', 'శుక్ర', 'శని', 'ఆది'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      [
        { name: te ? 'సురక్షిత స్కాన్‌లు' : 'Safe Scans', color: safe, data: AppState.weekly.safe },
        { name: te ? 'బ్లాక్ చేసిన మోసాలు' : 'Threats Blocked', color: danger, data: AppState.weekly.blocked }
      ],
      { height: 225 }
    );

    const cat = AppState.threatCategories;
    this.drawDonut(
      'chart-family-donut',
      [
        { label: te ? 'ఫిషింగ్ లింక్స్' : 'Phishing', value: cat.phishing, color: danger },
        { label: te ? 'నకిలీ బ్యాంక్/KYC' : 'Fake KYC', value: cat.kyc, color: warning },
        { label: te ? 'గేమింగ్ స్కామ్' : 'Gaming', value: cat.gaming, color: '#f97316' },
        { label: te ? 'లోన్ యాప్స్' : 'Loan Apps', value: cat.loans, color: '#a855f7' },
        { label: te ? 'సురక్షితమైనవి' : 'Safe Verified', value: cat.safe, color: safe }
      ],
      { height: 225, centerLabel: te ? 'మొత్తం' : 'TOTAL' }
    );

    this.drawHorizontalBars(
      'chart-family-members',
      AppState.familyMembers.map((m) => ({
        label: `${m.avatar} ${m.name} (${m.age})`,
        value: m.score,
        color: m.score >= 90 ? safe : m.score >= 70 ? warning : danger,
        note: te ? m.threatTe : m.threatEn
      })),
      { maxVal: 100, suffix: '%', leftPad: 132, height: 205 }
    );
  },

  startLiveTelemetry() {
    if (this.liveTimer) clearInterval(this.liveTimer);
    this.liveTimer = setInterval(() => {
      if (typeof AppState === 'undefined') return;
      const now = new Date();
      const stamp = `${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      const allowedVal = 18 + Math.floor(Math.random() * 14);
      const blockedVal = AppState.pendingBlockedSpike > 0
        ? AppState.pendingBlockedSpike
        : (Math.random() > 0.72 ? 2 + Math.floor(Math.random() * 3) : Math.floor(Math.random() * 2));
      AppState.pendingBlockedSpike = 0;

      AppState.telemetry.labels.push(stamp);
      AppState.telemetry.allowed.push(allowedVal);
      AppState.telemetry.blocked.push(blockedVal);
      if (AppState.telemetry.labels.length > 12) {
        AppState.telemetry.labels.shift();
        AppState.telemetry.allowed.shift();
        AppState.telemetry.blocked.shift();
      }
      if (AppState.activeWall === 'wall1') {
        const safe = this.getVar('--color-safe', '#10b981');
        const danger = this.getVar('--color-danger', '#ef4444');
        const te = AppState.lang === 'te';
        this.drawAreaLines(
          'chart-firewall-live',
          AppState.telemetry.labels,
          [
            { name: te ? 'సురక్షిత ప్యాకెట్లు' : 'Allowed', color: safe, data: AppState.telemetry.allowed },
            { name: te ? 'బ్లాక్ చేసినవి' : 'Blocked', color: danger, data: AppState.telemetry.blocked }
          ],
          { height: 220 }
        );
      }
    }, 2400);
  }
};

window.addEventListener('resize', () => {
  InnoCharts.renderAll();
});
