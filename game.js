/* ==========================================================================
   JEPANESE x KOREAN GRAVITY MATCH — ENHYPEN EDITION
   Logika Game Murni (Vanilla JavaScript)
   - 7 Level bertema member ENHYPEN (10 soal per level = 70 soal total)
   - Sistem penulisan: Jepang (Romaji), Korea (Romanisasi), Indonesia
   - Mesin fisika bola anti-gravitasi + garis laser SVG real-time
   - Audio Web API legal bebas hak cipta (BGM futuristik + SFX)
   ========================================================================== */

(() => {
  'use strict';

  /* ========================================================================
     1. DATA 7 LEVEL & KOSAKATA (100% HURUF LATIN — TANPA HIRAGANA/HANGUL)
     ======================================================================== */
  const LEVELS = [
    {
      id: 1,
      member: 'Jungwon',
      photo: 'assets/jungwon.jpg',
      theme: 'Perkenalan',
      activeTriads: 2, // Jumlah pasangan aktif di layar sekaligus
      speed: 24,       // Kecepatan gerak bola (px/detik)
      words: [
        { id: 'l1_1', jp: 'Konnichiwa', kr: 'Annyeonghaseyo', indo: 'Halo' },
        { id: 'l1_2', jp: 'Namae', kr: 'Ireum', indo: 'Nama' },
        { id: 'l1_3', jp: 'Watashi', kr: 'Jeo', indo: 'Saya' },
        { id: 'l1_4', jp: 'Tomodachi', kr: 'Chingu', indo: 'Teman' },
        { id: 'l1_5', jp: 'Arigatou', kr: 'Gamsahamnida', indo: 'Terima kasih' },
        { id: 'l1_6', jp: 'Ohayou', kr: 'Joeun achim', indo: 'Selamat pagi' },
        { id: 'l1_7', jp: 'Sayounara', kr: 'Annyeonghi gaseyo', indo: 'Selamat tinggal' },
        { id: 'l1_8', jp: 'Gomennasai', kr: 'Mianhamnida', indo: 'Maaf' },
        { id: 'l1_9', jp: 'Sumimasen', kr: 'Sillyehamnida', indo: 'Permisi' },
        { id: 'l1_10', jp: 'Jaa ne', kr: 'Tto mannayo', indo: 'Sampai jumpa' }
      ]
    },
    {
      id: 2,
      member: 'Heeseung',
      photo: 'assets/heeseung.jpg',
      theme: 'Kehidupan Sehari-hari',
      activeTriads: 2,
      speed: 28,
      words: [
        { id: 'l2_1', jp: 'Taberu', kr: 'Meokda', indo: 'Makan' },
        { id: 'l2_2', jp: 'Nomu', kr: 'Masida', indo: 'Minum' },
        { id: 'l2_3', jp: 'Neru', kr: 'Jada', indo: 'Tidur' },
        { id: 'l2_4', jp: 'Benkyou', kr: 'Gongbu', indo: 'Belajar' },
        { id: 'l2_5', jp: 'Yomu', kr: 'Ikda', indo: 'Membaca' },
        { id: 'l2_6', jp: 'Kaku', kr: 'Sseuda', indo: 'Menulis' },
        { id: 'l2_7', jp: 'Aruku', kr: 'Geotda', indo: 'Berjalan' },
        { id: 'l2_8', jp: 'Hashiru', kr: 'Ttwida', indo: 'Berlari' },
        { id: 'l2_9', jp: 'Kiku', kr: 'Deutda', indo: 'Mendengar' },
        { id: 'l2_10', jp: 'Miru', kr: 'Boda', indo: 'Melihat' }
      ]
    },
    {
      id: 3,
      member: 'Jay',
      photo: 'assets/jay.jpg',
      theme: 'Benda dan Lingkungan',
      activeTriads: 3,
      speed: 30,
      words: [
        { id: 'l3_1', jp: 'Hon', kr: 'Chaek', indo: 'Buku' },
        { id: 'l3_2', jp: 'Ie', kr: 'Jip', indo: 'Rumah' },
        { id: 'l3_3', jp: 'Gakkou', kr: 'Hakgyo', indo: 'Sekolah' },
        { id: 'l3_4', jp: 'Tsukue', kr: 'Chaeksang', indo: 'Meja' },
        { id: 'l3_5', jp: 'Isu', kr: 'Uija', indo: 'Kursi' },
        { id: 'l3_6', jp: 'Doa', kr: 'Mun', indo: 'Pintu' },
        { id: 'l3_7', jp: 'Mado', kr: 'Changmun', indo: 'Jendela' },
        { id: 'l3_8', jp: 'Kaban', kr: 'Gabang', indo: 'Tas' },
        { id: 'l3_9', jp: 'Pen', kr: 'Bolpen', indo: 'Pulpen' },
        { id: 'l3_10', jp: 'Sora', kr: 'Haneul', indo: 'Langit' }
      ]
    },
    {
      id: 4,
      member: 'Jake',
      photo: 'assets/jake.jpg',
      theme: 'Perasaan',
      activeTriads: 3,
      speed: 33,
      words: [
        { id: 'l4_1', jp: 'Ureshii', kr: 'Gippeuda', indo: 'Senang' },
        { id: 'l4_2', jp: 'Kanashii', kr: 'Seulpeuda', indo: 'Sedih' },
        { id: 'l4_3', jp: 'Ai', kr: 'Sarang', indo: 'Cinta' },
        { id: 'l4_4', jp: 'Shiawase', kr: 'Haengbok', indo: 'Bahagia' },
        { id: 'l4_5', jp: 'Kowai', kr: 'Museopda', indo: 'Takut' },
        { id: 'l4_6', jp: 'Okoru', kr: 'Hwanada', indo: 'Marah' },
        { id: 'l4_7', jp: 'Tsukareta', kr: 'Pigonhada', indo: 'Lelah' },
        { id: 'l4_8', jp: 'Koishii', kr: 'Geuripda', indo: 'Rindu' },
        { id: 'l4_9', jp: 'Ochitsuku', kr: 'Chabunhada', indo: 'Tenang' },
        { id: 'l4_10', jp: 'Genki', kr: 'Hwalgi', indo: 'Semangat' }
      ]
    },
    {
      id: 5,
      member: 'Sunghoon',
      photo: 'assets/sunghoon.jpg',
      theme: 'Waktu dan Aktivitas',
      activeTriads: 3,
      speed: 36,
      words: [
        { id: 'l5_1', jp: 'Kyou', kr: 'Oneul', indo: 'Hari ini' },
        { id: 'l5_2', jp: 'Ashita', kr: 'Naeil', indo: 'Besok' },
        { id: 'l5_3', jp: 'Kinou', kr: 'Eoje', indo: 'Kemarin' },
        { id: 'l5_4', jp: 'Asa', kr: 'Achim', indo: 'Pagi' },
        { id: 'l5_5', jp: 'Yoru', kr: 'Bam', indo: 'Malam' },
        { id: 'l5_6', jp: 'Hiru', kr: 'Nat', indo: 'Siang' },
        { id: 'l5_7', jp: 'Yuugata', kr: 'Jeonyeok', indo: 'Sore' },
        { id: 'l5_8', jp: 'Ima', kr: 'Jigeum', indo: 'Sekarang' },
        { id: 'l5_9', jp: 'Asobu', kr: 'Nolda', indo: 'Bermain' },
        { id: 'l5_10', jp: 'Odoru', kr: 'Chumchuda', indo: 'Menari' }
      ]
    },
    {
      id: 6,
      member: 'Sunoo',
      photo: 'assets/sunoo.jpg',
      theme: 'Makanan dan Minuman',
      activeTriads: 3,
      speed: 39,
      words: [
        { id: 'l6_1', jp: 'Mizu', kr: 'Mul', indo: 'Air' },
        { id: 'l6_2', jp: 'Gohan', kr: 'Bap', indo: 'Nasi' },
        { id: 'l6_3', jp: 'Pan', kr: 'Ppang', indo: 'Roti' },
        { id: 'l6_4', jp: 'Gyuunyuu', kr: 'Uyu', indo: 'Susu' },
        { id: 'l6_5', jp: 'Kudamono', kr: 'Gwail', indo: 'Buah' },
        { id: 'l6_6', jp: 'Ocha', kr: 'Cha', indo: 'Teh' },
        { id: 'l6_7', jp: 'Koohii', kr: 'Keopi', indo: 'Kopi' },
        { id: 'l6_8', jp: 'Niku', kr: 'Gogi', indo: 'Daging' },
        { id: 'l6_9', jp: 'Ringo', kr: 'Sagwa', indo: 'Apel' },
        { id: 'l6_10', jp: 'Oishii', kr: 'Masitda', indo: 'Enak' }
      ]
    },
    {
      id: 7,
      member: 'Ni-ki',
      photo: 'assets/niki.jpg',
      theme: 'Tantangan Campuran',
      activeTriads: 4, // 12 bola sekaligus untuk tantangan akhir!
      speed: 44,
      words: [
        { id: 'l7_1', jp: 'Arigatou', kr: 'Gamsahamnida', indo: 'Terima kasih' },
        { id: 'l7_2', jp: 'Sayounara', kr: 'Annyeonghi gaseyo', indo: 'Selamat tinggal' },
        { id: 'l7_3', jp: 'Benkyou', kr: 'Gongbu', indo: 'Belajar' },
        { id: 'l7_4', jp: 'Kiku', kr: 'Deutda', indo: 'Mendengar' },
        { id: 'l7_5', jp: 'Gakkou', kr: 'Hakgyo', indo: 'Sekolah' },
        { id: 'l7_6', jp: 'Mado', kr: 'Changmun', indo: 'Jendela' },
        { id: 'l7_7', jp: 'Shiawase', kr: 'Haengbok', indo: 'Bahagia' },
        { id: 'l7_8', jp: 'Tsukareta', kr: 'Pigonhada', indo: 'Lelah' },
        { id: 'l7_9', jp: 'Kinou', kr: 'Eoje', indo: 'Kemarin' },
        { id: 'l7_10', jp: 'Gyuunyuu', kr: 'Uyu', indo: 'Susu' }
      ]
    }
  ];

  // Konstanta skor & penyimpanan lokal
  const POINTS_CORRECT = 100;
  const POINTS_PERFECT_BONUS = 50;
  const STORAGE_KEY = 'enhypen_jp_kr_gravity_save_v1';

  /* ========================================================================
     2. MESIN AUDIO: MP3 LATAR (HTML <audio>) + EFEK SUARA (WEB AUDIO API)
     - Musik latar memakai file milik pengguna: assets/audio/background.mp3
     - Tidak ada musik sintetis bawaan
     ======================================================================== */
  const MUSIC_VOLUME_KEY = 'nikko_music_volume_v1';

  class AudioEngine {
    constructor() {
      // Elemen HTML <audio> tunggal agar musik tidak bertumpuk atau berhenti saat pindah level
      this.bgMusic = document.getElementById('bgMusic');
      this.musicEnabled = true;
      this.musicVolume = this._loadSavedVolume();
      this._playPending = false;
      this.onMusicStateChange = null;

      if (this.bgMusic) {
        this.bgMusic.loop = true;
        this.bgMusic.volume = this.musicVolume / 100;
        this.bgMusic.addEventListener('play', () => this._notifyState());
        this.bgMusic.addEventListener('pause', () => this._notifyState());
        this.bgMusic.addEventListener('ended', () => this._notifyState());
        this.bgMusic.addEventListener('error', () => {
          console.warn('File musik assets/audio/background.mp3 gagal dimuat.');
          this._notifyState();
        });
      }

      // Context Web Audio API khusus untuk efek suara (SFX) klik/benar/salah
      this.ctx = null;
      this.sfxGain = null;
      this.sfxOn = true;
    }

    _loadSavedVolume() {
      try {
        const raw = localStorage.getItem(MUSIC_VOLUME_KEY);
        if (raw === null) return 65;
        const val = Math.round(Number(raw));
        if (Number.isNaN(val)) return 65;
        return Math.max(0, Math.min(100, val));
      } catch {
        return 65;
      }
    }

    _saveVolume(percent) {
      try {
        localStorage.setItem(MUSIC_VOLUME_KEY, String(percent));
      } catch {
        // Abaikan jika browser memblokir storage
      }
    }

    _notifyState() {
      if (typeof this.onMusicStateChange === 'function') {
        this.onMusicStateChange();
      }
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxOn ? 0.6 : 0;
      this.sfxGain.connect(this.ctx.destination);
    }

    unlock() {
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    isMusicPlaying() {
      return Boolean(this.bgMusic && !this.bgMusic.paused && !this.bgMusic.ended && this.musicEnabled);
    }

    // Putar MP3 hanya jika belum sedang diputar (mencegah pemutaran bertumpuk)
    startBgMusic() {
      if (!this.bgMusic || !this.musicEnabled) return;
      if (!this.bgMusic.paused || this._playPending) return;

      this.bgMusic.loop = true;
      this.bgMusic.volume = this.musicVolume / 100;
      this._playPending = true;

      const playPromise = this.bgMusic.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            this._playPending = false;
            this._notifyState();
          })
          .catch(() => {
            this._playPending = false;
            this._notifyState();
          });
      } else {
        this._playPending = false;
        this._notifyState();
      }
    }

    pauseBgMusic() {
      if (!this.bgMusic) return;
      if (!this.bgMusic.paused) {
        this.bgMusic.pause();
      }
      this._notifyState();
    }

    toggleMusic() {
      this.unlock();
      if (this.musicEnabled && this.isMusicPlaying()) {
        this.musicEnabled = false;
        this.pauseBgMusic();
      } else {
        this.musicEnabled = true;
        this.startBgMusic();
      }
      this._notifyState();
      return this.musicEnabled;
    }

    setMusicVolume(percent) {
      const clamped = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
      this.musicVolume = clamped;
      if (this.bgMusic) {
        this.bgMusic.volume = clamped / 100;
      }
      this._saveVolume(clamped);
      this._notifyState();
      return clamped;
    }

    toggleSfx() {
      this.unlock();
      this.sfxOn = !this.sfxOn;
      if (this.sfxGain && this.ctx) {
        this.sfxGain.gain.setTargetAtTime(this.sfxOn ? 0.6 : 0, this.ctx.currentTime, 0.03);
      }
      if (this.sfxOn) this.playUiClick();
      return this.sfxOn;
    }

    // ---- Efek Suara (SFX) ----
    _tone(freq, dur, type = 'sine', vol = 0.2, slideTo = null, delay = 0) {
      if (!this.sfxOn || !this.ctx) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      }
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    }

    playUiClick() {
      this.unlock();
      this._tone(640, 0.07, 'triangle', 0.16, 860);
    }

    playOrbSelect(lang) {
      this.unlock();
      const base = lang === 'jp' ? 540 : lang === 'kr' ? 460 : 620;
      this._tone(base, 0.11, 'sine', 0.22, base * 1.28);
      this._tone(base * 1.5, 0.08, 'triangle', 0.09, base * 1.8, 0.02);
    }

    playOrbDeselect() {
      this.unlock();
      this._tone(420, 0.09, 'sine', 0.15, 290);
    }

    playMatchCorrect() {
      this.unlock();
      this._tone(523.25, 0.22, 'triangle', 0.24, null, 0);
      this._tone(659.25, 0.24, 'triangle', 0.24, null, 0.06);
      this._tone(783.99, 0.28, 'sine', 0.26, null, 0.12);
      this._tone(1046.5, 0.42, 'sine', 0.22, 1174.66, 0.18);
    }

    playMatchWrong() {
      this.unlock();
      this._tone(195, 0.22, 'sawtooth', 0.18, 125, 0);
      this._tone(155, 0.28, 'sawtooth', 0.18, 98, 0.1);
    }

    playLevelComplete(isPerfect) {
      this.unlock();
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((n, i) => {
        this._tone(n, 0.34, 'triangle', 0.22, null, i * 0.09);
      });
      if (isPerfect) {
        this._tone(1108.73, 0.45, 'sine', 0.22, null, 0.38);
        this._tone(1318.51, 0.55, 'sine', 0.24, null, 0.48);
      }
    }

    playGrandVictory() {
      this.unlock();
      const melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51];
      const delays = [0, 0.11, 0.22, 0.35, 0.52, 0.65, 0.8];
      melody.forEach((freq, i) => {
        this._tone(freq, 0.55, i % 2 === 0 ? 'triangle' : 'sine', 0.24, null, delays[i]);
      });
    }
  }

  const audio = new AudioEngine();

  /* ========================================================================
     3. PARTIKEL BACKGROUND, LEDAKAN CAHAYA & CONFETTI KEMENANGAN
     ======================================================================== */
  const bgCanvas = document.getElementById('bgParticleCanvas');
  const bgCtx = bgCanvas.getContext('2d');
  const fxCanvas = document.getElementById('fxCanvas');
  const fxCtx = fxCanvas.getContext('2d');

  let bgParticles = [];
  let fxParticles = [];
  let fxShockwaves = [];
  let confettiPieces = [];
  let confettiActive = false;

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    [bgCanvas, fxCanvas].forEach((c) => {
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
    });
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initBgParticles() {
    bgParticles = [];
    const count = Math.min(62, Math.floor((window.innerWidth * window.innerHeight) / 22000));
    for (let i = 0; i < count; i++) {
      bgParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.2 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 14,
        vy: -8 - Math.random() * 18,
        alpha: 0.25 + Math.random() * 0.55,
        isWhite: Math.random() > 0.72
      });
    }
  }

  function spawnExplosion(clientX, clientY, color = '#ff1e3c', count = 26) {
    fxShockwaves.push({ x: clientX, y: clientY, r: 10, maxR: 110, alpha: 0.95, color });
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 90 + Math.random() * 260;
      fxParticles.push({
        x: clientX,
        y: clientY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 2 + Math.random() * 4.5,
        life: 0.55 + Math.random() * 0.4,
        maxLife: 0.95,
        color: i % 3 === 0 ? '#ffffff' : color
      });
    }
  }

  function startConfetti() {
    confettiActive = true;
    confettiPieces = [];
    const colors = ['#ff1e3c', '#ff4762', '#ffffff', '#ffd166', '#ff99ac'];
    for (let i = 0; i < 110; i++) {
      confettiPieces.push({
        x: Math.random() * window.innerWidth,
        y: -Math.random() * window.innerHeight,
        w: 6 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        vx: (Math.random() - 0.5) * 70,
        vy: 85 + Math.random() * 130,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 7,
        color: colors[i % colors.length]
      });
    }
  }

  function stopConfetti() {
    confettiActive = false;
    confettiPieces = [];
  }

  function renderAmbientAndFx(dt) {
    const w = window.innerWidth;
    const h = window.innerHeight;

    // 1. Background Particles
    bgCtx.clearRect(0, 0, w, h);
    for (let i = 0; i < bgParticles.length; i++) {
      const p = bgParticles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.y < -10) {
        p.y = h + 10;
        p.x = Math.random() * w;
      }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      bgCtx.fillStyle = p.isWhite
        ? `rgba(255, 255, 255, ${p.alpha * 0.65})`
        : `rgba(255, 30, 60, ${p.alpha})`;
      bgCtx.fill();

      // Garis koneksi halus antar partikel terdekat
      for (let j = i + 1; j < bgParticles.length; j++) {
        const q = bgParticles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = dx * dx + dy * dy;
        if (dist < 130 * 130) {
          bgCtx.beginPath();
          bgCtx.moveTo(p.x, p.y);
          bgCtx.lineTo(q.x, q.y);
          bgCtx.strokeStyle = `rgba(255, 30, 60, ${(1 - Math.sqrt(dist) / 130) * 0.14})`;
          bgCtx.lineWidth = 0.8;
          bgCtx.stroke();
        }
      }
    }

    // 2. FX Layer (Ledakan cahaya, shockwave & confetti)
    fxCtx.clearRect(0, 0, w, h);

    for (let i = fxShockwaves.length - 1; i >= 0; i--) {
      const s = fxShockwaves[i];
      s.r += 280 * dt;
      s.alpha -= 2.1 * dt;
      if (s.alpha <= 0) {
        fxShockwaves.splice(i, 1);
        continue;
      }
      fxCtx.beginPath();
      fxCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      fxCtx.strokeStyle = s.color;
      fxCtx.globalAlpha = Math.max(0, s.alpha);
      fxCtx.lineWidth = 3.5;
      fxCtx.stroke();
      fxCtx.globalAlpha = 1;
    }

    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const p = fxParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        fxParticles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      const alpha = Math.max(0, p.life / p.maxLife);
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.r * alpha + 0.8, 0, Math.PI * 2);
      fxCtx.fillStyle = p.color;
      fxCtx.globalAlpha = alpha;
      fxCtx.fill();
      fxCtx.globalAlpha = 1;
    }

    if (confettiActive) {
      for (const c of confettiPieces) {
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.rot += c.vRot * dt;
        if (c.y > h + 20) {
          c.y = -20;
          c.x = Math.random() * w;
        }
        if (c.x < -20) c.x = w + 20;
        if (c.x > w + 20) c.x = -20;
        fxCtx.save();
        fxCtx.translate(c.x, c.y);
        fxCtx.rotate(c.rot);
        fxCtx.fillStyle = c.color;
        fxCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        fxCtx.restore();
      }
    }
  }

  /* ========================================================================
     4. STATE PERMAINAN & PENYIMPANAN LOKAL (LOCALSTORAGE)
     ======================================================================== */
  const defaultSave = () => ({
    unlockedLevel: 1,
    highScore: 0,
    levelBest: {},      // { 1: 1050, ... }
    levelPerfect: {},   // { 1: true, ... }
    completedLevels: {} // { 1: true, ... }
  });

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultSave();
      const parsed = JSON.parse(raw);
      return { ...defaultSave(), ...parsed };
    } catch {
      return defaultSave();
    }
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
    } catch {
      // Abaikan jika browser memblokir storage
    }
  }

  const saveData = loadSave();

  const state = {
    currentScreen: 'home',
    currentLevelIdx: 0,
    isPlaying: false,
    isLocked: false,      // Dikunci sebentar saat animasi benar/salah

    // Statistik perjalanan aktif (Level 1 -> 7)
    runResults: {},       // { [levelId]: { score, correct, wrong, bonus } }
    totalScore: 0,
    totalCorrect: 0,
    totalWrong: 0,

    // Statistik level saat ini
    levelCorrect: 0,
    levelWrong: 0,
    levelScore: 0,

    // Antrean soal & bola aktif
    pairQueue: [],
    orbs: [],             // Array objek fisika bola
    selected: { jp: null, kr: null, id: null },
    orbDiameter: 112,
    toastTimer: null,
    spotlightIdx: 0
  };

  /* ========================================================================
     5. REFERENSI ELEMEN DOM
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  const dom = {
    screens: {
      home: $('screenHome'),
      levels: $('screenLevels'),
      game: $('screenGame'),
      victory: $('screenVictory')
    },
    musicControlPanel: $('musicControlPanel'),
    musicEqualizer: $('musicEqualizer'),
    btnToggleMusic: $('btnToggleMusic'),
    musicToggleLabel: $('musicToggleLabel'),
    musicVolumeSlider: $('musicVolumeSlider'),
    musicVolumeValue: $('musicVolumeValue'),
    btnToggleSfx: $('btnToggleSfx'),

    // Home
    homeFloatingOrbs: $('homeFloatingOrbs'),
    homeMemberStrip: $('homeMemberStrip'),
    homeHighScore: $('homeHighScore'),
    homeUnlockedCount: $('homeUnlockedCount'),
    btnStartGame: $('btnStartGame'),
    btnHowToPlay: $('btnHowToPlay'),
    btnOpenLevels: $('btnOpenLevels'),

    // Levels
    btnLevelsBack: $('btnLevelsBack'),
    levelsTotalBest: $('levelsTotalBest'),
    levelsGrid: $('levelsGrid'),

    // Game HUD & Arena
    btnGameBack: $('btnGameBack'),
    hudMemberImg: $('hudMemberImg'),
    hudLevelTitle: $('hudLevelTitle'),
    hudLevelTheme: $('hudLevelTheme'),
    hudProgressCount: $('hudProgressCount'),
    hudProgressFill: $('hudProgressFill'),
    hudProgressBar: $('hudProgressBar'),
    hudCorrectCount: $('hudCorrectCount'),
    hudWrongCount: $('hudWrongCount'),
    hudScore: $('hudScore'),
    gravityArena: $('gravityArena'),
    arenaMemberImg: $('arenaMemberImg'),
    arenaMemberLevel: $('arenaMemberLevel'),
    arenaMemberName: $('arenaMemberName'),
    arenaMemberTheme: $('arenaMemberTheme'),
    arenaWatermarkText: $('arenaWatermarkText'),
    perfectPill: $('perfectPill'),
    perfectPillText: $('perfectPillText'),
    connectionSvg: $('connectionSvg'),
    connectionGroup: $('connectionGroup'),
    floatingBallsLayer: $('floatingBallsLayer'),
    scorePopupLayer: $('scorePopupLayer'),
    matchToast: $('matchToast'),
    arenaFlash: $('arenaFlash'),

    // Selection Dock
    slotJp: $('slotJp'),
    slotKr: $('slotKr'),
    slotId: $('slotId'),
    btnClearSelection: $('btnClearSelection'),

    // Victory
    victoryTotalScore: $('victoryTotalScore'),
    victoryCorrect: $('victoryCorrect'),
    victoryWrong: $('victoryWrong'),
    victoryBonus: $('victoryBonus'),
    victoryMembersGrid: $('victoryMembersGrid'),
    btnPlayAgain: $('btnPlayAgain'),
    btnBackToHome: $('btnBackToHome'),

    // Modals & Transition
    modalHowToPlay: $('modalHowToPlay'),
    btnCloseHowTo: $('btnCloseHowTo'),
    btnHowToStart: $('btnHowToStart'),

    modalLevelComplete: $('modalLevelComplete'),
    doneMemberImg: $('doneMemberImg'),
    doneLevelBadge: $('doneLevelBadge'),
    lvlDoneTitle: $('lvlDoneTitle'),
    doneSubtitle: $('doneSubtitle'),
    doneScore: $('doneScore'),
    doneCorrect: $('doneCorrect'),
    doneWrong: $('doneWrong'),
    doneBonusBanner: $('doneBonusBanner'),
    btnNextLevel: $('btnNextLevel'),
    btnRetryLevel: $('btnRetryLevel'),
    btnDoneToLevels: $('btnDoneToLevels'),

    modalPauseConfirm: $('modalPauseConfirm'),
    btnResumeGame: $('btnResumeGame'),
    btnPauseToLevels: $('btnPauseToLevels'),
    btnPauseToHome: $('btnPauseToHome'),

    levelTransitionOverlay: $('levelTransitionOverlay'),
    transLevelNum: $('transLevelNum'),
    transMemberImg: $('transMemberImg'),
    transMemberName: $('transMemberName'),
    transTheme: $('transTheme')
  };

  /* ========================================================================
     6. UTILITAS & NAVIGASI LAYAR
     ======================================================================== */
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function showScreen(name) {
    state.currentScreen = name;
    Object.entries(dom.screens).forEach(([key, el]) => {
      el.classList.toggle('is-active', key === name);
    });
    if (name !== 'victory') {
      stopConfetti();
    }
    if (name === 'home') {
      refreshHomeSummary();
    } else if (name === 'levels') {
      renderLevelsGrid();
    }
  }

  function updateAudioButtons() {
    const isPlaying = audio.isMusicPlaying();
    const isOn = audio.musicEnabled;
    const vol = audio.musicVolume;

    dom.btnToggleMusic.classList.toggle('is-on', isOn);
    dom.btnToggleMusic.setAttribute('aria-pressed', String(isOn));
    dom.musicToggleLabel.textContent = isOn ? 'MUSIC ON' : 'MUSIC OFF';

    dom.musicControlPanel.classList.toggle('is-playing', isPlaying && vol > 0);
    dom.musicEqualizer.classList.toggle('is-animating', isPlaying && vol > 0);

    dom.musicVolumeSlider.value = String(vol);
    dom.musicVolumeSlider.style.background = `linear-gradient(90deg, #ff1e3c ${vol}%, rgba(255, 255, 255, 0.18) ${vol}%)`;
    dom.musicVolumeValue.textContent = `${vol}%`;

    dom.btnToggleSfx.classList.toggle('is-on', audio.sfxOn);
    dom.btnToggleSfx.setAttribute('aria-pressed', String(audio.sfxOn));
    dom.btnToggleSfx.querySelector('.audio-badge').textContent = audio.sfxOn ? 'ON' : 'OFF';
  }

  function showToast(text, isWrong = false) {
    clearTimeout(state.toastTimer);
    dom.matchToast.textContent = text;
    dom.matchToast.classList.toggle('is-wrong', isWrong);
    dom.matchToast.classList.add('is-visible');
    state.toastTimer = setTimeout(() => {
      dom.matchToast.classList.remove('is-visible');
    }, isWrong ? 1200 : 1850);
  }

  function spawnScorePopup(x, y, text, variant = '') {
    const el = document.createElement('div');
    el.className = `score-popup ${variant}`.trim();
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    dom.scorePopupLayer.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }

  function flashArena(type) {
    dom.arenaFlash.classList.remove('is-correct', 'is-wrong');
    void dom.arenaFlash.offsetWidth; // trigger reflow
    dom.arenaFlash.classList.add(type === 'wrong' ? 'is-wrong' : 'is-correct');
    setTimeout(() => {
      dom.arenaFlash.classList.remove('is-correct', 'is-wrong');
    }, 340);
  }

  /* ========================================================================
     7. RENDER HALAMAN UTAMA, PILIH LEVEL & VICTORY
     ======================================================================== */
  function buildHomeFloatingOrbs() {
    const samples = [
      { text: 'Konnichiwa', cls: 'jp', x: 5, y: 16, size: 112, dur: 11 },
      { text: 'Annyeong', cls: 'kr', x: 83, y: 18, size: 108, dur: 13 },
      { text: 'Halo', cls: 'id', x: 11, y: 74, size: 84, dur: 10 },
      { text: 'Arigatou', cls: 'jp', x: 86, y: 70, size: 102, dur: 12 },
      { text: 'Sarang', cls: 'kr', x: 4, y: 45, size: 88, dur: 14 },
      { text: 'Teman', cls: 'id', x: 90, y: 44, size: 82, dur: 9.5 },
      { text: 'Tomodachi', cls: 'jp', x: 73, y: 8, size: 96, dur: 15 },
      { text: 'Chingu', cls: 'kr', x: 20, y: 8, size: 86, dur: 12.5 }
    ];
    dom.homeFloatingOrbs.innerHTML = '';
    samples.forEach((item, i) => {
      const orb = document.createElement('div');
      orb.className = `bg-float-orb ${item.cls}`;
      orb.textContent = item.text;
      orb.style.left = `${item.x}%`;
      orb.style.top = `${item.y}%`;
      orb.style.width = `${item.size}px`;
      orb.style.height = `${item.size}px`;
      orb.style.fontSize = `${Math.max(11, Math.round(item.size * 0.14))}px`;
      orb.style.animationDuration = `${item.dur}s`;
      orb.style.animationDelay = `-${i * 1.4}s`;
      dom.homeFloatingOrbs.appendChild(orb);
    });
  }

  function buildHomeMemberStrip() {
    dom.homeMemberStrip.innerHTML = '';
    LEVELS.forEach((lvl, idx) => {
      const card = document.createElement('div');
      card.className = 'member-mini';
      card.dataset.idx = idx;
      card.innerHTML = `
        <img src="${lvl.photo}" alt="${lvl.member}" class="member-mini-avatar" />
        <span class="member-mini-name">${lvl.member}</span>
      `;
      dom.homeMemberStrip.appendChild(card);
    });

    // Sorot bergantian tiap 2.2 detik
    setInterval(() => {
      if (state.currentScreen !== 'home') return;
      const cards = dom.homeMemberStrip.querySelectorAll('.member-mini');
      cards.forEach((c, i) => c.classList.toggle('is-spotlight', i === state.spotlightIdx));
      state.spotlightIdx = (state.spotlightIdx + 1) % LEVELS.length;
    }, 2200);
  }

  function refreshHomeSummary() {
    dom.homeHighScore.textContent = saveData.highScore.toLocaleString('id-ID');
    dom.homeUnlockedCount.textContent = `${saveData.unlockedLevel} / ${LEVELS.length}`;
  }

  function renderLevelsGrid() {
    dom.levelsTotalBest.textContent = saveData.highScore.toLocaleString('id-ID');
    dom.levelsGrid.innerHTML = '';

    LEVELS.forEach((lvl, idx) => {
      const unlocked = lvl.id <= saveData.unlockedLevel;
      const completed = Boolean(saveData.completedLevels[lvl.id]);
      const perfect = Boolean(saveData.levelPerfect[lvl.id]);
      const best = saveData.levelBest[lvl.id] || 0;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `level-card ${unlocked ? 'is-unlocked' : 'is-locked'} ${completed ? 'is-completed' : ''}`;
      card.disabled = !unlocked;

      let statusHtml = '';
      if (perfect) {
        statusHtml = '<span class="level-status-pill is-perfect">★ SEMPURNA</span>';
      } else if (completed) {
        statusHtml = '<span class="level-status-pill is-done">✓ SELESAI</span>';
      } else if (unlocked) {
        statusHtml = '<span class="level-status-pill">TERBUKA</span>';
      }

      card.innerHTML = `
        <div class="level-card-photo">
          <img src="${lvl.photo}" alt="Foto ${lvl.member}" loading="lazy" />
          <span class="level-num-pill">LVL ${lvl.id}</span>
          ${statusHtml}
          ${unlocked ? '' : `
            <div class="lock-overlay">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <span>TERKUNCI</span>
            </div>
          `}
        </div>
        <div class="level-card-body">
          <strong class="level-member-name">${lvl.member.toUpperCase()}</strong>
          <span class="level-theme-label">${lvl.theme}</span>
          <div class="level-card-footer">
            <span class="level-best-score">Terbaik: <strong>${best}</strong></span>
            <span class="level-play-tag">${unlocked ? 'MAIN →' : 'LVL ' + (lvl.id - 1)}</span>
          </div>
        </div>
      `;

      if (unlocked) {
        card.addEventListener('click', () => {
          audio.playUiClick();
          audio.startBgMusic(); // Mulai musik bila belum diputar (tidak bertumpuk)
          launchLevelWithTransition(idx);
        });
      }

      dom.levelsGrid.appendChild(card);
    });
  }

  function renderVictoryScreen() {
    let totalScore = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalBonus = 0;

    LEVELS.forEach((lvl) => {
      const res = state.runResults[lvl.id];
      if (res) {
        totalScore += res.score;
        totalCorrect += res.correct;
        totalWrong += res.wrong;
        totalBonus += res.bonus;
      } else {
        const best = saveData.levelBest[lvl.id] || 1000;
        const perfect = Boolean(saveData.levelPerfect[lvl.id]);
        totalScore += best;
        totalCorrect += 10;
        if (perfect) totalBonus += POINTS_PERFECT_BONUS;
      }
    });

    if (totalScore > saveData.highScore) {
      saveData.highScore = totalScore;
      persistSave();
    }

    dom.victoryTotalScore.textContent = totalScore.toLocaleString('id-ID');
    dom.victoryCorrect.textContent = totalCorrect;
    dom.victoryWrong.textContent = totalWrong;
    dom.victoryBonus.textContent = `+${totalBonus}`;

    dom.victoryMembersGrid.innerHTML = '';
    LEVELS.forEach((lvl) => {
      const item = document.createElement('div');
      item.className = 'v-member-card';
      item.innerHTML = `
        <img src="${lvl.photo}" alt="${lvl.member}" />
        <span>${lvl.member}</span>
      `;
      dom.victoryMembersGrid.appendChild(item);
    });

    showScreen('victory');
    audio.playGrandVictory();
    startConfetti();
  }

  /* ========================================================================
     8. LOGIKA LEVEL, TRANSISI & BOLA ANTI-GRAVITASI
     ======================================================================== */
  function launchLevelWithTransition(levelIdx) {
    const lvl = LEVELS[levelIdx];
    state.isPlaying = false;
    state.isLocked = true;

    // Siapkan konten overlay transisi
    dom.transLevelNum.textContent = `LEVEL 0${lvl.id}`;
    dom.transMemberImg.src = lvl.photo;
    dom.transMemberName.textContent = lvl.member.toUpperCase();
    dom.transTheme.textContent = `TEMA: ${lvl.theme.toUpperCase()}`;

    dom.levelTransitionOverlay.classList.add('is-active');

    setTimeout(() => {
      setupLevel(levelIdx);
      showScreen('game');
    }, 440);

    setTimeout(() => {
      dom.levelTransitionOverlay.classList.remove('is-active');
      state.isPlaying = true;
      state.isLocked = false;
    }, 1250);
  }

  function setupLevel(levelIdx) {
    const lvl = LEVELS[levelIdx];
    state.currentLevelIdx = levelIdx;
    state.levelCorrect = 0;
    state.levelWrong = 0;
    state.levelScore = 0;
    state.selected = { jp: null, kr: null, id: null };
    state.orbs = [];
    state.pairQueue = shuffle(lvl.words);

    // Bersihkan layer bola & garis
    dom.floatingBallsLayer.innerHTML = '';
    dom.connectionGroup.innerHTML = '';
    dom.scorePopupLayer.innerHTML = '';
    dom.matchToast.classList.remove('is-visible');

    // Update info member & HUD
    dom.hudMemberImg.src = lvl.photo;
    dom.hudMemberImg.alt = `Foto ${lvl.member}`;
    dom.hudLevelTitle.textContent = `LEVEL ${lvl.id} • ${lvl.member.toUpperCase()}`;
    dom.hudLevelTheme.textContent = `Tema: ${lvl.theme}`;

    dom.arenaMemberImg.src = lvl.photo;
    dom.arenaMemberLevel.textContent = `LVL 0${lvl.id}`;
    dom.arenaMemberName.textContent = lvl.member.toUpperCase();
    dom.arenaMemberTheme.textContent = lvl.theme;
    dom.arenaWatermarkText.textContent = lvl.member.toUpperCase();

    updatePerfectPill();
    updateHud();
    updateSelectionDock();

    // Hitung ukuran bola ideal sesuai ukuran layar arena
    computeOrbDiameter(lvl.activeTriads * 3);

    // Munculkan pasangan awal
    for (let i = 0; i < lvl.activeTriads; i++) {
      spawnNextTriad();
    }
  }

  function getArenaBounds() {
    const rect = dom.gravityArena.getBoundingClientRect();
    return {
      width: Math.max(300, rect.width || window.innerWidth),
      height: Math.max(320, rect.height || window.innerHeight - 180)
    };
  }

  function computeOrbDiameter(totalOrbs) {
    const { width, height } = getArenaBounds();
    const usableArea = width * height * (width < 520 ? 0.34 : 0.38);
    const ideal = Math.sqrt(usableArea / Math.max(6, totalOrbs) / Math.PI) * 2;
    const minSize = width < 400 ? 78 : 88;
    const maxSize = width > 1100 ? 128 : 114;
    state.orbDiameter = Math.round(Math.max(minSize, Math.min(maxSize, ideal)));
  }

  function computeOrbFontSize(text, diameter) {
    const len = text.length;
    const hasSpace = text.includes(' ');
    let ratio = 0.16;
    if (len >= 15) ratio = 0.105;
    else if (len >= 12) ratio = 0.118;
    else if (len >= 9) ratio = 0.132;
    else if (len >= 7) ratio = 0.145;
    if (hasSpace && len > 11) ratio *= 0.94;
    return Math.max(10.5, Math.min(20, +(diameter * ratio).toFixed(1)));
  }

  function findNonOverlappingPos(diameter) {
    const { width, height } = getArenaBounds();
    const r = diameter / 2;
    const padX = r + 14;
    const padTop = r + 42;
    const padBottom = r + 26;
    const leftSafe = width > 720 ? 170 : 0; // Hindari menumpuk kartu member pojok kiri

    for (let attempt = 0; attempt < 55; attempt++) {
      const x = padX + Math.random() * Math.max(20, width - padX * 2);
      const y = padTop + Math.random() * Math.max(20, height - padTop - padBottom);
      // Hindari pojok kartu dekorasi member di desktop
      if (leftSafe && x < leftSafe + r && y > height - 135 - r) continue;

      let ok = true;
      for (const other of state.orbs) {
        const dx = x - other.x;
        const dy = y - other.y;
        if (Math.hypot(dx, dy) < diameter * 1.06) {
          ok = false;
          break;
        }
      }
      if (ok) return { x, y };
    }

    return {
      x: padX + Math.random() * Math.max(20, width - padX * 2),
      y: padTop + Math.random() * Math.max(20, height - padTop - padBottom)
    };
  }

  function spawnNextTriad() {
    if (state.pairQueue.length === 0) return;
    const pair = state.pairQueue.shift();
    const lvl = LEVELS[state.currentLevelIdx];

    const entries = [
      { lang: 'jp', badge: 'JP', text: pair.jp },
      { lang: 'kr', badge: 'KR', text: pair.kr },
      { lang: 'id', badge: 'ID', text: pair.indo }
    ];

    entries.forEach((entry) => {
      const d = state.orbDiameter;
      const pos = findNonOverlappingPos(d);
      const angle = Math.random() * Math.PI * 2;
      const spd = lvl.speed * (0.72 + Math.random() * 0.56);

      const el = document.createElement('button');
      el.type = 'button';
      el.className = `gravity-orb orb-${entry.lang} is-spawning`;
      el.style.width = `${d}px`;
      el.style.height = `${d}px`;
      el.setAttribute('aria-label', `${entry.lang === 'jp' ? 'Jepang' : entry.lang === 'kr' ? 'Korea' : 'Indonesia'}: ${entry.text}`);

      const fontSize = computeOrbFontSize(entry.text, d);
      el.innerHTML = `
        <span class="orb-lang-badge">${entry.badge}</span>
        <span class="orb-word" style="font-size:${fontSize}px">${entry.text}</span>
      `;

      const orb = {
        uid: `${pair.id}_${entry.lang}_${Math.random().toString(36).slice(2, 6)}`,
        pairId: pair.id,
        pairData: pair,
        lang: entry.lang,
        text: entry.text,
        x: pos.x,
        y: pos.y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        r: d / 2,
        phase: Math.random() * Math.PI * 2,
        scale: 1,
        targetScale: 1,
        removing: false,
        el
      };

      el.style.transform = `translate3d(${orb.x - orb.r}px, ${orb.y - orb.r}px, 0) scale(0.4)`;
      el.addEventListener('click', () => handleOrbClick(orb));

      dom.floatingBallsLayer.appendChild(el);
      state.orbs.push(orb);

      setTimeout(() => {
        el.classList.remove('is-spawning');
      }, 450);
    });
  }

  /* ========================================================================
     9. INTERAKSI PEMILIHAN & PENCOCOKAN 3 BOLA
     ======================================================================== */
  function handleOrbClick(orb) {
    if (!state.isPlaying || state.isLocked || orb.removing) return;
    audio.unlock();

    const currentForLang = state.selected[orb.lang];

    // Jika klik bola yang sama -> batalkan pilihan
    if (currentForLang && currentForLang.uid === orb.uid) {
      orb.el.classList.remove('is-selected');
      orb.targetScale = 1;
      state.selected[orb.lang] = null;
      audio.playOrbDeselect();
      updateSelectionDock();
      return;
    }

    // Jika sudah ada bola dari bahasa yang sama -> ganti ke bola baru
    if (currentForLang) {
      currentForLang.el.classList.remove('is-selected');
      currentForLang.targetScale = 1;
    }

    state.selected[orb.lang] = orb;
    orb.el.classList.add('is-selected');
    orb.targetScale = 1.1;
    audio.playOrbSelect(orb.lang);
    updateSelectionDock();

    // Periksa apakah ketiga slot sudah terisi (JP + KR + ID)
    if (state.selected.jp && state.selected.kr && state.selected.id) {
      checkSelectedTriad();
    }
  }

  function clearSelection(playSound = false) {
    ['jp', 'kr', 'id'].forEach((lang) => {
      const orb = state.selected[lang];
      if (orb) {
        orb.el.classList.remove('is-selected');
        orb.targetScale = 1;
        state.selected[lang] = null;
      }
    });
    if (playSound) audio.playOrbDeselect();
    updateSelectionDock();
  }

  function checkSelectedTriad() {
    state.isLocked = true;
    const { jp, kr, id } = state.selected;
    const trio = [jp, kr, id];
    const isMatch = jp.pairId === kr.pairId && kr.pairId === id.pairId;

    if (isMatch) {
      // ===== JAWABAN BENAR =====
      audio.playMatchCorrect();
      flashArena('correct');
      state.levelCorrect += 1;
      state.levelScore += POINTS_CORRECT;
      state.totalScore = getLiveTotalScore();
      state.totalCorrect += 1;

      updateHud();

      // Animasi laser putih-merah menyala
      renderConnectionLines('correct');

      const arenaRect = dom.gravityArena.getBoundingClientRect();
      const midX = (jp.x + kr.x + id.x) / 3;
      const midY = (jp.y + kr.y + id.y) / 3;

      spawnScorePopup(midX, midY, `+${POINTS_CORRECT}`);
      showToast(`COCOK! ${jp.text} = ${kr.text} = ${id.text} (+${POINTS_CORRECT})`);

      trio.forEach((orb) => {
        orb.removing = true;
        orb.el.classList.remove('is-selected');
        orb.el.classList.add('is-matched');
        spawnExplosion(arenaRect.left + orb.x, arenaRect.top + orb.y, orb.lang === 'id' ? '#ffdce3' : '#ff1e3c', 22);
      });

      setTimeout(() => {
        trio.forEach((orb) => {
          orb.el.remove();
          state.orbs = state.orbs.filter((o) => o.uid !== orb.uid);
        });
        state.selected = { jp: null, kr: null, id: null };
        updateSelectionDock();
        renderConnectionLines();

        if (state.levelCorrect >= LEVELS[state.currentLevelIdx].words.length) {
          finishCurrentLevel();
        } else {
          spawnNextTriad();
          state.isLocked = false;
        }
      }, 450);
    } else {
      // ===== JAWABAN SALAH =====
      audio.playMatchWrong();
      flashArena('wrong');
      state.levelWrong += 1;
      state.totalWrong += 1;

      updatePerfectPill();
      updateHud();
      renderConnectionLines('wrong');

      const midX = (jp.x + kr.x + id.x) / 3;
      const midY = (jp.y + kr.y + id.y) / 3;
      spawnScorePopup(midX, midY, 'SALAH!', 'is-wrong');
      showToast('Belum cocok! Coba pasangkan arti yang sama.', true);

      trio.forEach((orb) => {
        orb.el.classList.add('is-wrong');
      });

      setTimeout(() => {
        trio.forEach((orb) => {
          orb.el.classList.remove('is-wrong', 'is-selected');
          orb.targetScale = 1;
        });
        state.selected = { jp: null, kr: null, id: null };
        updateSelectionDock();
        renderConnectionLines();
        state.isLocked = false;
      }, 540);
    }
  }

  function getLiveTotalScore() {
    const lvl = LEVELS[state.currentLevelIdx];
    let total = 0;
    Object.entries(state.runResults).forEach(([id, res]) => {
      if (Number(id) !== lvl.id) total += res.score;
    });
    return total + state.levelScore;
  }

  function updateHud() {
    const lvl = LEVELS[state.currentLevelIdx];
    const totalQ = lvl.words.length;
    const pct = Math.round((state.levelCorrect / totalQ) * 100);

    dom.hudProgressCount.textContent = `${state.levelCorrect} / ${totalQ}`;
    dom.hudProgressFill.style.width = `${pct}%`;
    dom.hudProgressBar.setAttribute('aria-valuenow', String(state.levelCorrect));

    dom.hudCorrectCount.textContent = String(state.levelCorrect);
    dom.hudWrongCount.textContent = String(state.levelWrong);
    dom.hudScore.textContent = getLiveTotalScore().toLocaleString('id-ID');
  }

  function updatePerfectPill() {
    if (state.levelWrong === 0) {
      dom.perfectPill.classList.remove('is-lost');
      dom.perfectPillText.textContent = `Bonus Tanpa Salah: +${POINTS_PERFECT_BONUS} Aktif`;
    } else {
      dom.perfectPill.classList.add('is-lost');
      dom.perfectPillText.textContent = 'Bonus Tanpa Salah Tidak Aktif';
    }
  }

  function updateSelectionDock() {
    const map = [
      { lang: 'jp', el: dom.slotJp },
      { lang: 'kr', el: dom.slotKr },
      { lang: 'id', el: dom.slotId }
    ];
    let anySelected = false;
    map.forEach(({ lang, el }) => {
      const orb = state.selected[lang];
      const wordEl = el.querySelector('.slot-word');
      if (orb) {
        anySelected = true;
        el.classList.add('is-filled');
        wordEl.textContent = orb.text;
      } else {
        el.classList.remove('is-filled');
        wordEl.textContent = '—';
      }
    });
    dom.btnClearSelection.hidden = !anySelected;
  }

  function finishCurrentLevel() {
    state.isPlaying = false;
    state.isLocked = true;

    const lvl = LEVELS[state.currentLevelIdx];
    const isPerfect = state.levelWrong === 0;
    const bonus = isPerfect ? POINTS_PERFECT_BONUS : 0;
    const finalLevelScore = state.levelScore + bonus;

    // Simpan hasil sesi aktif
    state.runResults[lvl.id] = {
      score: finalLevelScore,
      correct: state.levelCorrect,
      wrong: state.levelWrong,
      bonus
    };

    // Perbarui progres permanen (localStorage)
    saveData.completedLevels[lvl.id] = true;
    if (isPerfect) saveData.levelPerfect[lvl.id] = true;
    if (!saveData.levelBest[lvl.id] || finalLevelScore > saveData.levelBest[lvl.id]) {
      saveData.levelBest[lvl.id] = finalLevelScore;
    }
    if (lvl.id < LEVELS.length && saveData.unlockedLevel < lvl.id + 1) {
      saveData.unlockedLevel = lvl.id + 1;
    }

    const totalRunScore = getLiveTotalScore() + bonus;
    if (totalRunScore > saveData.highScore) {
      saveData.highScore = totalRunScore;
    }
    persistSave();

    // Update angka HUD final termasuk bonus
    dom.hudScore.textContent = totalRunScore.toLocaleString('id-ID');

    // Jika selesai Level 7 -> tampilkan halaman kemenangan akhir!
    if (lvl.id === LEVELS.length) {
      setTimeout(() => {
        renderVictoryScreen();
      }, 450);
      return;
    }

    // Level 1–6 selesai -> tampilkan modal ringkasan level
    audio.playLevelComplete(isPerfect);
    const nextLvl = LEVELS[lvl.id];

    dom.doneMemberImg.src = lvl.photo;
    dom.doneLevelBadge.textContent = `LEVEL ${lvl.id} SELESAI`;
    dom.lvlDoneTitle.textContent = isPerfect ? 'SEMPURNA, ENGENE!' : 'KERJA BAGUS, ENGENE!';
    dom.doneSubtitle.textContent = `Kamu telah menyelesaikan tantangan ${lvl.member} • Tema: ${lvl.theme}`;
    dom.doneScore.textContent = finalLevelScore.toLocaleString('id-ID');
    dom.doneCorrect.textContent = state.levelCorrect;
    dom.doneWrong.textContent = state.levelWrong;
    dom.doneBonusBanner.hidden = !isPerfect;
    dom.btnNextLevel.textContent = `LANJUT LEVEL ${nextLvl.id} • ${nextLvl.member.toUpperCase()}`;

    dom.modalLevelComplete.hidden = false;
  }

  /* ========================================================================
     10. LOOP FISIKA ANTI-GRAVITASI & GARIS LASER SVG REAL-TIME
     ======================================================================== */
  function stepOrbPhysics(dt, timeSec) {
    const { width, height } = getArenaBounds();
    const padTop = 36;
    const padBottom = 16;
    const lvl = LEVELS[state.currentLevelIdx];

    // 1. Update posisi + pantulan dinding lembut + gaya anti-gravitasi
    for (const orb of state.orbs) {
      if (orb.removing) continue;

      // Osilasi lembut anti-gravitasi
      const driftX = Math.sin(timeSec * 0.9 + orb.phase) * 8;
      const driftY = Math.cos(timeSec * 1.15 + orb.phase * 1.3) * 10;

      // Level 7 menambahkan sedikit dorongan melingkar yang lebih menantang
      if (lvl.id === 7) {
        orb.vx += Math.sin(timeSec * 1.2 + orb.phase) * 8 * dt;
        orb.vy += Math.cos(timeSec * 1.2 + orb.phase) * 8 * dt;
      }

      // Batasi kecepatan agar tetap nyaman dibaca
      const spd = Math.hypot(orb.vx, orb.vy);
      const maxSpd = lvl.speed * 1.35;
      const minSpd = lvl.speed * 0.45;
      if (spd > maxSpd) {
        orb.vx = (orb.vx / spd) * maxSpd;
        orb.vy = (orb.vy / spd) * maxSpd;
      } else if (spd < minSpd && spd > 0.01) {
        orb.vx = (orb.vx / spd) * minSpd;
        orb.vy = (orb.vy / spd) * minSpd;
      }

      // Perlambat sedikit jika bola sedang dipilih agar mudah diamati
      const selectFactor = orb.el.classList.contains('is-selected') ? 0.35 : 1;

      orb.x += (orb.vx + driftX) * dt * selectFactor;
      orb.y += (orb.vy + driftY) * dt * selectFactor;

      // Pantulan batas arena
      const minX = orb.r + 8;
      const maxX = width - orb.r - 8;
      const minY = orb.r + padTop;
      const maxY = height - orb.r - padBottom;

      if (orb.x < minX) {
        orb.x = minX;
        orb.vx = Math.abs(orb.vx);
      } else if (orb.x > maxX) {
        orb.x = maxX;
        orb.vx = -Math.abs(orb.vx);
      }
      if (orb.y < minY) {
        orb.y = minY;
        orb.vy = Math.abs(orb.vy);
      } else if (orb.y > maxY) {
        orb.y = maxY;
        orb.vy = -Math.abs(orb.vy);
      }

      // Smooth scale interpolation
      orb.scale += (orb.targetScale - orb.scale) * Math.min(1, dt * 12);
    }

    // 2. Separasi antar bola agar tidak saling menumpuk
    for (let i = 0; i < state.orbs.length; i++) {
      const a = state.orbs[i];
      if (a.removing) continue;
      for (let j = i + 1; j < state.orbs.length; j++) {
        const b = state.orbs[j];
        if (b.removing) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const minDist = a.r + b.r + 12;
        if (dist < minDist) {
          const overlap = (minDist - dist) / 2;
          const nx = dx / dist;
          const ny = dy / dist;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;

          // Tukar sedikit komponen kecepatan normal (pantulan elastis halus)
          const rvx = b.vx - a.vx;
          const rvy = b.vy - a.vy;
          const relNormal = rvx * nx + rvy * ny;
          if (relNormal < 0) {
            const impulse = -relNormal * 0.72;
            a.vx -= impulse * nx;
            a.vy -= impulse * ny;
            b.vx += impulse * nx;
            b.vy += impulse * ny;
          }
        }
      }
    }

    // 3. Terapkan transform GPU 60fps ke elemen DOM
    for (const orb of state.orbs) {
      if (orb.removing) continue;
      orb.el.style.transform = `translate3d(${(orb.x - orb.r).toFixed(1)}px, ${(orb.y - orb.r).toFixed(1)}px, 0) scale(${orb.scale.toFixed(3)})`;
    }

    renderConnectionLines();
  }

  function renderConnectionLines(forcedMode = '') {
    const selectedOrbs = ['jp', 'kr', 'id'].map((l) => state.selected[l]).filter(Boolean);
    const group = dom.connectionGroup;
    group.innerHTML = '';
    if (selectedOrbs.length < 2) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const modeClass = forcedMode === 'correct'
      ? 'laser-line is-correct'
      : forcedMode === 'wrong'
        ? 'laser-line is-wrong'
        : 'laser-line';

    // Hubungkan bola berurutan; bila 3 bola, tutup menjadi segitiga energi
    for (let i = 0; i < selectedOrbs.length - 1; i++) {
      const a = selectedOrbs[i];
      const b = selectedOrbs[i + 1];
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', a.x.toFixed(1));
      line.setAttribute('y1', a.y.toFixed(1));
      line.setAttribute('x2', b.x.toFixed(1));
      line.setAttribute('y2', b.y.toFixed(1));
      line.setAttribute('class', modeClass);
      group.appendChild(line);
    }

    if (selectedOrbs.length === 3) {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', selectedOrbs[2].x.toFixed(1));
      line.setAttribute('y1', selectedOrbs[2].y.toFixed(1));
      line.setAttribute('x2', selectedOrbs[0].x.toFixed(1));
      line.setAttribute('y2', selectedOrbs[0].y.toFixed(1));
      line.setAttribute('class', modeClass);
      group.appendChild(line);
    }

    // Titik simpul cahaya di pusat tiap bola terpilih
    selectedOrbs.forEach((orb) => {
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', orb.x.toFixed(1));
      dot.setAttribute('cy', orb.y.toFixed(1));
      dot.setAttribute('r', '7');
      dot.setAttribute('fill', forcedMode === 'correct' ? '#ffffff' : '#ff1e3c');
      group.appendChild(dot);
    });
  }

  let lastFrame = performance.now();
  function mainLoop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;

    renderAmbientAndFx(dt);

    if (state.currentScreen === 'game' && state.orbs.length > 0 && dom.modalPauseConfirm.hidden) {
      stepOrbPhysics(dt, now / 1000);
    }

    requestAnimationFrame(mainLoop);
  }

  /* ========================================================================
     11. EVENT LISTENERS (SEMUA TOMBOL & MODAL)
     ======================================================================== */
  function bindEvents() {
    // Sinkronkan UI saat status pemutaran <audio> berubah
    audio.onMusicStateChange = updateAudioButtons;

    // Unlock audio context SFX pada sentuhan/klik pertama (musik tetap menunggu START GAME / MUSIC ON)
    document.addEventListener('pointerdown', () => audio.unlock(), { once: true });

    // Audio toggles & volume slider
    dom.btnToggleMusic.addEventListener('click', () => {
      audio.toggleMusic();
      updateAudioButtons();
    });
    dom.musicVolumeSlider.addEventListener('input', (e) => {
      audio.setMusicVolume(e.target.value);
    });
    dom.btnToggleSfx.addEventListener('click', () => {
      audio.toggleSfx();
      updateAudioButtons();
    });

    // Home buttons
    dom.btnStartGame.addEventListener('click', () => {
      audio.playUiClick();
      audio.startBgMusic(); // Putar otomatis file MP3 pengguna setelah tekan START GAME
      state.runResults = {};
      launchLevelWithTransition(0); // Mulai dari Level 1 (Jungwon)
    });

    dom.btnHowToPlay.addEventListener('click', () => {
      audio.playUiClick();
      dom.modalHowToPlay.hidden = false;
    });

    dom.btnOpenLevels.addEventListener('click', () => {
      audio.playUiClick();
      showScreen('levels');
    });

    // Levels screen
    dom.btnLevelsBack.addEventListener('click', () => {
      audio.playUiClick();
      showScreen('home');
    });

    // Game HUD & Dock
    dom.btnGameBack.addEventListener('click', () => {
      audio.playUiClick();
      dom.modalPauseConfirm.hidden = false;
    });

    dom.btnClearSelection.addEventListener('click', () => clearSelection(true));

    // Klik slot bawah untuk membatalkan bola di slot tersebut
    [dom.slotJp, dom.slotKr, dom.slotId].forEach((slotEl) => {
      slotEl.addEventListener('click', () => {
        const lang = slotEl.dataset.lang;
        const orb = state.selected[lang];
        if (orb && !state.isLocked) {
          orb.el.classList.remove('is-selected');
          orb.targetScale = 1;
          state.selected[lang] = null;
          audio.playOrbDeselect();
          updateSelectionDock();
        }
      });
    });

    // Modal How To Play
    dom.btnCloseHowTo.addEventListener('click', () => {
      audio.playUiClick();
      dom.modalHowToPlay.hidden = true;
    });
    dom.btnHowToStart.addEventListener('click', () => {
      audio.playUiClick();
      dom.modalHowToPlay.hidden = true;
      if (state.currentScreen === 'home') {
        audio.startBgMusic();
        state.runResults = {};
        launchLevelWithTransition(0);
      }
    });
    dom.modalHowToPlay.addEventListener('click', (e) => {
      if (e.target === dom.modalHowToPlay) dom.modalHowToPlay.hidden = true;
    });

    // Modal Level Complete
    dom.btnNextLevel.addEventListener('click', () => {
      audio.playUiClick();
      dom.modalLevelComplete.hidden = true;
      launchLevelWithTransition(state.currentLevelIdx + 1);
    });
    dom.btnRetryLevel.addEventListener('click', () => {
      audio.playUiClick();
      dom.modalLevelComplete.hidden = true;
      launchLevelWithTransition(state.currentLevelIdx);
    });
    dom.btnDoneToLevels.addEventListener('click', () => {
      audio.playUiClick();
      dom.modalLevelComplete.hidden = true;
      showScreen('levels');
    });

    // Modal Pause Confirm
    dom.btnResumeGame.addEventListener('click', () => {
      audio.playUiClick();
      dom.modalPauseConfirm.hidden = true;
    });
    dom.btnPauseToLevels.addEventListener('click', () => {
      audio.playUiClick();
      state.isPlaying = false;
      dom.modalPauseConfirm.hidden = true;
      showScreen('levels');
    });
    dom.btnPauseToHome.addEventListener('click', () => {
      audio.playUiClick();
      state.isPlaying = false;
      dom.modalPauseConfirm.hidden = true;
      showScreen('home');
    });

    // Victory screen buttons
    dom.btnPlayAgain.addEventListener('click', () => {
      audio.playUiClick();
      audio.startBgMusic();
      stopConfetti();
      state.runResults = {};
      launchLevelWithTransition(0);
    });
    dom.btnBackToHome.addEventListener('click', () => {
      audio.playUiClick();
      stopConfetti();
      showScreen('home');
    });

    // Resize responsive
    window.addEventListener('resize', () => {
      resizeCanvases();
      initBgParticles();
      if (state.currentScreen === 'game' && state.orbs.length > 0) {
        const lvl = LEVELS[state.currentLevelIdx];
        computeOrbDiameter(lvl.activeTriads * 3);
        const { width, height } = getArenaBounds();
        state.orbs.forEach((orb) => {
          orb.r = state.orbDiameter / 2;
          orb.el.style.width = `${state.orbDiameter}px`;
          orb.el.style.height = `${state.orbDiameter}px`;
          const wordEl = orb.el.querySelector('.orb-word');
          if (wordEl) {
            wordEl.style.fontSize = `${computeOrbFontSize(orb.text, state.orbDiameter)}px`;
          }
          orb.x = Math.max(orb.r + 8, Math.min(width - orb.r - 8, orb.x));
          orb.y = Math.max(orb.r + 36, Math.min(height - orb.r - 16, orb.y));
        });
      }
    });

    // Keyboard shortcut ESC untuk tutup modal / jeda
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!dom.modalHowToPlay.hidden) {
          dom.modalHowToPlay.hidden = true;
        } else if (state.currentScreen === 'game' && dom.modalLevelComplete.hidden) {
          dom.modalPauseConfirm.hidden = !dom.modalPauseConfirm.hidden;
        }
      }
    });
  }

  /* ========================================================================
     12. INISIALISASI APLIKASI
     ======================================================================== */
  function init() {
    resizeCanvases();
    initBgParticles();
    buildHomeFloatingOrbs();
    buildHomeMemberStrip();
    refreshHomeSummary();
    updateAudioButtons();
    bindEvents();
    requestAnimationFrame(mainLoop);
  }

  init();
})();
