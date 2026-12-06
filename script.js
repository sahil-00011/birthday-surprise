/**
 * ============================================================================
 * ROMANTIC BIRTHDAY CELEBRATION SCRIPT
 * Easily customizable data, smooth interactions, canvas particles & audio
 * ============================================================================
 */

/* ============================================================================
   EASY CUSTOMIZATION CONFIG
   Simply edit the values below to personalize the birthday website!
   ============================================================================ */
const CONFIG = {
  // Names
  herName: "Mera Bachaa",               // Her name (appears across all banners, headings & messages)
  yourName: "Sahil",               // Your name (signed in the letter and footer)

  // Dates and Headings
  birthdayDate: "December 7",    // Her special birthday date
  celebrationYear: "2026",

  // Hero Section texts
  hero: {
    badgeText: "A Special Celebration For You",
    subtitle: "Today the universe celebrates the most wonderful, kind, and beautiful soul in the world. Here is a small piece of my heart, wrapped in memories just for you.",
    pillText: "Every moment with you is my favorite memory"
  },

  // Background Music
  // Plays only the selected lyric section (225.2s to 251.5s) from the local MP3 in a loop!
  music: {
    audioUrl: "Vaaroon Forever Mirzapur 320 Kbps.mp3",
    loopStart: 225.2,
    loopEnd: 251.5,
    lyricCues: [0, 5.5, 11.2, 17.0],
    youtubeUrl: "https://youtu.be/SQ4jZ-EAL88",
    trackTitle: "Vaaroon Forever",
    subtitle: "Every line in this melody reminds me of you.",
    lyrics: [
      "Tore aage main sar ko jhuka doon",
      "Tore sapne pulakte bitha doon",
      "Kaala teeka main tohe laga doon",
      "Tu hi laage, nazar na jala"
    ],
    enableSynthFallback: true
  },

  // Cherished Memories (Polaroid Photo Gallery)
  // Using relative paths for photos in the project folder
  memories: [
    {
      imageUrl: "WhatsApp Image 2026-12-06 at 6.02.21 PM.jpeg",
      caption: "First meet ✨",
      story: "I still remember the butterflies in my stomach the first time we talked for hours without noticing the time slip away.",
      tilt: "-3deg",
      position: "center center"
    },
    {
      imageUrl: "WhatsApp Image 2026-12-06 at 6.02.24 PM (1).jpeg",
      caption: "Us 💕",
      story: "From our cutest childhood days to finding each other—it feels like we were always meant to meet.",
      tilt: "2.5deg",
      position: "center 25%"
    },
    {
      imageUrl: "WhatsApp Image 2026-12-06 at 6.02.23 PM.jpeg",
      caption: "Special day 💖",
      story: "Golden hour light, flowers in hand, and you in my arms—one of my most treasured moments.",
      tilt: "-2deg",
      position: "center 58%"
    },
    {
      imageUrl: "WhatsApp Image 2026-12-06 at 6.02.23 PM (2).jpeg",
      caption: "That hug 🤗🌸",
      story: "Close beside you, laughing and smiling together—every second with you feels like pure magic.",
      tilt: "3deg",
      position: "center 20%"
    },
    {
      imageUrl: "WhatsApp Image 2026-12-06 at 6.56.44 PM.jpeg",
      caption: "Looking at you 👀🫀",
      story: "Caught looking at each other like nobody else exists in the room—my favorite kind of moment.",
      tilt: "-1.5deg",
      position: "center 30%"
    },
    {
      imageUrl: "WhatsApp Image 2026-12-06 at 6.43.33 PM.jpeg",
      caption: "Holding your hand forever 🤝",
      story: "No matter where life takes us, holding your hand makes every path feel like home.",
      tilt: "2deg",
      position: "center 52%"
    },
    {
      imageUrl: "WhatsApp Image 2026-12-06 at 6.02.23 PM (1).jpeg",
      caption: "Fireworks & festival nights ✨",
      story: "Even with fireworks lighting up the sky above us, you were still the brightest part of the night.",
      tilt: "-2.5deg",
      position: "center 35%"
    },
    {
      imageUrl: "WhatsApp Image 2026-12-06 at 6.02.24 PM.jpeg",
      caption: "Never letting go 🤍",
      story: "Fingers intertwined, quiet comfort, and a promise that I am always right here with you.",
      tilt: "2deg",
      position: "center 42%"
    },
    {
      imageUrl: "WhatsApp Image 2026-12-06 at 6.02.25 PM.jpeg",
      caption: "My favorite smile 🥰",
      story: "Looking at you smiling back at me like that will forever be my favorite view in the whole world.",
      tilt: "-1.5deg",
      position: "center 28%"
    }
  ],

  // 6 "Reasons I Love You" (3D Flip Cards)
  reasons: [
    {
      number: "Reason #1",
      coverTitle: "Your Radiant Smile",
      emoji: "🌟",
      revealedTitle: "The Way You Light Up A Room",
      text: "Your smile has this effortless warmth that can melt away my longest days. When you smile, the whole world softens."
    },
    {
      number: "Reason #2",
      coverTitle: "Your Gentle Kindness",
      emoji: "🌸",
      revealedTitle: "A Pure, Empathetic Heart",
      text: "You genuinely care about the people around you and see good everywhere. Your sweet empathy inspires me constantly."
    },
    {
      number: "Reason #3",
      coverTitle: "The Way You Laugh",
      emoji: "💖",
      revealedTitle: "My Favorite Sound On Earth",
      text: "Whether it is a soft giggle or a full belly laugh that makes you hide your face, your laughter is pure music to me."
    },
    {
      number: "Reason #4",
      coverTitle: "Our Late Night Talks",
      emoji: "🌙",
      revealedTitle: "No Filter, Pure Connection",
      text: "From deep philosophy to ridiculous 2 AM memes, there is nobody else I would rather stay up past midnight with."
    },
    {
      number: "Reason #5",
      coverTitle: "How Safe You Feel",
      emoji: "🕊️",
      revealedTitle: "My Calm In Every Storm",
      text: "In a world that is fast and loud, just resting my head near you or wrapping my arms around you brings instant peace."
    },
    {
      number: "Reason #6",
      coverTitle: "Simply Everything",
      emoji: "♾️",
      revealedTitle: "Being Unapologetically You",
      text: "Your quirks, your passions, your fierce loyalty, and the magic in your eyes. I love who you are today, and who you'll become."
    }
  ],

  // Heartfelt Letter Content
  letter: {
    greeting: "Dearest",
    paragraphs: [
      "Happy Birthday to the most extraordinary person in my life.",
      "From the moment you stepped into my days, everything became brighter, warmer, and sweeter. You bring a quiet comfort when life gets chaotic, and an endless joy that makes even the most ordinary days feel like a celebration.",
      "I love the sound of your laugh, the softness of your voice, and the kindness you show to everyone around you. Thank you for being my favorite person to talk to, to laugh with, and to dream about the future with.",
      "On your special day, I hope you feel deeply cherished, valued, and loved—because you deserve all the beauty, happiness, and peace this world has to offer."
    ],
    closing: "With all my love, always and forever,",
  },

  // Final Birthday Cake Celebration Wish
  cakeMessage: "May every single wish you whispered into your heart today find its way to you in the most beautiful way. You deserve all the happiness, peace, love, and laughter this world has to offer! 🎂✨💖"
};

/* ============================================================================
   APPLICATION LOGIC & INITIALIZATION
   ============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initPersonalizedContent();
  initAmbientCanvas();
  initMemoriesGallery();
  initReasonsCards();
  initLetterInteraction();
  initCakeCandleBlowing();
  initMusicPlayer();
  initScrollAnimations();
});

/**
 * 1. Personalize text placeholders across the HTML from CONFIG
 */
function initPersonalizedContent() {
  const replaceText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Names
  replaceText("heroHerName", CONFIG.herName);
  replaceText("letterEnvelopeName", CONFIG.herName);
  replaceText("letterRecipientName", CONFIG.herName);
  replaceText("footerHerName", CONFIG.herName);
  replaceText("letterSignature", CONFIG.yourName);
  replaceText("footerYourName", CONFIG.yourName);

  // Hero details
  replaceText("badgeText", CONFIG.hero.badgeText);
  replaceText("heroSubtitle", CONFIG.hero.subtitle);
  replaceText("heroPillText", CONFIG.hero.pillText);

  // Letter
  replaceText("letterGreeting", CONFIG.letter.greeting);
  replaceText("letterClosing", CONFIG.letter.closing);
  replaceText("letterDateToday", CONFIG.birthdayDate + ", " + CONFIG.celebrationYear);
  replaceText("cakeWishMessage", CONFIG.cakeMessage);

  // Song & Lyrics
  replaceText("musicTitleText", CONFIG.music.trackTitle || "Vaaroon Forever");
  replaceText("songSectionTitle", CONFIG.music.trackTitle || "Vaaroon Forever");
  replaceText("songCardTitle", CONFIG.music.trackTitle || "Vaaroon Forever");
  if (CONFIG.music.subtitle) replaceText("songSectionSubtitle", CONFIG.music.subtitle);
  const songYoutubeLink = document.getElementById("songYoutubeLink");
  if (songYoutubeLink) {
    if (CONFIG.music.youtubeUrl) {
      songYoutubeLink.href = CONFIG.music.youtubeUrl;
      songYoutubeLink.style.display = "inline-flex";
    } else {
      songYoutubeLink.style.display = "none";
    }
  }
  const songLyricsList = document.getElementById("songLyricsList");
  if (songLyricsList && Array.isArray(CONFIG.music.lyrics) && CONFIG.music.lyrics.length > 0) {
    songLyricsList.innerHTML = CONFIG.music.lyrics
      .map(line => `<p class="lyric-line">${escapeHtml(line)}</p>`)
      .join("");
  }

  // Populate letter body
  const letterBodyEl = document.getElementById("letterBodyContent");
  if (letterBodyEl && CONFIG.letter.paragraphs.length > 0) {
    letterBodyEl.innerHTML = CONFIG.letter.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join("");
  }

  // Update Page Title
  document.title = `Happy Birthday, ${CONFIG.herName}! ✨💖`;
}

/**
 * 2. Background Canvas: Floating Pink/Gold Hearts & Twinkling Stars
 */
function initAmbientCanvas() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Particle sets
  const hearts = [];
  const stars = [];
  const heartCount = Math.min(25, Math.floor(width / 45));
  const starCount = Math.min(45, Math.floor(width / 25));

  // Initialize Hearts
  for (let i = 0; i < heartCount; i++) {
    hearts.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 14 + 10,
      speedY: Math.random() * 0.7 + 0.3,
      speedX: Math.sin(Math.random() * Math.PI) * 0.4,
      opacity: Math.random() * 0.45 + 0.2,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      color: Math.random() > 0.4 ? "#f472b6" : "#fb7185"
    });
  }

  // Initialize Stars
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 0.8,
      alpha: Math.random() * 0.7 + 0.2,
      alphaSpeed: (Math.random() * 0.02 + 0.008) * (Math.random() > 0.5 ? 1 : -1)
    });
  }

  // Draw Heart Path helper
  function drawHeart(ctx, x, y, size, rotation, color, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(0, topCurveHeight);
    // Top left curve
    ctx.bezierCurveTo(
      -size / 2, -topCurveHeight,
      -size, size / 3,
      0, size
    );
    // Top right curve
    ctx.bezierCurveTo(
      size, size / 3,
      size / 2, -topCurveHeight,
      0, topCurveHeight
    );
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.globalAlpha = opacity;
    ctx.fill();
    ctx.restore();
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw Stars
    for (let s of stars) {
      s.alpha += s.alphaSpeed;
      if (s.alpha > 0.85 || s.alpha < 0.15) s.alphaSpeed *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = "#f59e0b";
      ctx.globalAlpha = s.alpha * 0.6;
      ctx.shadowBlur = 8;
      ctx.shadowColor = "#fbbf24";
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Draw Hearts
    for (let h of hearts) {
      h.y -= h.speedY;
      h.x += Math.sin(h.y * 0.01) * 0.5;
      h.rotation += h.rotationSpeed;

      // Wrap around screen
      if (h.y < -30) {
        h.y = height + 30;
        h.x = Math.random() * width;
      }

      drawHeart(ctx, h.x, h.y, h.size, h.rotation, h.color, h.opacity);
    }

    requestAnimationFrame(animate);
  }

  animate();

  // Mouse / Touch Trail Hearts Burst (mouse hover + tap on touchscreens)
  let lastSpawn = 0;
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const now = performance.now();
    if (now - lastSpawn > 120) {
      lastSpawn = now;
      spawnPointerSparkle(e.clientX, e.clientY);
    }
  });
  window.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") {
      spawnPointerSparkle(e.clientX, e.clientY);
    }
  }, { passive: true });
}

/**
 * Creates miniature floating sparkle upon pointer movement
 */
function spawnPointerSparkle(x, y) {
  const el = document.createElement("div");
  const emojis = ["✨", "💖", "🌸", "⭐", "💫"];
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.position = "fixed";
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.pointerEvents = "none";
  el.style.zIndex = "9999";
  el.style.fontSize = `${Math.random() * 10 + 14}px`;
  el.style.transform = "translate(-50%, -50%) scale(0.8)";
  el.style.transition = "transform 0.8s ease-out, opacity 0.8s ease-out";
  document.body.appendChild(el);

  requestAnimationFrame(() => {
    const deltaY = -(Math.random() * 40 + 20);
    const deltaX = (Math.random() - 0.5) * 30;
    el.style.transform = `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px)) scale(1.3) rotate(${Math.random() * 30 - 15}deg)`;
    el.style.opacity = "0";
  });

  setTimeout(() => el.remove(), 850);
}

/**
 * 3. Memories Polaroid Grid & Lightbox
 */
function initMemoriesGallery() {
  const grid = document.getElementById("polaroidGrid");
  const modal = document.getElementById("lightboxModal");
  const overlay = document.getElementById("lightboxOverlay");
  const closeBtn = document.getElementById("lightboxClose");
  const modalImg = document.getElementById("lightboxImg");
  const modalCaption = document.getElementById("lightboxCaption");
  const modalDate = document.getElementById("lightboxDate");
  const modalStory = document.getElementById("lightboxStory");
  const heartBtn = document.getElementById("lightboxHeartBtn");

  if (!grid) return;

  // Render cards
  CONFIG.memories.forEach((mem, index) => {
    const card = document.createElement("div");
    card.className = "polaroid-item";
    card.style.setProperty("--tilt", mem.tilt || "0deg");
    card.style.setProperty("--tape-tilt", index % 2 === 0 ? "-3deg" : "3deg");

    card.innerHTML = `
      <div class="polaroid-tape"></div>
      <div class="polaroid-img-wrapper">
        <img class="polaroid-img" src="${escapeHtml(mem.imageUrl)}" alt="${escapeHtml(mem.caption)}" style="object-position: ${escapeHtml(mem.position || "center 25%")};" loading="lazy" />
      </div>
      <div class="polaroid-caption-area">
        <h3 class="polaroid-caption">${escapeHtml(mem.caption)}</h3>
        ${mem.date ? `<span class="polaroid-date">${escapeHtml(mem.date)}</span>` : ""}
      </div>
    `;

    card.addEventListener("click", () => {
      openLightbox(mem);
    });

    grid.appendChild(card);
  });

  function openLightbox(mem) {
    if (!modal) return;
    modalImg.src = mem.imageUrl;
    modalImg.alt = mem.caption || "Memory photo";
    modalCaption.textContent = mem.caption;
    if (modalDate) {
      modalDate.textContent = mem.date || "";
      modalDate.style.display = mem.date ? "block" : "none";
    }
    modalStory.textContent = mem.story || "A moment to remember forever.";
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }

  if (overlay) overlay.addEventListener("click", closeLightbox);
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("active")) {
      closeLightbox();
    }
  });

  if (heartBtn) {
    heartBtn.addEventListener("click", (e) => {
      triggerConfetti(e.clientX, e.clientY);
      spawnFloatingHeartBurst(e.clientX, e.clientY);
    });
  }
}

/**
 * 4. "Reasons I Love You" (3D Flip Cards Grid)
 */
function initReasonsCards() {
  const grid = document.getElementById("reasonsGrid");
  const trackerFill = document.getElementById("trackerFill");
  const reasonsCount = document.getElementById("reasonsCount");
  const revealAllBtn = document.getElementById("revealAllReasonsBtn");
  const resetBtn = document.getElementById("resetReasonsBtn");

  if (!grid) return;

  const total = CONFIG.reasons.length;
  let flippedSet = new Set();

  function updateTracker() {
    const count = flippedSet.size;
    if (reasonsCount) reasonsCount.textContent = `${count} / ${total}`;
    if (trackerFill) trackerFill.style.width = `${(count / total) * 100}%`;
  }

  CONFIG.reasons.forEach((r, idx) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.dataset.index = idx;

    card.innerHTML = `
      <div class="flip-card-inner">
        <!-- Back of card (unopened initial view) -->
        <div class="flip-card-front">
          <div class="card-cover-icon">💌</div>
          <span class="card-number">${escapeHtml(r.number || `Reason #${idx + 1}`)}</span>
          <h3 class="card-cover-title">${escapeHtml(r.coverTitle)}</h3>
          <span class="card-hint">Tap to uncover 💫</span>
        </div>

        <!-- Front of card (revealed message) -->
        <div class="flip-card-back">
          <div class="card-revealed-emoji">${r.emoji || "💖"}</div>
          <h4 class="card-revealed-title">${escapeHtml(r.revealedTitle)}</h4>
          <p class="card-revealed-text">${escapeHtml(r.text)}</p>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      const isFlipped = card.classList.toggle("flipped");
      if (isFlipped) {
        flippedSet.add(idx);
        playChimeSound();
        spawnFloatingHeartBurst(card.getBoundingClientRect().left + 100, card.getBoundingClientRect().top + 50);
      } else {
        flippedSet.delete(idx);
      }
      updateTracker();
    });

    grid.appendChild(card);
  });

  if (revealAllBtn) {
    revealAllBtn.addEventListener("click", () => {
      document.querySelectorAll(".flip-card").forEach((c, i) => {
        c.classList.add("flipped");
        flippedSet.add(i);
      });
      updateTracker();
      playChimeSound();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      document.querySelectorAll(".flip-card").forEach((c) => {
        c.classList.remove("flipped");
      });
      flippedSet.clear();
      updateTracker();
    });
  }

  updateTracker();
}

/**
 * 5. Heartfelt Birthday Letter (Envelope Wax Seal Interaction)
 */
function initLetterInteraction() {
  const envelopeCard = document.getElementById("envelopeCard");
  const openLetterBtn = document.getElementById("openLetterBtn");
  const stationeryLetter = document.getElementById("stationeryLetter");
  const foldLetterBtn = document.getElementById("foldLetterBtn");

  if (openLetterBtn && stationeryLetter && envelopeCard) {
    openLetterBtn.addEventListener("click", () => {
      // Trigger romantic paper sound chime and confetti
      playChimeSound();
      triggerConfetti();

      envelopeCard.style.display = "none";
      stationeryLetter.style.display = "block";
      stationeryLetter.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  if (foldLetterBtn && stationeryLetter && envelopeCard) {
    foldLetterBtn.addEventListener("click", () => {
      stationeryLetter.style.display = "none";
      envelopeCard.style.display = "block";
      envelopeCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}

/**
 * 6. Interactive Birthday Cake & Candle Blowing
 */
function initCakeCandleBlowing() {
  const blowBtn = document.getElementById("blowCandlesBtn");
  const relightBtn = document.getElementById("relightCandlesBtn");
  const flames = [
    document.getElementById("flame1"),
    document.getElementById("flame2"),
    document.getElementById("flame3")
  ];
  const celebrationModal = document.getElementById("celebrationModal");
  const closeCelebrationBtn = document.getElementById("closeCelebrationBtn");
  const celebrationBackdrop = document.getElementById("celebrationBackdrop");
  const blowButtonText = document.getElementById("blowButtonText");

  let blownOut = false;

  function blowCandles() {
    if (blownOut) return;
    blownOut = true;

    // Extinguish flames with smoke effect
    flames.forEach((flame) => {
      if (flame) flame.classList.add("extinguished");
    });

    // Sound effect (synthesized whoosh & celebration melody)
    playWhooshSound();

    if (blowButtonText) blowButtonText.textContent = "Candles Extinguished! ✨";
    if (blowBtn) blowBtn.style.display = "none";
    if (relightBtn) relightBtn.style.display = "inline-flex";

    // Grand celebration confetti shower
    setTimeout(() => {
      triggerCelebrationConfetti();
      playChimeSound();
    }, 400);

    // Reveal Celebration Modal
    setTimeout(() => {
      if (celebrationModal) {
        celebrationModal.classList.add("active");
        celebrationModal.setAttribute("aria-hidden", "false");
      }
    }, 1200);
  }

  function relightCandles() {
    blownOut = false;
    flames.forEach((flame) => {
      if (flame) flame.classList.remove("extinguished");
    });
    if (blowButtonText) blowButtonText.textContent = "Make a Wish & Blow Out Candles";
    if (blowBtn) blowBtn.style.display = "inline-flex";
    if (relightBtn) relightBtn.style.display = "none";
    playChimeSound();
  }

  if (blowBtn) blowBtn.addEventListener("click", blowCandles);
  if (relightBtn) relightBtn.addEventListener("click", relightCandles);

  const closeModal = () => {
    if (celebrationModal) {
      celebrationModal.classList.remove("active");
      celebrationModal.setAttribute("aria-hidden", "true");
    }
  };

  if (closeCelebrationBtn) closeCelebrationBtn.addEventListener("click", closeModal);
  if (celebrationBackdrop) celebrationBackdrop.addEventListener("click", closeModal);
}

/**
 * 7. Music Player (Audio Element or Dreamy Web Audio Synthesizer)
 */
let audioCtx = null;
let isPlayingSynth = false;
let synthInterval = null;

function extractYouTubeId(url) {
  if (!url) return "";
  const match = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  return match ? match[1] : "";
}

function initMusicPlayer() {
  const musicBtn = document.getElementById("musicBtn");
  const vinylRecord = document.getElementById("vinylRecord");
  const musicTitleText = document.getElementById("musicTitleText");
  const musicStatusText = document.getElementById("musicStatusText");
  const bgMusic = document.getElementById("bgMusic");
  const heroMusicToggleBtn = document.getElementById("heroMusicToggleBtn");
  const heroMusicLabel = document.getElementById("heroMusicLabel");
  const openSurpriseBtn = document.getElementById("openSurpriseBtn");
  const songCardPlayBtn = document.getElementById("songCardPlayBtn");
  const songCardBtnLabel = document.getElementById("songCardBtnLabel");
  const songCardDisc = document.getElementById("songCardDisc");
  const songCardStatus = document.getElementById("songCardStatus");
  const songVideoWrap = document.getElementById("songVideoWrap");

  let isPlaying = false;
  let audioFailed = false;
  let ytFailed = false;
  let ytReady = false;
  let ytPlayer = null;
  let pendingPlay = false;
  let lyricTimer = null;
  let activeLyricIdx = 0;

  const hasCustomAudio = !!CONFIG.music.audioUrl;
  const ytVideoId = extractYouTubeId(CONFIG.music.youtubeUrl);

  if (musicTitleText) musicTitleText.textContent = CONFIG.music.trackTitle || "Romantic Track";

  function setPlayingUI(playing) {
    isPlaying = playing;
    if (vinylRecord) vinylRecord.classList.toggle("spinning", playing);
    if (songCardDisc) songCardDisc.classList.toggle("spinning", playing);
    if (musicStatusText) musicStatusText.textContent = playing ? "Playing 🎵" : "Paused";
    if (heroMusicLabel) heroMusicLabel.textContent = playing ? "Pause Music" : "Play Music";
    if (songCardBtnLabel) songCardBtnLabel.textContent = playing ? "Pause Song ⏸" : "Play Song 🎵";
    if (songCardStatus) songCardStatus.textContent = playing ? "Now playing for you 💖" : "Paused";
    if (playing) startLyricHighlight();
    else stopLyricHighlight();
  }

  // Load YouTube IFrame API if youtubeUrl is configured and no custom MP3 override
  if (!hasCustomAudio && ytVideoId && document.getElementById("ytPlayerMount")) {
    if (songVideoWrap) songVideoWrap.style.display = "block";

    const createYTPlayer = () => {
      try {
        const playerVars = {
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          loop: 1,
          playlist: ytVideoId
        };
        if (window.location.protocol.startsWith("http")) {
          playerVars.origin = window.location.origin;
        }
        ytPlayer = new window.YT.Player("ytPlayerMount", {
          videoId: ytVideoId,
          playerVars,
          events: {
            onReady: () => {
              ytReady = true;
              if (pendingPlay && !ytFailed) {
                pendingPlay = false;
                stopRomanticSynth();
                ytPlayer.playVideo();
              }
            },
            onStateChange: (event) => {
              if (event.data === window.YT.PlayerState.PLAYING) {
                stopRomanticSynth();
                setPlayingUI(true);
              } else if (event.data === window.YT.PlayerState.PAUSED) {
                setPlayingUI(false);
              } else if (event.data === window.YT.PlayerState.ENDED) {
                ytPlayer.playVideo();
              }
            },
            onError: () => {
              ytFailed = true;
              if (songVideoWrap) songVideoWrap.style.display = "none";
              if (isPlaying || pendingPlay) {
                pendingPlay = false;
                startRomanticSynth();
              }
            }
          }
        });
      } catch (e) {
        ytFailed = true;
        if (songVideoWrap) songVideoWrap.style.display = "none";
      }
    };

    if (window.YT && window.YT.Player) {
      createYTPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === "function") prevReady();
        createYTPlayer();
      };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.onerror = () => {
        ytFailed = true;
        if (songVideoWrap) songVideoWrap.style.display = "none";
      };
      document.head.appendChild(tag);
    }
  }

  const hasLoopClip =
    hasCustomAudio &&
    typeof CONFIG.music.loopStart === "number" &&
    typeof CONFIG.music.loopEnd === "number" &&
    CONFIG.music.loopEnd > CONFIG.music.loopStart;

  let clipPollTimer = null;

  function syncClipPlayback() {
    if (!isPlaying || !hasCustomAudio || !bgMusic || audioFailed || !hasLoopClip) return;

    if (bgMusic.currentTime >= CONFIG.music.loopEnd) {
      bgMusic.currentTime = CONFIG.music.loopStart;
      if (bgMusic.paused) bgMusic.play().catch(() => {});
    }

    const cues = Array.isArray(CONFIG.music.lyricCues) ? CONFIG.music.lyricCues : null;
    const lines = document.querySelectorAll("#songLyricsList .lyric-line");
    if (cues && lines.length) {
      const elapsed = Math.max(0, bgMusic.currentTime - CONFIG.music.loopStart);
      let idx = 0;
      for (let i = 0; i < cues.length; i++) {
        if (elapsed >= cues[i]) idx = i;
      }
      lines.forEach((l, i) => l.classList.toggle("active-lyric", i === idx));
    }
  }

  if (hasCustomAudio && bgMusic) {
    bgMusic.src = CONFIG.music.audioUrl;
    if (hasLoopClip) {
      bgMusic.loop = false;
      bgMusic.addEventListener("loadedmetadata", () => {
        if (bgMusic.currentTime < CONFIG.music.loopStart || bgMusic.currentTime >= CONFIG.music.loopEnd) {
          bgMusic.currentTime = CONFIG.music.loopStart;
        }
      });
      bgMusic.addEventListener("timeupdate", syncClipPlayback);
      bgMusic.addEventListener("ended", () => {
        if (!isPlaying) return;
        bgMusic.currentTime = CONFIG.music.loopStart;
        bgMusic.play().catch(() => {});
      });
    }
    bgMusic.addEventListener("error", () => {
      audioFailed = true;
      if (isPlaying) startRomanticSynth();
    });
  }

  function startLyricHighlight() {
    const lines = document.querySelectorAll("#songLyricsList .lyric-line");
    if (!lines.length) return;
    if (hasLoopClip && !audioFailed) {
      syncClipPlayback();
      if (clipPollTimer) clearInterval(clipPollTimer);
      clipPollTimer = setInterval(syncClipPlayback, 150);
      return;
    }
    lines.forEach((l, i) => l.classList.toggle("active-lyric", i === activeLyricIdx % lines.length));
    if (lyricTimer) clearInterval(lyricTimer);
    lyricTimer = setInterval(() => {
      if (!isPlaying) return;
      activeLyricIdx = (activeLyricIdx + 1) % lines.length;
      lines.forEach((l, i) => l.classList.toggle("active-lyric", i === activeLyricIdx));
    }, 3200);
  }

  function stopLyricHighlight() {
    if (lyricTimer) {
      clearInterval(lyricTimer);
      lyricTimer = null;
    }
    if (clipPollTimer) {
      clearInterval(clipPollTimer);
      clipPollTimer = null;
    }
    document.querySelectorAll("#songLyricsList .lyric-line").forEach(l => l.classList.remove("active-lyric"));
  }

  function toggleMusic() {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }

  function playMusic() {
    setPlayingUI(true);

    if (hasCustomAudio && bgMusic && !audioFailed) {
      if (hasLoopClip && bgMusic.readyState >= 1) {
        if (bgMusic.currentTime < CONFIG.music.loopStart || bgMusic.currentTime >= CONFIG.music.loopEnd) {
          bgMusic.currentTime = CONFIG.music.loopStart;
        }
      }
      bgMusic.play().then(() => {
        if (hasLoopClip && (bgMusic.currentTime < CONFIG.music.loopStart || bgMusic.currentTime >= CONFIG.music.loopEnd)) {
          bgMusic.currentTime = CONFIG.music.loopStart;
        }
        syncClipPlayback();
      }).catch(() => {
        startRomanticSynth();
      });
    } else if (ytVideoId && !ytFailed) {
      if (ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
        ytPlayer.playVideo();
      } else {
        pendingPlay = true;
      }
    } else {
      startRomanticSynth();
    }
  }

  function pauseMusic() {
    pendingPlay = false;
    setPlayingUI(false);

    if (hasCustomAudio && bgMusic) {
      bgMusic.pause();
    }
    if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === "function") {
      ytPlayer.pauseVideo();
    }
    stopRomanticSynth();
  }

  if (musicBtn) musicBtn.addEventListener("click", toggleMusic);
  if (heroMusicToggleBtn) heroMusicToggleBtn.addEventListener("click", toggleMusic);
  if (songCardPlayBtn) songCardPlayBtn.addEventListener("click", toggleMusic);

  // When user clicks "Open Your Surprise", start music smoothly and trigger confetti
  if (openSurpriseBtn) {
    openSurpriseBtn.addEventListener("click", () => {
      if (!isPlaying) playMusic();
      triggerConfetti();
      const memoriesSection = document.getElementById("memories");
      if (memoriesSection) {
        memoriesSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

/**
 * Dreamy Web Audio Music Box Synthesizer
 * Plays an enchanting, soft arpeggiated romantic melody
 */
function startRomanticSynth() {
  if (isPlayingSynth) return;
  isPlayingSynth = true;

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Pentatonic romantic notes (C, D, E, G, A, C5, D5, E5, G5)
    const melody = [
      523.25, 659.25, 783.99, 1046.50, // C5, E5, G5, C6
      587.33, 698.46, 880.00, 1174.66, // D5, F5, A5, D6
      659.25, 783.99, 987.77, 1318.51, // E5, G5, B5, E6
      523.25, 783.99, 880.00, 1046.50  // C5, G5, A5, C6
    ];

    let noteIdx = 0;

    synthInterval = setInterval(() => {
      if (!isPlayingSynth || !audioCtx) return;
      playMusicBoxNote(melody[noteIdx % melody.length]);
      noteIdx++;
    }, 420);

  } catch (e) {
    console.warn("Web Audio not supported or blocked", e);
  }
}

function stopRomanticSynth() {
  isPlayingSynth = false;
  if (synthInterval) {
    clearInterval(synthInterval);
    synthInterval = null;
  }
}

function playMusicBoxNote(freq) {
  try {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    // Gentle bell-like decay
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 1.25);
  } catch (err) { }
}

/**
 * Sound FX: Soft Chime
 */
function playChimeSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const notes = [659.25, 880.0, 1046.5]; // E5, A5, C6
    notes.forEach((freq, i) => {
      setTimeout(() => {
        playMusicBoxNote(freq);
      }, i * 90);
    });
  } catch (e) { }
}

/**
 * Sound FX: Soft candle blow whoosh
 */
function playWhooshSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const bufferSize = audioCtx.sampleRate * 0.4;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1; // White noise
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(800, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.35);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    noise.start();
  } catch (e) { }
}

/**
 * 8. Confetti FX: Uses canvas-confetti with internal graceful fallback
 */
function triggerConfetti(originX, originY) {
  if (typeof confetti === "function") {
    const x = originX ? originX / window.innerWidth : 0.5;
    const y = originY ? originY / window.innerHeight : 0.6;

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { x, y },
      colors: ["#ec4899", "#f472b6", "#f59e0b", "#fbbf24", "#ffffff"],
      shapes: ["circle", "square"],
      disableForReducedMotion: true
    });
  }
}

function triggerCelebrationConfetti() {
  if (typeof confetti === "function") {
    const end = Date.now() + 2500;
    const colors = ["#ec4899", "#f59e0b", "#db2777", "#fbbf24", "#fda4af"];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }
}

/**
 * Creates animated floating heart bursts when clicking photos or cards
 */
function spawnFloatingHeartBurst(x, y) {
  const container = document.body;
  const count = 6;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");
    heart.textContent = ["💖", "💕", "✨", "🌸"][Math.floor(Math.random() * 4)];
    heart.style.position = "fixed";
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.fontSize = `${Math.random() * 12 + 18}px`;
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";
    heart.style.transition = "transform 1s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 1s ease";

    container.appendChild(heart);

    const angle = (Math.PI * 2 * i) / count;
    const distance = Math.random() * 50 + 40;
    const destX = Math.cos(angle) * distance;
    const destY = Math.sin(angle) * distance - 40;

    requestAnimationFrame(() => {
      heart.style.transform = `translate(${destX}px, ${destY}px) scale(1.4)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 1050);
  }
}

/**
 * 9. Scroll Animations & Back to Top
 */
function initScrollAnimations() {
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Initial greeting confetti after load
  window.addEventListener("load", () => {
    setTimeout(() => {
      triggerConfetti();
    }, 600);
  });
}

/**
 * Utility: HTML escape helper to prevent XSS
 */
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
