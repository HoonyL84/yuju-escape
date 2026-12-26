(() => {
  "use strict";
  const themes = ESCAPE_THEMES;
  const storageKey = "yuju-escape-collection-v2";
  const legacyKey = "yuju-patissier-escape-v1";

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
  if (!saved.progress) {
    saved.progress = {};
    try {
      const legacy = JSON.parse(localStorage.getItem(legacyKey));
      if (legacy && typeof legacy === "object") {
        saved.progress.patissier = {
          step: legacy.step || 0,
          solved: legacy.solved === true,
          done: legacy.baked === true,
          started: legacy.started === true,
          rewardNote: typeof legacy.rewardNote === "string" ? legacy.rewardNote : "",
        };
        if (typeof legacy.muted === "boolean") saved.muted = legacy.muted;
      }
    } catch {}
  }

  const app = {
    themeId: themes.some(t => t.id === saved.themeId) ? saved.themeId : themes[0].id,
    muted: saved.muted === true,
    progress: saved.progress && typeof saved.progress === "object" ? saved.progress : {},
  };

  function currentTheme() {
    return themes.find(t => t.id === app.themeId) || themes[0];
  }
  function getProgress(theme) {
    const raw = app.progress[theme.id] || {};
    const max = theme.missions.length;
    return {
      step: Number.isInteger(raw.step) && raw.step >= 0 && raw.step <= max ? raw.step : 0,
      solved: raw.solved === true,
      done: raw.done === true,
      started: raw.started === true,
      rewardNote: typeof raw.rewardNote === "string" ? raw.rewardNote : "",
    };
  }
  function saveProgress(theme, next) {
    app.progress[theme.id] = next;
    try { localStorage.setItem(storageKey, JSON.stringify(app)); } catch {}
  }
  function saveApp() {
    try { localStorage.setItem(storageKey, JSON.stringify(app)); } catch {}
  }

  const screen = document.querySelector("#screen");
  const settings = document.querySelector("#settings");
  const home = document.querySelector("#home");
  const themeSelect = document.querySelector("#theme-select");
  const soundBtn = document.querySelector("#sound");
  const dialog = document.querySelector("#parent-dialog");
  const brandMark = document.querySelector("#brand-mark");
  const brandTitle = document.querySelector("#brand-title");
  const brandSub = document.querySelector("#brand-sub");

  const icons = {
    // Patissier
    apron: '<path d="M52 24h36v14l14 14v40H38V52l14-14z" fill="#ff9cc2"/><path d="M54 24q16-12 32 0" fill="none" stroke="#ffd166" stroke-width="4"/><rect x="55" y="60" width="30" height="18" rx="4" fill="#fff8ee"/>',
    eggs: '<path d="M26 60h88q-8 30-44 30T26 60z" fill="#7ce6c2"/><ellipse cx="52" cy="50" rx="11" ry="15" fill="#fff8ee"/><ellipse cx="70" cy="46" rx="11" ry="15" fill="#ffe294"/><ellipse cx="88" cy="50" rx="11" ry="15" fill="#fff8ee"/>',
    cookie: '<circle cx="70" cy="56" r="30" fill="#e8a75c"/><circle cx="58" cy="46" r="4" fill="#4a2819"/><circle cx="78" cy="44" r="3.5" fill="#4a2819"/><circle cx="64" cy="64" r="4" fill="#4a2819"/><circle cx="82" cy="62" r="4" fill="#4a2819"/><circle cx="70" cy="54" r="3" fill="#4a2819"/>',
    dial: '<circle cx="70" cy="56" r="30" fill="#fff8ee"/><circle cx="70" cy="56" r="21" fill="#ffd166"/><path d="M70 56l14-14" stroke="#231624" stroke-width="5"/><circle cx="70" cy="56" r="5" fill="#ff7aa8"/>',
    syrup: '<rect x="50" y="34" width="40" height="54" rx="10" fill="#ff7aa8"/><rect x="59" y="20" width="22" height="14" rx="4" fill="#ffd166"/><rect x="56" y="50" width="28" height="22" rx="4" fill="#fff8ee"/>',
    mirror: '<ellipse cx="70" cy="56" rx="28" ry="34" fill="#9de8f5" stroke="#ffd166" stroke-width="6"/><path d="M56 38l16-10M54 56l26-16" stroke="#fff8ee" stroke-width="3.5"/>',
    clock: '<circle cx="70" cy="56" r="30" fill="#fff8ee" stroke="#ffd166" stroke-width="6"/><path d="M70 56V38M70 56l14 8" stroke="#231624" stroke-width="4.5"/><circle cx="70" cy="56" r="4" fill="#ff7aa8"/>',
    cipher: '<rect x="30" y="42" width="80" height="46" rx="9" fill="#ffd166"/><path d="M48 42V32a22 22 0 0 1 44 0v10" fill="none" stroke="#fff8ee" stroke-width="7"/><rect x="44" y="56" width="14" height="18" rx="3" fill="#231624"/><rect x="63" y="56" width="14" height="18" rx="3" fill="#231624"/><rect x="82" y="56" width="14" height="18" rx="3" fill="#231624"/>',
    milk: '<path d="M48 36l10-16h24l10 16v52H48z" fill="#fff8ee"/><path d="M48 36h44M58 20v16" fill="none"/><rect x="54" y="50" width="32" height="24" rx="4" fill="#7ce6c2"/>',
    macaron: '<ellipse cx="70" cy="40" rx="32" ry="13" fill="#ff9cc2"/><rect x="38" y="47" width="64" height="14" rx="6" fill="#fff8ee"/><ellipse cx="70" cy="68" rx="32" ry="13" fill="#ff7aa8"/>',
    scale: '<path d="M70 24v60M44 84h52M36 38h68" stroke="#ffd166" stroke-width="5"/><path d="M36 38l-10 22h20zM104 38l-10 22h20z" fill="#7ce6c2"/>',
    lemon: '<ellipse cx="70" cy="58" rx="30" ry="22" fill="#ffd166"/><path d="M38 58l-6-4m70 4l6-4" stroke="#ffd166" stroke-width="5"/><path d="M70 36c6-12 18-12 20-4-6 8-14 8-20 4z" fill="#7ce6c2"/>',
    oven: '<rect x="28" y="26" width="84" height="62" rx="8" fill="#ffd166"/><rect x="38" y="42" width="64" height="36" rx="4" fill="#4d2638"/><circle cx="44" cy="34" r="3.5" fill="#231624"/><circle cx="58" cy="34" r="3.5" fill="#231624"/><circle cx="94" cy="34" r="3.5" fill="#ff7aa8"/>',
    sweet: '<path d="M70 22l12 24 26 4-19 18 5 26-24-13-24 13 5-26-19-18 26-4z" fill="#ff7aa8"/><circle cx="70" cy="56" r="10" fill="#ffd166"/>',
    lock: '<rect x="38" y="46" width="64" height="44" rx="10" fill="#ffd166"/><path d="M52 46V35a18 18 0 0 1 36 0v11" fill="none" stroke="#fff8ee" stroke-width="7"/><circle cx="70" cy="66" r="6" fill="#231624"/><path d="M70 72v9" stroke="#231624" stroke-width="4"/>',
    cake: '<rect x="32" y="56" width="76" height="32" rx="8" fill="#ff9cc2"/><path d="M32 56q10 12 19 0t19 0 19 0 19 0v10H32z" fill="#fff8ee"/><rect x="44" y="38" width="52" height="20" rx="6" fill="#ffd166"/><rect x="67" y="22" width="6" height="16" fill="#7ce6c2"/><path d="M70 12q7 8 0 12-7-4 0-12z" fill="#ff7aa8"/>',
    // Vet
    clipboard: '<rect x="38" y="24" width="64" height="68" rx="8" fill="#fff8ee"/><rect x="54" y="16" width="32" height="16" rx="5" fill="#ffd166"/><path d="M50 48h40M50 62h40M50 76h26" stroke="#ff7f7f" stroke-width="4"/>',
    queue: '<circle cx="40" cy="54" r="14" fill="#fff8ee"/><circle cx="70" cy="48" r="16" fill="#ffd166"/><circle cx="100" cy="56" r="12" fill="#ff9cc2"/><path d="M28 82h84" stroke="#78edc4" stroke-width="5"/>',
    potionBottle: '<path d="M56 20h28v18l18 28a14 14 0 0 1-12 22H50a14 14 0 0 1-12-22l18-28z" fill="#5cb8ff"/><rect x="52" y="14" width="36" height="10" rx="4" fill="#ffd166"/><path d="M44 66h52" stroke="#fff8ee"/>',
    bone: '<path d="M42 54h56M42 48a10 10 0 1 1-8 10 10 10 0 1 1 8 10M98 48a10 10 0 1 0 8 10 10 10 0 1 0-8 10" fill="#fff8ee" stroke="#fff8ee" stroke-width="10"/>',
    doorNum: '<rect x="40" y="20" width="60" height="72" rx="6" fill="#ffd166"/><rect x="48" y="28" width="44" height="56" rx="4" fill="#245750"/><circle cx="82" cy="56" r="5" fill="#ffd166"/><rect x="58" y="38" width="24" height="14" rx="3" fill="#fff8ee"/>',
    memo: '<rect x="34" y="22" width="72" height="68" rx="7" fill="#ffe294"/><path d="M46 44h48M46 58h36M46 72h42" stroke="#245750" stroke-width="4"/>',
    heartPaw: '<circle cx="52" cy="40" r="8" fill="#ff9cc2"/><circle cx="70" cy="34" r="8" fill="#ff9cc2"/><circle cx="88" cy="40" r="8" fill="#ff9cc2"/><ellipse cx="70" cy="64" rx="22" ry="18" fill="#ff7f7f"/>',
    bandage: '<rect x="30" y="42" width="80" height="28" rx="12" transform="rotate(-18 70 56)" fill="#ffd166"/><rect x="56" y="42" width="28" height="28" rx="4" transform="rotate(-18 70 56)" fill="#fff8ee"/>',
    dogCard: '<circle cx="70" cy="58" r="24" fill="#f3c58b"/><ellipse cx="44" cy="52" rx="10" ry="20" transform="rotate(18 44 52)" fill="#b87d46"/><ellipse cx="96" cy="52" rx="10" ry="20" transform="rotate(-18 96 52)" fill="#b87d46"/><circle cx="62" cy="54" r="3.5" fill="#132826"/><circle cx="78" cy="54" r="3.5" fill="#132826"/><ellipse cx="70" cy="64" rx="5" ry="3.5" fill="#132826"/>',
    bowl: '<path d="M28 52h84l-10 32H38z" fill="#ff7f7f"/><path d="M36 52q34-26 68 0z" fill="#f3c58b"/><ellipse cx="70" cy="52" rx="42" ry="8" fill="#fff8ee"/>',
    hospital: '<rect x="30" y="34" width="80" height="58" rx="6" fill="#fff8ee"/><rect x="60" y="64" width="20" height="28" fill="#78edc4"/><rect x="64" y="42" width="12" height="22" rx="2" fill="#ff7f7f"/><rect x="59" y="47" width="22" height="12" rx="2" fill="#ff7f7f"/>',
    catCard: '<polygon points="44,44 54,22 66,44" fill="#ffd166"/><polygon points="74,44 86,22 96,44" fill="#ffd166"/><circle cx="70" cy="58" r="24" fill="#ffd166"/><circle cx="62" cy="54" r="3.5" fill="#132826"/><circle cx="78" cy="54" r="3.5" fill="#132826"/><path d="M66 64h8l-4 5z" fill="#ff7f7f"/>',
    medal: '<path d="M52 16l18 32 18-32" fill="none" stroke="#ff7f7f" stroke-width="10"/><circle cx="70" cy="64" r="26" fill="#ffd166"/><path d="M70 46l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#fff8ee"/>',
    // Magic
    scroll: '<rect x="34" y="28" width="72" height="56" rx="10" fill="#ffe294"/><rect x="26" y="24" width="14" height="64" rx="7" fill="#b88cff"/><rect x="100" y="24" width="14" height="64" rx="7" fill="#b88cff"/><path d="M48 46h44M48 60h44M48 72h28" stroke="#3a2f87" stroke-width="4"/>',
    letter: '<rect x="26" y="34" width="88" height="54" rx="7" fill="#fff8ee"/><path d="M28 40l42 28 42-28" fill="none" stroke="#b88cff" stroke-width="4"/><circle cx="70" cy="66" r="7" fill="#ffd166"/>',
    potion: '<path d="M56 22h28v16l20 30a14 14 0 0 1-12 22H48a14 14 0 0 1-12-22l20-30z" fill="#b88cff"/><rect x="52" y="16" width="36" height="9" rx="4" fill="#ffd166"/><circle cx="62" cy="70" r="5" fill="#fff8ee"/><circle cx="78" cy="62" r="4" fill="#7be8d8"/>',
    books: '<rect x="28" y="30" width="22" height="58" rx="4" fill="#ff7aa8"/><rect x="52" y="24" width="22" height="64" rx="4" fill="#ffd166"/><rect x="76" y="32" width="24" height="56" rx="4" fill="#7be8d8"/>',
    candle: '<rect x="58" y="42" width="24" height="48" rx="5" fill="#fff8ee"/><path d="M70 16q14 16 0 26-14-10 0-26z" fill="#ffd166"/><ellipse cx="70" cy="88" rx="22" ry="6" fill="#b88cff"/>',
    owl: '<ellipse cx="70" cy="60" rx="24" ry="28" fill="#d9c6b0"/><circle cx="60" cy="48" r="8" fill="#fff8ee"/><circle cx="80" cy="48" r="8" fill="#fff8ee"/><circle cx="60" cy="48" r="4" fill="#141633"/><circle cx="80" cy="48" r="4" fill="#141633"/><polygon points="65,56 75,56 70,64" fill="#ffd166"/>',
    stairs: '<path d="M26 86h22V68h22V50h22V32h22v54z" fill="#ffd166"/>',
    sunWord: '<circle cx="70" cy="56" r="20" fill="#ffd166"/><path d="M70 18v12M70 82v12M32 56h12M96 56h12M43 29l9 9M88 74l9 9M43 83l9-9M88 38l9-9" stroke="#ffd166" stroke-width="5"/>',
    wizardChat: '<rect x="26" y="28" width="60" height="36" rx="10" fill="#fff8ee"/><rect x="54" y="54" width="60" height="34" rx="10" fill="#7be8d8"/>',
    candyJar: '<rect x="44" y="34" width="52" height="54" rx="12" fill="#b88cff"/><rect x="48" y="22" width="44" height="14" rx="5" fill="#ffd166"/><circle cx="60" cy="60" r="6" fill="#ff7aa8"/><circle cx="78" cy="54" r="6" fill="#ffd166"/><circle cx="70" cy="72" r="6" fill="#7be8d8"/>',
    bookWord: '<rect x="34" y="24" width="72" height="64" rx="7" fill="#ffd166"/><rect x="44" y="24" width="12" height="64" fill="#b88cff"/><rect x="64" y="40" width="32" height="12" rx="3" fill="#fff8ee"/>',
    magicBook: '<rect x="30" y="22" width="80" height="68" rx="8" fill="#ffd166"/><rect x="40" y="22" width="12" height="68" fill="#7062d9"/><path d="M76 38l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#fff8ee"/>',
    // Ocean
    coral: '<rect x="58" y="30" width="18" height="60" rx="9" fill="#ff7fa8"/><rect x="36" y="48" width="16" height="42" rx="8" fill="#ff9f80"/><rect x="82" y="42" width="16" height="48" rx="8" fill="#ff7fa8"/>',
    shell: '<path d="M26 70a44 38 0 0 1 88 0z" fill="#ff9cc2"/><ellipse cx="70" cy="70" rx="44" ry="12" fill="#ffd1e2"/><circle cx="70" cy="58" r="14" fill="#fffdf7"/>',
    seaweed: '<path d="M46 88q-18-24 0-48t0-24M70 88q18-24 0-48t0-24M94 88q-18-24 0-48t0-24" fill="none" stroke="#3fd1ab" stroke-width="10"/>',
    starfish: '<path d="M70 20l12 24 26 4-19 18 5 26-24-13-24 13 5-26-19-18 26-4z" fill="#ff8ab0"/><circle cx="70" cy="56" r="6" fill="#ffd166"/>',
    bubbles: '<circle cx="56" cy="64" r="18" fill="#9cf5ff" opacity=".75"/><circle cx="88" cy="40" r="13" fill="#9cf5ff" opacity=".8"/><circle cx="48" cy="34" r="9" fill="#fff"/>',
    turtle: '<ellipse cx="74" cy="58" rx="30" ry="20" fill="#4bd4a0"/><circle cx="38" cy="58" r="12" fill="#6ee8b7"/><ellipse cx="62" cy="78" rx="12" ry="6" fill="#6ee8b7"/><ellipse cx="88" cy="78" rx="12" ry="6" fill="#6ee8b7"/>',
    dolphin: '<path d="M32 62q24-32 62-14 20 8 24 20-26 10-56 6-20-2-30-12z" fill="#7ec9ff"/><polygon points="32,62 18,48 24,68 18,78 36,70" fill="#5daee8"/><circle cx="96" cy="54" r="3.5" fill="#0d2538"/>',
    fishWord: '<ellipse cx="72" cy="56" rx="28" ry="18" fill="#ffd166"/><polygon points="46,56 26,40 26,72" fill="#ff8ab0"/><circle cx="86" cy="52" r="4" fill="#0d2538"/>',
    seahorse: '<path d="M68 24q18 0 18 16t-14 18q-12 6-10 20 2 12 14 12" fill="none" stroke="#ffd166" stroke-width="14"/><circle cx="72" cy="36" r="3.5" fill="#0d2538"/>',
    pearl: '<circle cx="70" cy="56" r="26" fill="#fffdf7"/><circle cx="60" cy="46" r="7" fill="#fff"/><path d="M38 78q32 16 64 0" fill="none" stroke="#ff9cc2" stroke-width="8"/>',
    mapIcon: '<rect x="26" y="28" width="88" height="58" rx="8" fill="#ffe7b8"/><path d="M40 70q20-28 40-10t22-18" fill="none" stroke="#ff7fa8" stroke-width="5" stroke-dasharray="6 6"/><circle cx="102" cy="42" r="6" fill="#6ef0d2"/>',
    sand: '<path d="M22 76q48-34 96 0v14H22z" fill="#ffe7b8"/><circle cx="70" cy="50" r="14" fill="#fffdf7"/>',
    seaWord: '<path d="M22 50q16-14 32 0t32 0 32 0M22 70q16-14 32 0t32 0 32 0" fill="none" stroke="#7ec9ff" stroke-width="8"/>',
    treasure: '<rect x="28" y="42" width="84" height="46" rx="8" fill="#b87333"/><path d="M28 42a42 18 0 0 1 84 0z" fill="#ffd166"/><rect x="62" y="54" width="16" height="18" rx="3" fill="#ffd166"/><circle cx="70" cy="63" r="4" fill="#0d2538"/>',
  };

  let audioCtx = null;
  function playNotes(notes) {
    if (app.muted) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      notes.forEach(([freq, offset, dur, type = "triangle"]) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.14, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now + offset); osc.stop(now + offset + dur + 0.02);
      });
    } catch {}
  }
  const sfxWin = () => playNotes([[523.25, 0, 0.14], [659.25, 0.11, 0.14], [783.99, 0.22, 0.24]]);
  const sfxWrong = () => playNotes([[280, 0, 0.12, "sine"], [220, 0.1, 0.16, "sine"]]);
  const sfxFinale = () => playNotes([
    [523.25, 0, 0.14], [659.25, 0.11, 0.14], [783.99, 0.22, 0.14],
    [1046.5, 0.34, 0.32], [783.99, 0.54, 0.12], [1046.5, 0.66, 0.42]
  ]);

  function escapeHtml(text) {
    return String(text ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch]));
  }
  function syncThemeSelect() {
    if (!themeSelect) return;
    themeSelect.replaceChildren();
    for (const t of themes) {
      const p = getProgress(t);
      const solvedCount = p.done ? t.missions.length : p.step + (p.solved && p.step < t.missions.length ? 1 : 0);
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = p.done
        ? `${t.emoji} ${t.shortTitle} ★`
        : `${t.emoji} ${t.shortTitle} (${solvedCount}/${t.missions.length})`;
      themeSelect.append(opt);
    }
    themeSelect.value = app.themeId;
  }
  function updateChrome() {
    const theme = currentTheme();
    document.body.dataset.theme = theme.id;
    brandMark.textContent = theme.emoji;
    brandTitle.textContent = theme.shortTitle;
    brandSub.textContent = theme.brandSub;
    syncThemeSelect();
    soundBtn.setAttribute("aria-pressed", String(!app.muted));
    soundBtn.textContent = app.muted ? "소리 꺼짐" : "소리 켜짐";
  }
  function focusTitle() { screen.querySelector("h1")?.focus({ preventScroll: true }); }
  function top() { window.scrollTo(0, 0); }
  function art(icon) {
    return '<svg aria-hidden="true" class="illustration" viewBox="0 0 140 110"><path d="M70 4l42 16 19 34-16 34-45 17-44-17L9 53l18-34Z" fill="var(--icon-bg)" stroke="var(--icon-stroke)" stroke-width="1.5"/><path d="M19 51h9m-4-5v10M115 35h9m-4-4v8M104 89h8m-4-4v8" stroke="#ffd166" stroke-width="2"/><g stroke="var(--icon-bg)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + (icons[icon] || icons.lock) + "</g></svg>";
  }
  function confettiMarkup() {
    const colors = ["#ffd166", "#ff7aa8", "#7ce6c2", "#b88cff", "#fff8ee"];
    let html = '<div class="confetti" aria-hidden="true">';
    for (let i = 0; i < 18; i++) {
      const left = ((i * 37 + 7) % 94) + 3;
      const delay = ((i * 19) % 20) / 10;
      html += '<i style="left:' + left + '%;animation-delay:' + delay + 's;background:' + colors[i % colors.length] + '"></i>';
    }
    return html + "</div>";
  }
  function renderClues(mission) {
    let html = "";
    if (Array.isArray(mission.clues) && mission.clues.length) {
      if (mission.clueStyle === "words") {
        html += '<div class="clue-box"><div class="clue-words">'
          + mission.clues.map(word => '<span class="clue-chip">' + escapeHtml(word) + '</span>').join("")
          + '</div></div>';
      } else if (mission.clueStyle === "key") {
        html += '<div class="clue-box"><div class="clue-key">'
          + mission.clues.map(item => '<span class="clue-chip">' + escapeHtml(item) + '</span>').join("")
          + '</div></div>';
      } else if (mission.clueStyle === "mirror") {
        html += '<div class="clue-box"><div class="clue-mirror">' + escapeHtml(mission.clues[0]) + '</div></div>';
      } else {
        html += '<div class="clue-box"><div class="clue-lines">'
          + mission.clues.map(line => '<div>• ' + escapeHtml(line) + '</div>').join("")
          + '</div></div>';
      }
    }
    if (Array.isArray(mission.pattern) && mission.pattern.length) {
      html += '<div class="pattern-strip" aria-label="퍼즐 순서">'
        + mission.pattern.map(item => '<span class="pattern-tile' + (item === "?" ? " blank" : "") + '">' + escapeHtml(item) + '</span>').join("")
        + '</div>';
    }
    return html;
  }
  function themeSelectorHtml() {
    return '<nav class="theme-bar" aria-label="방탈출 테마 선택">'
      + themes.map(t => {
        const p = getProgress(t);
        const solvedCount = p.done ? t.missions.length : p.step + (p.solved && p.step < t.missions.length ? 1 : 0);
        const badgeText = p.done ? "완료 ★" : (solvedCount + " / " + t.missions.length);
        const activeClass = t.id === app.themeId ? " active" : "";
        return '<button class="theme-tab' + activeClass + '" type="button" data-theme-id="' + escapeHtml(t.id) + '" aria-pressed="' + String(t.id === app.themeId) + '">'
          + '<span class="theme-tab-top"><span>' + t.emoji + '</span><span class="theme-badge' + (p.done ? " done" : "") + '">' + badgeText + '</span></span>'
          + '<strong>' + escapeHtml(t.shortTitle) + '</strong>'
          + '<small>' + escapeHtml(t.note) + '</small></button>';
      }).join("")
      + '</nav>';
  }
  function cover() {
    const theme = currentTheme();
    const state = getProgress(theme);
    updateChrome();
    home.hidden = true;
    settings.hidden = false;
    const label = state.started ? (state.done ? theme.endingLabel : theme.resumeLabel) : theme.startLabel;
    screen.innerHTML =
      '<section class="cover-wrap">'
      + themeSelectorHtml()
      + '<div class="cover">'
      + '<figure class="cover-art"><img src="' + escapeHtml(theme.cover) + '" alt="' + escapeHtml(theme.coverAlt) + '"><figcaption><span>' + escapeHtml(theme.captionLeft) + '</span><span>' + escapeHtml(theme.captionRight) + '</span></figcaption></figure>'
      + '<div><div class="eyebrow">' + escapeHtml(theme.eyebrow) + '</div>'
      + '<h1 tabindex="-1">' + theme.titleHtml + '</h1>'
      + '<p>“' + escapeHtml(theme.summary) + '”</p>'
      + '<div class="actions"><button class="primary" id="play">' + escapeHtml(label) + '</button>'
      + (state.started ? '<button class="quiet" id="reset">처음부터 다시</button>' : '')
      + '</div><div class="bottom-note">열다섯 개의 퍼즐 · 비스포일러 힌트 · 어디서나 휴대폰 한 대로</div></div></div></section>';
    for (const btn of screen.querySelectorAll(".theme-tab")) {
      btn.onclick = () => {
        app.themeId = btn.dataset.themeId;
        saveApp();
        cover();
      };
    }
    screen.querySelector("#play").onclick = () => {
      state.started = true;
      saveProgress(theme, state);
      render();
    };
    screen.querySelector("#reset")?.addEventListener("click", () => {
      if (!window.confirm("‘" + theme.shortTitle + "’ 테마를 1번 문제부터 다시 시작할까?")) return;
      saveProgress(theme, { ...state, step: 0, started: true, solved: false, done: false });
      render();
    });
  }
  function route(theme, state) {
    const total = theme.missions.length;
    const completed = state.done ? total : state.step + (state.solved && state.step < total ? 1 : 0);
    return '<div class="route-head"><span class="eyebrow">' + escapeHtml(theme.routeLabel) + '</span><strong>' + theme.progressEmoji + ' ' + completed + ' / ' + total + '</strong></div>'
      + '<div class="route" role="progressbar" aria-label="해결한 퍼즐" aria-valuenow="' + completed + '" aria-valuemax="' + total + '">'
      + theme.missions.map((_, i) => '<span class="' + (i < completed ? "done" : i === state.step ? "now" : "") + '"></span>').join("") + "</div>";
  }
  function draw(theme, state, title, badge, icon, body, extraCardClass = "", overlay = "") {
    screen.innerHTML = '<section class="flight">' + route(theme, state)
      + '<article class="card ' + extraCardClass + '">' + overlay
      + '<div class="scene">' + art(icon) + '<div><div class="eyebrow">' + escapeHtml(badge) + '</div><h1 tabindex="-1">' + escapeHtml(title) + '</h1></div></div>'
      + '<div class="desk">' + body + '</div></article></section>';
    top(); focusTitle();
  }
  function pronounce(word) {
    if (app.muted || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance !== "function") return;
    speechSynthesis.cancel();
    const sound = new SpeechSynthesisUtterance(word);
    sound.lang = "en-US"; sound.rate = 0.8;
    speechSynthesis.speak(sound);
  }
  function render() {
    const theme = currentTheme();
    const state = getProgress(theme);
    const missions = theme.missions;
    updateChrome();
    settings.hidden = true; home.hidden = false;
    if (state.step === missions.length) {
      if (state.done) {
        const reward = state.rewardNote.trim()
          ? '<div class="reward-box"><strong>' + escapeHtml(theme.rewardTitle) + '</strong>' + escapeHtml(state.rewardNote.trim()) + '</div>'
          : "";
        draw(
          theme, state, theme.doneTitle, theme.doneBadge, theme.finaleIcon,
          '<p class="story">' + escapeHtml(theme.doneStory) + '</p>'
          + '<p class="won">' + escapeHtml(theme.doneQuote) + '</p>'
          + reward
          + '<div class="finish-strip"><button class="primary" id="ending-home">다른 테마 고르기</button></div>',
          "finale-mark", confettiMarkup()
        );
        screen.querySelector("#ending-home").onclick = cover;
      } else {
        draw(
          theme, state, theme.readyTitle, theme.readyBadge, theme.finaleIcon,
          '<p class="story">' + escapeHtml(theme.readyStory) + '</p>'
          + '<p class="question">' + escapeHtml(theme.readyQuestion) + '</p>'
          + '<button class="primary" id="launch">' + escapeHtml(theme.launchLabel) + '</button>'
        );
        screen.querySelector("#launch").onclick = () => {
          state.done = true; saveProgress(theme, state); sfxFinale(); render();
        };
      }
      return;
    }
    const mission = missions[state.step];
    const badge = "문제 " + (state.step + 1) + " · " + mission.place + " / " + mission.tag;
    if (state.solved) {
      const hear = mission.pronounce && "speechSynthesis" in window
        ? '<button class="quiet" id="hear">' + escapeHtml(mission.pronounce) + ' 발음 듣기</button>' : "";
      draw(
        theme, state, mission.title, badge, mission.icon,
        '<p class="eyebrow">' + escapeHtml(theme.unlockedBadge) + '</p><p class="won" role="status">' + escapeHtml(mission.win) + '</p>'
        + '<div class="finish-strip">' + hear + '<button class="primary" id="next">'
        + (state.step === missions.length - 1 ? theme.nextToFinale : "다음 문제") + '</button></div>'
      );
      screen.querySelector("#hear")?.addEventListener("click", () => pronounce(mission.pronounce));
      screen.querySelector("#next").onclick = () => {
        state.step++; state.solved = false; saveProgress(theme, state); render();
      };
      return;
    }
    const entry = mission.options
      ? '<div class="choices" role="group" aria-labelledby="question">'
        + mission.options.map(word => '<button class="word"' + (mission.pronounce ? ' lang="en"' : '') + ' type="button" data-word="' + escapeHtml(word) + '">' + escapeHtml(word) + '</button>').join("")
        + '</div>'
      : '<form id="answer-form" class="answer-row"><label class="answer-box' + (mission.unit ? ' with-unit' : '') + '"><span class="sr-only">정답</span>'
        + '<input id="answer" name="answer" aria-describedby="question" inputmode="' + (typeof mission.answer === "number" ? 'numeric' : 'text') + '" autocomplete="off" maxlength="36" placeholder="여기에 입력">'
        + (mission.unit ? '<span class="unit" aria-hidden="true">' + escapeHtml(mission.unit) + '</span>' : '')
        + '</label><button class="primary" type="submit">확인</button></form>';
    draw(
      theme, state, mission.title, badge, mission.icon,
      '<p class="story">' + escapeHtml(mission.story) + '</p>'
      + renderClues(mission)
      + '<h2 class="question" id="question">' + escapeHtml(mission.question) + '</h2>'
      + entry
      + '<p class="error" id="error" role="status" hidden></p>'
      + '<div class="help-row"><button class="quiet" id="hint" aria-expanded="false" aria-controls="hint-text">힌트 보기</button></div>'
      + '<p class="hint" id="hint-text" hidden>' + escapeHtml(mission.hint) + '</p>'
    );
    const input = screen.querySelector("#answer");
    function submit(value) {
      const error = screen.querySelector("#error");
      if (!accepts(mission, value)) {
        sfxWrong();
        error.hidden = false;
        error.textContent = String(value).trim() ? "아직 열리지 않았어. 글을 다시 천천히 읽어 봐!" : "정답을 먼저 입력해 줘.";
        return;
      }
      sfxWin();
      if (mission.pronounce) pronounce(mission.pronounce);
      state.solved = true; saveProgress(theme, state); render();
    }
    screen.querySelector("#answer-form")?.addEventListener("submit", event => { event.preventDefault(); submit(input.value); });
    for (const word of screen.querySelectorAll(".word")) word.onclick = () => submit(word.dataset.word);
    screen.querySelector("#hint").onclick = event => {
      const hint = screen.querySelector("#hint-text");
      hint.hidden = !hint.hidden;
      event.currentTarget.setAttribute("aria-expanded", String(!hint.hidden));
      event.currentTarget.textContent = hint.hidden ? "힌트 보기" : "힌트 접기";
    };
  }

  soundBtn.onclick = () => { app.muted = !app.muted; saveApp(); updateChrome(); };
  themeSelect?.addEventListener("change", () => {
    const nextId = themeSelect.value;
    if (!themes.some(t => t.id === nextId)) return;
    const onCover = home.hidden;
    app.themeId = nextId;
    saveApp();
    if (onCover) {
      cover();
      return;
    }
    const nextState = getProgress(currentTheme());
    if (nextState.started && !nextState.done) render();
    else cover();
  });
  home.onclick = () => { top(); cover(); focusTitle(); };
  settings.onclick = () => {
    const theme = currentTheme();
    const state = getProgress(theme);
    document.querySelector("#parent-title").textContent = theme.shortTitle + " · 부모 메뉴";
    document.querySelector("#answer-key-summary").textContent = theme.shortTitle + " 15문제 정답표 보기";
    document.querySelector("#reward-note").value = state.rewardNote;
    const list = document.querySelector("#answer-key-list");
    list.replaceChildren();
    theme.missions.forEach(m => {
      const li = document.createElement("li");
      const ans = Array.isArray(m.answer) ? m.answer[0] : (m.answer + (m.unit || ""));
      li.append(m.title + " → ");
      const strong = document.createElement("strong");
      strong.textContent = String(ans);
      li.append(strong);
      list.append(li);
    });
    dialog.showModal();
  };
  document.querySelector("#close-settings").onclick = () => dialog.close();
  document.querySelector("#parent-form").onsubmit = event => {
    event.preventDefault();
    const theme = currentTheme();
    const state = getProgress(theme);
    state.rewardNote = String(document.querySelector("#reward-note").value || "").trim();
    saveProgress(theme, state);
    dialog.close();
  };

  cover();
})();
