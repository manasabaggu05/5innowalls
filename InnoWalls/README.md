# InnoWalls 2.0 (ఇన్నో వాల్స్)
### India's First Vernacular AI Digital Trust & Family Safety App (Telugu + English)

Designed to protect over 1 crore smartphone-using households across Andhra Pradesh.

## What's New in 2.0
1. **Live Working Plots Everywhere (`charts.js`)** — Zero-dependency HiDPI HTML5 Canvas charts with hover tooltips that automatically adapt to any theme and update in real time:
   - Wall 4 Trust Factor Breakdown Plot
   - Wall 1 Firewall Streaming Live Traffic Plot
   - Wall 2 Safety Readiness & Signal Plot
   - Wall 3 Fintech Fraud Verification Plot
   - Wall 5 Password Entropy Benchmark Plot
   - AI Studio File Inspection Breakdown Plot
   - Family Dashboard Weekly Trend Area Plot, Threat Category Donut Plot, and Household Member Score Plot
2. **AI Theme Studio (`ai-engine.js`)** — Switch between 5 trust-safe themes (*Trust Navy*, *Daylight Clean*, *Royal Sapphire*, *Warm Heritage*, *High Contrast*) or generate custom themes with natural language in Telugu or English (including hex codes & elder font scaling).
3. **AI File Inspector, Cleaner & Editor Studio (`ai-engine.js`)**:
   - Upload real **photos** to genuinely strip EXIF GPS/device metadata via HTML5 `<canvas>` and download the safe image.
   - Upload **`.txt`/`.csv`/`.json`/`.html`/`.log`** files to detect & auto-sanitize scam links, suspicious bank SIM numbers, and leaked secrets, then download the cleaned file.
   - Live-edit & export `innowalls-config.json`, `innowalls-theme.css`, and `innowalls-safety-report.html`.
4. **Instant Chatbot & Bidirectional Voice AI (InnoMitra AI)**:
   - Floating chatbot drawer accessible from every wall.
   - Voice input (`SpeechRecognition` in `te-IN` / `en-IN`) + automatic voice output (`speechSynthesis`).
   - Instant zero-latency commands that change themes, scan links, clean/open files, trigger/silence SOS, switch age modes, and open live plots.
   - Optional user-supplied Gemini API key setting (stored only in browser `localStorage`) for open-ended cloud replies using `POST /v1beta/interactions` (`gemini-3.8-flash`).

## Run Locally
```bash
python -m http.server 8080
```
- App: `http://localhost:8080`
- Judge Demo QR Props: `http://localhost:8080/qr-props.html`
