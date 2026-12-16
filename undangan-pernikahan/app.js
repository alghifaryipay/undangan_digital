(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;

  // 1. Apply Theme Preset / Custom Colors
  const PRESETS = {
    "warm-taupe": {
      bg: "#ffffff",
      bgAlt: "#d8cec4",
      surface: "#f7f3ee",
      cardMuted: "#e3e4e6",
      text: "#222222",
      muted: "#7a7267",
      accent: "#9c8f7f",
      accentDark: "#7e7265",
      coverFade: "#d3c4b3",
      border: "#e2dad0",
    },
    "ivory-sage": {
      bg: "#faf7f2",
      bgAlt: "#e6ece4",
      surface: "#ffffff",
      cardMuted: "#eef2ec",
      text: "#222623",
      muted: "#656b66",
      accent: "#4e6b58",
      accentDark: "#2f4538",
      coverFade: "#cfd8cc",
      border: "#dce3d8",
    },
    "royal-maroon": {
      bg: "#fcf6f5",
      bgAlt: "#eddcd9",
      surface: "#ffffff",
      cardMuted: "#f3e8e6",
      text: "#2a1b1b",
      muted: "#6e5555",
      accent: "#8c3b46",
      accentDark: "#6b1d28",
      coverFade: "#dec2be",
      border: "#e8d2cf",
    },
    "midnight-gold": {
      bg: "#12161d",
      bgAlt: "#1c222d",
      surface: "#1f2733",
      cardMuted: "#252e3c",
      text: "#f4f1ea",
      muted: "#aab3c2",
      accent: "#b58d46",
      accentDark: "#8f6d31",
      coverFade: "#1b212b",
      border: "#2e3847",
    },
    "dusty-rose": {
      bg: "#fdf8f8",
      bgAlt: "#f1e1e3",
      surface: "#ffffff",
      cardMuted: "#f7ecee",
      text: "#2d2224",
      muted: "#756064",
      accent: "#a86b78",
      accentDark: "#8c4a58",
      coverFade: "#e5ccd0",
      border: "#ead6d9",
    },
    "adat-jawa": {
      bg: "#faf6ee",
      bgAlt: "#231c16",
      surface: "#fffdf8",
      cardMuted: "#efe7d6",
      text: "#231c16",
      muted: "#786240",
      accent: "#b58b3c",
      accentDark: "#8c6723",
      coverFade: "#362b20",
      border: "#e3d6bc",
    },
    "blue-sky": {
      bg: "#f7fafd",
      bgAlt: "#dce8f2",
      surface: "#ffffff",
      cardMuted: "#eaf1f8",
      text: "#1d2a38",
      muted: "#5b7085",
      accent: "#537a9c",
      accentDark: "#385a78",
      coverFade: "#bfd3e6",
      border: "#d5e2ee",
    },
  };

  const urlParams = new URLSearchParams(window.location.search);
  const temaOverride = urlParams.get("tema");
  const layoutOverride = urlParams.get("layout");
  const isTanpaFoto = urlParams.get("tanpaFoto") === "1" || cfg.photoFree === true;

  const activeLayout = layoutOverride || cfg.layoutStyle || "editorial";
  document.body.classList.add(`layout-${activeLayout}`);

  const activePreset = temaOverride || cfg.themePreset;
  const p =
    activePreset === "custom" && cfg.customColors
      ? cfg.customColors
      : PRESETS[activePreset] || PRESETS["warm-taupe"];

  const root = document.documentElement.style;
  root.setProperty("--bg", p.bg);
  root.setProperty("--bg-alt", p.bgAlt);
  root.setProperty("--surface", p.surface);
  root.setProperty("--card-muted", p.cardMuted || "#e3e4e6");
  root.setProperty("--text", p.text);
  root.setProperty("--muted", p.muted);
  root.setProperty("--accent", p.accent);
  root.setProperty("--accent-dark", p.accentDark || p.accent);
  root.setProperty("--cover-fade", p.coverFade || p.bgAlt);
  root.setProperty("--border", p.border);

  // 2. Section Visibility (and Photo-Free mode)
  if (isTanpaFoto) document.body.classList.add("photo-free");
  const secs = cfg.sections || {};
  const toggleSec = (id, show) => {
    const el = document.getElementById(id);
    if (el && show === false) el.classList.add("hidden");
  };
  toggleSec("sec-intro", secs.intro);
  toggleSec("sec-couple", secs.couple);
  toggleSec("sec-events", secs.events);
  toggleSec("sec-gallery", isTanpaFoto ? false : secs.gallery);
  toggleSec("sec-gift", secs.gift);
  toggleSec("sec-rsvp", secs.rsvp);
  toggleSec("sec-closing", secs.closing);

  // 3. Optional Falling Particles
  if (cfg.enableParticles) {
    const pWrap = document.getElementById("particles");
    pWrap.classList.remove("hidden");
    const glyphs = ["✦", "❅", "❆", "✿"];
    for (let i = 0; i < 8; i++) {
      const span = document.createElement("span");
      span.className = "particle";
      span.textContent = glyphs[i % glyphs.length];
      span.style.left = `${(i * 13 + 5) % 96}%`;
      span.style.fontSize = `${10 + (i % 3) * 4}px`;
      span.style.animationDuration = `${8 + (i % 5) * 2.5}s`;
      span.style.animationDelay = `${(i % 4) * 1.6}s`;
      pWrap.appendChild(span);
    }
  }

  // 4. Populate Text & Labels
  const pairNames = `${cfg.groomShort} & ${cfg.brideShort}`;
  document.title = `Undangan Pernikahan — ${pairNames}`;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  };

  const labels = cfg.labels || {};
  setText("cover-eyebrow", labels.coverEyebrow);
  setText("hero-eyebrow", labels.coverEyebrow);
  setText("guest-prefix", labels.guestPrefix);
  setText("open-btn-text", labels.openButton);
  setText("countdown-label", labels.countdownLabel);
  setText("intro-greeting", labels.introGreeting);
  setText("intro-text", labels.introText);
  setText("gallery-quote", labels.galleryQuote);
  setText("gift-intro", labels.giftIntro);
  setText("closing-title", labels.closingTitle);
  setText("closing-subtitle", labels.closingSubtitle);
  setText("closing-family", labels.closingFamily);
  setText("brand-credit", labels.brandCredit);

  setText("cover-names", pairNames);
  setText("hero-names", pairNames);
  setText("divider-names", pairNames);

  // Guest name from URL ?to=Nama+Tamu
  const params = new URLSearchParams(window.location.search);
  const guestParam = params.get("to");
  if (guestParam && guestParam.trim()) {
    setText("guest-name", guestParam.trim());
    const rsvpInput = document.getElementById("rsvp-name");
    if (rsvpInput) rsvpInput.value = guestParam.trim();
  }

  // Couple details
  const photos = cfg.photos || {};
  document.getElementById("cover-bg").style.backgroundImage = `url('${photos.cover || ""}')`;
  document.getElementById("closing-bg").style.backgroundImage = `url('${photos.closing || ""}')`;

  document.getElementById("groom-photo").src = photos.groom || "";
  document.getElementById("bride-photo").src = photos.bride || "";
  setText("groom-script", cfg.groomShort);
  setText("bride-script", cfg.brideShort);
  setText("groom-full", cfg.groomFull);
  setText("groom-parents", cfg.groomParents);
  setText("groom-ig", cfg.groomIg);
  document.getElementById("groom-ig-link").href = cfg.groomIgUrl || "#";

  setText("bride-full", cfg.brideFull);
  setText("bride-parents", cfg.brideParents);
  setText("bride-ig", cfg.brideIg);
  document.getElementById("bride-ig-link").href = cfg.brideIgUrl || "#";

  // Events
  const akad = cfg.akad || {};
  setText("akad-prefix", akad.titlePrefix);
  setText("akad-script", akad.titleScript);
  setText("akad-strip-label", `${akad.titlePrefix || "Akad"} ${akad.titleScript || "Nikah"}`);
  setText("akad-day-name", cfg.eventDayName);
  setText("akad-day-num", cfg.eventDayNumber);
  setText("akad-month-year", cfg.eventMonthYear);
  setText("akad-time", akad.time);
  setText("akad-venue", akad.venue);
  setText("akad-address", akad.address);
  document.getElementById("akad-map").href = akad.mapUrl || "#";

  const resepsi = cfg.resepsi || {};
  setText("resepsi-prefix", resepsi.titlePrefix);
  setText("resepsi-script", resepsi.titleScript);
  setText("resepsi-strip-label", `${resepsi.titlePrefix || "Resepsi"} ${resepsi.titleScript || "Nikah"}`);
  setText("resepsi-day-name", cfg.eventDayName);
  setText("resepsi-day-num", cfg.eventDayNumber);
  setText("resepsi-month-year", cfg.eventMonthYear);
  setText("resepsi-time", resepsi.time);
  setText("resepsi-venue", resepsi.venue);
  setText("resepsi-address", resepsi.address);
  document.getElementById("resepsi-map").href = resepsi.mapUrl || "#";

  // Footer socials
  document.getElementById("footer-wa").href = cfg.footerWhatsappUrl || "#";
  document.getElementById("footer-ig").href = cfg.footerInstagramUrl || "#";

  // 5. Hero Ken Burns Slideshow
  const heroSlidesWrap = document.getElementById("hero-slides");
  const slidesList = (photos.heroSlides && photos.heroSlides.length ? photos.heroSlides : [photos.cover]).filter(Boolean);
  const slideEls = slidesList.map((src, idx) => {
    const div = document.createElement("div");
    div.className = `hero-slide${idx === 0 ? " active" : ""}`;
    div.style.backgroundImage = `url('${src}')`;
    heroSlidesWrap.appendChild(div);
    return div;
  });

  if (slideEls.length > 1) {
    let slideIdx = 0;
    setInterval(() => {
      slideEls[slideIdx].classList.remove("active");
      slideIdx = (slideIdx + 1) % slideEls.length;
      slideEls[slideIdx].classList.add("active");
    }, 5000);
  }

  // 6. Intro 4-Photo Strip
  const introStrip = document.getElementById("intro-strip");
  (cfg.gallery || []).slice(0, 4).forEach((item) => {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption || "Foto Prewedding";
    introStrip.appendChild(img);
  });

  // 7. Music Controller (MP3 or built-in Web Audio gentle arpeggio)
  const musicCfg = cfg.music || {};
  const musicBtn = document.getElementById("music-toggle");
  const bgAudio = document.getElementById("bg-audio");
  let isPlaying = false;
  let audioCtx = null;
  let synthTimer = null;

  const CHORDS = [
    [261.63, 329.63, 392.0, 523.25],
    [220.0, 261.63, 329.63, 440.0],
    [174.61, 220.0, 261.63, 349.23],
    [196.0, 246.94, 293.66, 392.0],
  ];
  let stepIdx = 0;

  const playNote = (freq) => {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.4);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.45);
  };

  const startSynth = async () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") await audioCtx.resume();
    synthTimer = setInterval(() => {
      const chord = CHORDS[Math.floor(stepIdx / 4) % CHORDS.length];
      playNote(chord[stepIdx % 4]);
      stepIdx++;
    }, 520);
    isPlaying = true;
  };

  const startMusic = async () => {
    if (!musicCfg.enabled || isPlaying) return;
    if (musicCfg.src) {
      if (bgAudio.src !== musicCfg.src) bgAudio.src = musicCfg.src;
      try {
        await bgAudio.play();
        isPlaying = true;
      } catch {
        await startSynth();
      }
    } else {
      await startSynth();
    }
    musicBtn.classList.toggle("playing", isPlaying);
  };

  const stopMusic = () => {
    if (musicCfg.src) bgAudio.pause();
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    isPlaying = false;
    musicBtn.classList.remove("playing");
  };

  if (musicCfg.enabled) {
    musicBtn.addEventListener("click", () => {
      if (isPlaying) stopMusic();
      else startMusic();
    });
  }

  // Open invitation with slide-up transition (or auto-open in ?preview=1)
  const cover = document.getElementById("cover");
  const main = document.getElementById("main-content");
  if (urlParams.get("preview") === "1") {
    cover.classList.add("hidden");
    main.classList.remove("hidden");
  }
  document.getElementById("open-btn").addEventListener("click", () => {
    main.classList.remove("hidden");
    cover.classList.add("opening");
    setTimeout(() => cover.classList.add("hidden"), 800);
    if (musicCfg.enabled) {
      musicBtn.classList.remove("hidden");
      if (musicCfg.autoPlayOnOpen) startMusic();
    }
  });

  // 8. Countdown
  const targetTime = new Date(cfg.eventDateISO).getTime();
  const updateCountdown = () => {
    const diff = Math.max(0, targetTime - Date.now());
    setText("cd-days", String(Math.floor(diff / 86400000)).padStart(2, "0"));
    setText("cd-hours", String(Math.floor((diff / 3600000) % 24)).padStart(2, "0"));
    setText("cd-mins", String(Math.floor((diff / 60000) % 60)).padStart(2, "0"));
    setText("cd-secs", String(Math.floor((diff / 1000) % 60)).padStart(2, "0"));
  };
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  };

  // 9. Moment Gallery (Carousel 1 Landscape + Carousel 2 Square + Lightbox + Video)
  const gallery = cfg.gallery || [];
  let car1Index = 0;
  let carIndex = 0;

  const car1MainImg = document.getElementById("car1-main-img");
  const car1Dots = document.getElementById("car1-dots");
  const carMainImg = document.getElementById("car-main-img");
  const carCaption = document.getElementById("car-caption");
  const carThumbs = document.getElementById("car-thumbs");

  const setCar1Index = (idx) => {
    if (!gallery.length) return;
    car1Index = (idx + gallery.length) % gallery.length;
    car1MainImg.src = gallery[car1Index].src;
    car1MainImg.alt = gallery[car1Index].caption || `Galeri ${car1Index + 1}`;
    Array.from(car1Dots.children).forEach((d, i) => d.classList.toggle("active", i === car1Index));
  };

  const setCarouselIndex = (idx) => {
    if (!gallery.length) return;
    carIndex = (idx + gallery.length) % gallery.length;
    carMainImg.src = gallery[carIndex].src;
    carMainImg.alt = gallery[carIndex].caption || `Foto ${carIndex + 1}`;
    carCaption.textContent = gallery[carIndex].caption || "";
    Array.from(carThumbs.children).forEach((t, i) => t.classList.toggle("active", i === carIndex));
  };

  gallery.forEach((item, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "car-dot";
    dot.ariaLabel = `Slide ${idx + 1}`;
    dot.addEventListener("click", () => setCar1Index(idx));
    car1Dots.appendChild(dot);

    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "car-thumb";
    thumb.innerHTML = `<img alt="" />`;
    thumb.querySelector("img").src = item.src;
    thumb.querySelector("img").alt = item.caption || `Thumbnail ${idx + 1}`;
    thumb.addEventListener("click", () => setCarouselIndex(idx));
    carThumbs.appendChild(thumb);
  });

  if (gallery.length) {
    setCar1Index(0);
    setCarouselIndex(0);
  }

  document.getElementById("car1-prev").addEventListener("click", (e) => {
    e.stopPropagation();
    setCar1Index(car1Index - 1);
  });
  document.getElementById("car1-next").addEventListener("click", (e) => {
    e.stopPropagation();
    setCar1Index(car1Index + 1);
  });

  document.getElementById("car-prev").addEventListener("click", (e) => {
    e.stopPropagation();
    setCarouselIndex(carIndex - 1);
  });
  document.getElementById("car-next").addEventListener("click", (e) => {
    e.stopPropagation();
    setCarouselIndex(carIndex + 1);
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  const openLightbox = (idx) => {
    if (!gallery.length) return;
    setCarouselIndex(idx);
    lbImg.src = gallery[carIndex].src;
    lbCap.textContent = gallery[carIndex].caption || "";
    lightbox.classList.remove("hidden");
  };

  car1MainImg.addEventListener("click", () => openLightbox(car1Index));
  carMainImg.addEventListener("click", () => openLightbox(carIndex));
  document.getElementById("lb-close").addEventListener("click", () => lightbox.classList.add("hidden"));
  document.getElementById("lb-prev").addEventListener("click", () => openLightbox(carIndex - 1));
  document.getElementById("lb-next").addEventListener("click", () => openLightbox(carIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.add("hidden");
  });

  // Prewedding YouTube Video (or ready-to-fill preview card)
  if (secs.video) {
    const videoWrap = document.getElementById("video-wrap");
    const ytFrame = document.getElementById("youtube-frame");
    const videoPh = document.getElementById("video-placeholder");
    videoWrap.classList.remove("hidden");
    if (cfg.youtubeEmbedUrl) {
      ytFrame.src = cfg.youtubeEmbedUrl;
    } else {
      ytFrame.classList.add("hidden");
      videoPh.classList.remove("hidden");
      setText("video-title", `PREWEDDING ${cfg.groomShort.toUpperCase()} & ${cfg.brideShort.toUpperCase()}`);
    }
  }

  // 10. Wedding Gift (with crisp inline SVG Bank & E-Wallet Logos)
  const BANK_LOGOS = {
    bca: `<svg viewBox="0 0 110 34" xmlns="http://www.w3.org/2000/svg"><text x="0" y="26" font-family="Arial Black, sans-serif" font-weight="900" font-size="26" fill="#00529B" letter-spacing="-1">BCA</text></svg>`,
    mandiri: `<svg viewBox="0 0 140 34" xmlns="http://www.w3.org/2000/svg"><text x="0" y="26" font-family="Arial, sans-serif" font-weight="800" font-size="22" fill="#003D79" letter-spacing="-0.5">mandiri</text><path d="M92 6 Q116 2 132 10 Q114 9 92 12 Z" fill="#FFB81C"/></svg>`,
    bri: `<svg viewBox="0 0 100 34" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="4" width="26" height="26" rx="5" fill="#00529C"/><text x="32" y="25" font-family="Arial Black, sans-serif" font-weight="900" font-size="22" fill="#00529C">BRI</text></svg>`,
    bni: `<svg viewBox="0 0 100 34" xmlns="http://www.w3.org/2000/svg"><text x="0" y="25" font-family="Arial Black, sans-serif" font-weight="900" font-size="24" fill="#005E6A">BNI</text><circle cx="62" cy="10" r="4" fill="#F15A22"/></svg>`,
    bsi: `<svg viewBox="0 0 100 34" xmlns="http://www.w3.org/2000/svg"><text x="0" y="25" font-family="Arial Black, sans-serif" font-weight="900" font-size="24" fill="#00A39D">BSI</text><circle cx="58" cy="10" r="4" fill="#F7941D"/></svg>`,
    dana: `<svg viewBox="0 0 110 34" xmlns="http://www.w3.org/2000/svg"><circle cx="13" cy="17" r="10" fill="#118EEA"/><text x="28" y="24" font-family="Arial, sans-serif" font-weight="800" font-size="20" fill="#118EEA">DANA</text></svg>`,
    ovo: `<svg viewBox="0 0 90 34" xmlns="http://www.w3.org/2000/svg"><text x="0" y="25" font-family="Arial Black, sans-serif" font-weight="900" font-size="24" fill="#4C3494">OVO</text></svg>`,
    gopay: `<svg viewBox="0 0 120 34" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="17" r="9" fill="#00AED6"/><text x="26" y="24" font-family="Arial, sans-serif" font-weight="800" font-size="20" fill="#00AED6">gopay</text></svg>`,
  };

  const getBankLogo = (bankName) => {
    const key = (bankName || "").toLowerCase().replace(/[^a-z]/g, "");
    for (const k of Object.keys(BANK_LOGOS)) {
      if (key.includes(k)) return BANK_LOGOS[k];
    }
    return null;
  };

  const COPY_ICON = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
  const GIFT_ICON = `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#9c8f7f" stroke-width="1.8" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C9 3 12 8 12 8s3-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>`;

  const giftList = document.getElementById("gift-list");
  (cfg.gifts || []).forEach((g) => {
    const card = document.createElement("div");
    if (g.type === "address") {
      card.className = "gift-card address-card";
      card.innerHTML = `
        <div class="gift-bank-badge">${GIFT_ICON}</div>
        <strong></strong>
        <p class="gift-owner"></p>
        <button type="button" class="btn-copy-white">${COPY_ICON}<span>Salin Alamat</span></button>
        <small class="gift-owner"></small>
      `;
      card.querySelector("strong").textContent = g.title || "Kirim Kado";
      const ps = card.querySelectorAll(".gift-owner");
      ps[0].textContent = g.address;
      ps[1].textContent = g.recipient || "";
      card.querySelector("button").addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(g.address);
          showToast("Alamat berhasil disalin!");
        } catch {
          showToast(g.address);
        }
      });
    } else {
      card.className = "gift-card";
      const logoSvg = getBankLogo(g.bank);
      card.innerHTML = `
        <div>
          <div class="gift-num"></div>
          <div class="gift-owner"></div>
          <button type="button" class="btn-copy-white">${COPY_ICON}<span>Copy Number</span></button>
        </div>
        <div class="gift-logo"></div>
      `;
      card.querySelector(".gift-num").textContent = g.accountNumber;
      card.querySelector(".gift-owner").textContent = g.accountName;
      const logoBox = card.querySelector(".gift-logo");
      if (logoSvg) {
        logoBox.innerHTML = logoSvg;
      } else {
        logoBox.innerHTML = `<span class="gift-bank-badge"></span>`;
        logoBox.querySelector(".gift-bank-badge").textContent = g.bank;
      }
      card.querySelector("button").addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(g.accountNumber);
          showToast(`Nomor ${g.bank} berhasil disalin!`);
        } catch {
          showToast(g.accountNumber);
        }
      });
    }
    giftList.appendChild(card);
  });

  // 11. RSVP & Wishes with Live Attendance Counters, Pagination, Reply & localStorage
  const STORAGE_KEY = `inv_wishes_${pairNames.replace(/\s+/g, "_").toLowerCase()}`;
  const loadWishes = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [...(cfg.initialWishes || [])];
  };
  const saveWishes = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore storage errors
    }
  };

  const wishes = loadWishes();
  const wishesList = document.getElementById("wishes-list");
  const paginationEl = document.getElementById("wishes-pagination");
  const PAGE_SIZE = 5;
  let currentPage = 1;

  const renderWishes = () => {
    wishesList.innerHTML = "";
    paginationEl.innerHTML = "";
    let hadir = 0, tidak = 0, ragu = 0;

    wishes.forEach((w) => {
      if (w.status === "Hadir") hadir++;
      else if (w.status === "Tidak Hadir") tidak++;
      else ragu++;
    });

    const totalPages = Math.max(1, Math.ceil(wishes.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;
    const startIdx = (currentPage - 1) * PAGE_SIZE;
    const pageItems = wishes.slice(startIdx, startIdx + PAGE_SIZE);

    pageItems.forEach((w, offset) => {
      const realIdx = startIdx + offset;
      const el = document.createElement("article");
      el.className = "wish-item";
      const badgeClass =
        w.status === "Tidak Hadir"
          ? "wish-badge absent"
          : w.status === "Masih Ragu"
          ? "wish-badge maybe"
          : "wish-badge";
      const badgeSymbol =
        w.status === "Tidak Hadir" ? "✕ " : w.status === "Masih Ragu" ? "• " : "✓ ";
      el.innerHTML = `
        <div class="wish-avatar" aria-hidden="true">♡</div>
        <div class="wish-body">
          <div class="wish-head">
            <strong></strong>
            <span class="${badgeClass}"></span>
          </div>
          <p class="wish-msg"></p>
          <div class="wish-meta">
            <span class="wish-time"></span>
            <button type="button" class="wish-reply-btn">Reply</button>
          </div>
          <div class="wish-replies hidden"></div>
          <form class="reply-form-inline hidden">
            <input type="text" required placeholder="Tulis balasan..." />
            <button type="submit">Kirim</button>
          </form>
        </div>
      `;
      el.querySelector("strong").textContent = w.name;
      el.querySelector(".wish-badge").textContent = badgeSymbol + w.status;
      el.querySelector(".wish-msg").textContent = w.message;
      el.querySelector(".wish-time").textContent = w.time || "Baru saja";

      const repliesBox = el.querySelector(".wish-replies");
      if (w.replies && w.replies.length) {
        repliesBox.classList.remove("hidden");
        w.replies.forEach((rep) => {
          const rDiv = document.createElement("div");
          rDiv.className = "reply-item";
          rDiv.innerHTML = `<strong></strong><span></span>`;
          rDiv.querySelector("strong").textContent = `${rep.name}:`;
          rDiv.querySelector("span").textContent = rep.text;
          repliesBox.appendChild(rDiv);
        });
      }

      const replyForm = el.querySelector(".reply-form-inline");
      el.querySelector(".wish-reply-btn").addEventListener("click", () => {
        replyForm.classList.toggle("hidden");
        if (!replyForm.classList.contains("hidden")) {
          replyForm.querySelector("input").focus();
        }
      });

      replyForm.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const text = replyForm.querySelector("input").value.trim();
        if (!text) return;
        const replier = (document.getElementById("rsvp-name").value || pairNames).trim();
        wishes[realIdx].replies = wishes[realIdx].replies || [];
        wishes[realIdx].replies.push({ name: replier, text });
        saveWishes();
        renderWishes();
        showToast("Balasan ditambahkan!");
      });

      wishesList.appendChild(el);
    });

    if (totalPages > 1) {
      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "page-btn";
      prevBtn.textContent = "← Prev";
      prevBtn.disabled = currentPage === 1;
      prevBtn.addEventListener("click", () => {
        currentPage--;
        renderWishes();
      });
      paginationEl.appendChild(prevBtn);

      for (let i = 1; i <= totalPages; i++) {
        const pBtn = document.createElement("button");
        pBtn.type = "button";
        pBtn.className = `page-btn${i === currentPage ? " active" : ""}`;
        pBtn.textContent = String(i);
        pBtn.addEventListener("click", () => {
          currentPage = i;
          renderWishes();
        });
        paginationEl.appendChild(pBtn);
      }

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "page-btn";
      nextBtn.textContent = "Next →";
      nextBtn.disabled = currentPage === totalPages;
      nextBtn.addEventListener("click", () => {
        currentPage++;
        renderWishes();
      });
      paginationEl.appendChild(nextBtn);
    }

    setText("rsvp-total", `${wishes.length} Ucapan`);
    setText("stat-hadir", String(hadir));
    setText("stat-tidak", String(tidak));
    setText("stat-ragu", String(ragu));
  };

  renderWishes();

  const msgInput = document.getElementById("rsvp-message");
  msgInput.addEventListener("input", () => {
    setText("char-count", `${msgInput.value.length} / 500`);
  });

  document.getElementById("rsvp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rsvp-name").value.trim();
    const status = document.getElementById("rsvp-status").value;
    const message = msgInput.value.trim();
    if (!name || !message) return;

    wishes.unshift({ name, status, message, time: "Baru saja", replies: [] });
    currentPage = 1;
    saveWishes();
    renderWishes();
    setText("char-count", "0 / 500");
    showToast("Ucapan berhasil dikirim!");

    if (cfg.sendRsvpToWhatsApp && cfg.whatsappNumber) {
      const waText = encodeURIComponent(
        `Halo ${pairNames}, saya *${name}*.\nKonfirmasi: *${status}*\nUcapan: ${message}`
      );
      window.open(`https://wa.me/${cfg.whatsappNumber}?text=${waText}`, "_blank", "noopener,noreferrer");
    }
    e.target.reset();
  });

  // 12. Scroll Reveal Animation
  const revealTargets = document.querySelectorAll(
    ".profile-row, .event-block, .gallery-mat, .gift-card, .rsvp-panel, .closing-content"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => obs.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }
})();
