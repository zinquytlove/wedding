/* =========================================================
   SERENE BLUE & WHITE VIETNAMESE WEDDING INVITATION
   Guest Mode + Hidden Admin Customizer (PBKDF2-SHA256)
   ========================================================= */

(() => {
  'use strict';

  const STORAGE_KEY = 'wedding_invitation_config_v4';
  const AUDIO_STORAGE_NOTE = 'wedding_invitation_custom_audio_name_v4';

  const VIETNAM_BANKS = [
    { id: 'VCB', name: 'Vietcombank' },
    { id: 'TCB', name: 'Techcombank' },
    { id: 'MB', name: 'MB Bank' },
    { id: 'ACB', name: 'ACB' },
    { id: 'BIDV', name: 'BIDV' },
    { id: 'ICB', name: 'VietinBank' },
    { id: 'TPB', name: 'TPBank' },
    { id: 'VPB', name: 'VPBank' },
    { id: 'STB', name: 'Sacombank' },
    { id: 'VIB', name: 'VIB' },
    { id: 'SHB', name: 'SHB' },
    { id: 'HDB', name: 'HDBank' },
    { id: 'MSB', name: 'MSB' }
  ];

  const SYNTH_PRESETS = {
    canon: {
      label: 'Giai điệu Canon dịu nhẹ (Mặc định)',
      tempoMs: 560,
      wave: 'triangle',
      notes: [
        293.66, 369.99, 440.0, 587.33, 220.0, 329.63, 440.0, 554.37,
        246.94, 369.99, 493.88, 587.33, 185.0, 293.66, 369.99, 440.0,
        196.0, 293.66, 392.0, 493.88, 146.83, 220.0, 293.66, 369.99,
        196.0, 293.66, 392.0, 493.88, 220.0, 329.63, 440.0, 554.37
      ]
    },
    moonlight: {
      label: 'Khúc Piano Đêm Xanh',
      tempoMs: 680,
      wave: 'sine',
      notes: [
        261.63, 329.63, 392.0, 493.88, 329.63, 392.0, 523.25, 493.88,
        220.0, 261.63, 329.63, 440.0, 261.63, 329.63, 392.0, 329.63,
        174.61, 220.0, 261.63, 349.23, 220.0, 261.63, 329.63, 293.66,
        196.0, 246.94, 293.66, 392.0, 246.94, 293.66, 349.23, 293.66
      ]
    },
    musicbox: {
      label: 'Hộp Nhạc Pha Lê',
      tempoMs: 490,
      wave: 'sine',
      notes: [
        523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46,
        493.88, 587.33, 783.99, 659.25, 523.25, 659.25, 783.99, 1046.5,
        880.0, 698.46, 587.33, 659.25, 783.99, 659.25, 523.25, 587.33
      ]
    }
  };

  const DEFAULT_CONFIG = {
    meta: {
      title: 'Thiệp Cưới Online — Văn Quyết & Quỳnh Duyên',
      monogram: 'Q & D',
      adminPasswordHash: 'pbkdf2-sha256$100000$d9cef3412372fa77daa42baab6b483dd$96ea28d78182d9ddcf2c330d512d1184c91b7f7c01c70d2e68e6eb11773c4b6d',
      showAiDemoNote: false
    },
    envelope: {
      greetingPrefix: 'Trân trọng kính mời',
      defaultGuestName: 'Quý khách & Gia đình',
      tagline: 'ĐẾN CHUNG VUI TRONG NGÀY TRỌNG ĐẠI CỦA CHÚNG TÔI',
      buttonText: 'Mở Thiệp'
    },
    hero: {
      eyebrow: 'SAVE THE DATE',
      quote: 'Hạnh phúc không phải là điểm đến, mà là hành trình hai trái tim cùng nhau đi qua từng mùa nắng dịu.',
      coverImage: 'assets/images/hero-couple.jpg',
      dateDisplay: '24 . 05 . 2027',
      locationShort: 'TP. Hồ Chí Minh'
    },
    weddingDate: {
      isoDate: '2027-05-24T18:00:00+07:00',
      solarDisplay: 'Chủ Nhật, 24 tháng 05 năm 2027',
      lunarDisplay: 'Nhằm ngày 19 tháng 04 năm Đinh Mùi',
      year: 2027,
      month: 5,
      day: 24
    },
    groom: {
      shortName: 'Văn Quyết',
      fullName: 'Nguyễn Văn Quyết',
      roleLabel: 'Chú rể',
      order: 'Thứ nam',
      father: 'Ông Nguyễn Quốc Bảo',
      mother: 'Bà Hoàng Thanh Hà',
      hometown: 'Quận 3, TP. Hồ Chí Minh',
      bio: 'Một người yêu sự bình yên, luôn tin rằng những điều dịu dàng nhất lại bền lâu nhất.',
      photo: 'assets/images/groom.jpg'
    },
    bride: {
      shortName: 'Quỳnh Duyên',
      fullName: 'Nguyễn Quỳnh Duyên',
      roleLabel: 'Cô dâu',
      order: 'Út nữ',
      father: 'Ông Nguyễn Văn Hùng',
      mother: 'Bà Lê Thị Mai',
      hometown: 'TP. Đà Lạt, Lâm Đồng',
      bio: 'Cô gái mê hoa cẩm tú cầu xanh, trà ấm buổi sớm và những chuyến đi có anh bên cạnh.',
      photo: 'assets/images/bride.jpg'
    },
    events: [
      {
        id: 'ceremony',
        title: 'Lễ Thành Hôn',
        subtitle: 'Nghi lễ truyền thống tại tư gia',
        time: '09:00',
        dateText: 'Chủ Nhật, 24/05/2027',
        lunarText: '19/04 năm Đinh Mùi',
        venue: 'Tư gia Nhà Trai',
        address: '128 Nguyễn Đình Chiểu, Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh',
        mapUrl: 'https://maps.google.com/?q=128+Nguyen+Dinh+Chieu+Quan+3+TP+HCM',
        note: 'Gia đình đón tiếp trà ấm và dùng bữa thân mật sau nghi lễ.'
      },
      {
        id: 'reception',
        title: 'Tiệc Cưới Thân Mật',
        subtitle: 'Đón khách 17:30 · Khai tiệc 18:30',
        time: '18:00',
        dateText: 'Chủ Nhật, 24/05/2027',
        lunarText: '19/04 năm Đinh Mùi',
        venue: 'The Glasshouse Garden',
        address: '26 Thảo Điền, Phường Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh',
        mapUrl: 'https://maps.google.com/?q=Thao+Dien+Thu+Duc+TP+HCM',
        note: 'Không gian nhà kính ngoài trời dịu mát với sắc hoa xanh trắng.'
      }
    ],
    venueBanner: {
      image: 'assets/images/gallery-venue.jpg',
      caption: 'Không gian tiệc cưới · The Glasshouse Garden'
    },
    gallery: [
      { id: 'g1', src: 'assets/images/hero-couple.jpg', caption: 'Dưới vòm hoa cẩm tú cầu xanh' },
      { id: 'g2', src: 'assets/images/gallery-coast.jpg', caption: 'Hoàng hôn dịu dàng bên biển' },
      { id: 'g3', src: 'assets/images/bride.jpg', caption: 'Nụ cười trong sáng của cô dâu' },
      { id: 'g4', src: 'assets/images/groom.jpg', caption: 'Chú rể trong ánh nắng sớm' },
      { id: 'g5', src: 'assets/images/gallery-rings.jpg', caption: 'Tín vật cho lời hẹn ước trọn đời' },
      { id: 'g6', src: 'assets/images/gallery-venue.jpg', caption: 'Không gian nhà kính chờ ngày chung đôi' }
    ],
    music: {
      enabled: true,
      mode: 'synth',
      synthPreset: 'canon',
      customUrl: '',
      customTitle: 'Giai điệu Canon dịu nhẹ (Mặc định)'
    },
    gifts: {
      heading: 'Hộp Mừng Cưới',
      note: 'Sự hiện diện của quý khách là niềm vinh hạnh lớn nhất với gia đình chúng tôi. Nếu ở xa hoặc chưa thể tham dự, quý khách có thể gửi quà mừng qua thông tin dưới đây.',
      accounts: [
        {
          id: 'groom-bank',
          label: 'Mừng cưới Nhà Trai',
          bankId: 'VCB',
          bankName: 'Vietcombank',
          accountNumber: '0123456789',
          accountName: 'NGUYEN VAN QUYET',
          transferNote: 'Mung cuoi Van Quyet Quynh Duyen',
          customQrImage: ''
        },
        {
          id: 'bride-bank',
          label: 'Mừng cưới Nhà Gái',
          bankId: 'TCB',
          bankName: 'Techcombank',
          accountNumber: '9876543210',
          accountName: 'NGUYEN QUYNH DUYEN',
          transferNote: 'Mung cuoi Quynh Duyen Van Quyet',
          customQrImage: ''
        }
      ]
    },
    closing: {
      eyebrow: 'LỜI MỜI & CẢM ƠN',
      title: 'Hẹn gặp bạn trong ngày vui',
      message: 'Ngày trọng đại sẽ trở nên trọn vẹn hơn bao giờ hết khi có sự hiện diện, nụ cười và lời chúc tốt đẹp của gia đình, người thân và những người bạn trân quý. Rất hân hạnh được đón tiếp quý khách đến chung vui cùng hai gia đình chúng tôi.',
      signature: 'Trân trọng, Văn Quyết & Quỳnh Duyên'
    }
  };

  /* -------------------- PASSWORD HASHING (PBKDF2-HMAC-SHA256) -------------------- */
  function bytesToHex(bytes) {
    return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
  }

  function hexToBytes(hex) {
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) {
      out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    }
    return out;
  }

  function constantTimeEqualHex(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
  }

  async function derivePbkdf2Sha256(password, saltBytes, iterations) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error('Trình duyệt không hỗ trợ Web Crypto API (hãy mở qua https:// hoặc http://localhost).');
    }
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
      'raw',
      enc.encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    );
    const derivedBits = await window.crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        hash: 'SHA-256',
        salt: saltBytes,
        iterations
      },
      keyMaterial,
      256
    );
    return bytesToHex(new Uint8Array(derivedBits));
  }

  async function hashPassword(password) {
    const iterations = 100000;
    const salt = new Uint8Array(16);
    window.crypto.getRandomValues(salt);
    const hashHex = await derivePbkdf2Sha256(password, salt, iterations);
    return `pbkdf2-sha256$${iterations}$${bytesToHex(salt)}$${hashHex}`;
  }

  async function verifyPassword(password, storedHash) {
    if (!storedHash || typeof storedHash !== 'string') return false;
    const parts = storedHash.split('$');
    if (parts.length !== 4 || parts[0] !== 'pbkdf2-sha256') return false;
    const iterations = Number(parts[1]);
    const saltHex = parts[2];
    const expectedHex = parts[3];
    if (!iterations || !saltHex || !expectedHex) return false;
    const computedHex = await derivePbkdf2Sha256(password, hexToBytes(saltHex), iterations);
    return constantTimeEqualHex(computedHex, expectedHex);
  }

  /* -------------------- STATE -------------------- */
  let state = clone(DEFAULT_CONFIG);
  let activeAdminTab = 'general';
  let adminUnlocked = false;
  let countdownTimer = null;
  let lightboxIndex = 0;
  let toastTimer = null;
  let sessionAudioObjectUrl = '';
  let sessionAudioFileName = '';

  /* -------------------- MUSIC ENGINE -------------------- */
  const musicEngine = {
    isPlaying: false,
    audioEl: new Audio(),
    audioCtx: null,
    synthTimer: null,
    noteIdx: 0,

    init() {
      this.audioEl.loop = true;
      this.audioEl.volume = 0.45;
      this.audioEl.addEventListener('error', () => {
        if (this.isPlaying && state.music.mode !== 'synth') {
          showToast('Không phát được file/link nhạc, đang chuyển sang giai điệu mẫu.');
          this.stop();
          this.playSynth();
        }
      });
    },

    play() {
      if (!state.music.enabled) return;
      this.stop();
      this.isPlaying = true;
      updateMusicButton();

      const src = this.getActiveAudioSrc();
      if (state.music.mode !== 'synth' && src) {
        this.audioEl.src = src;
        this.audioEl.play().catch(() => {
          this.playSynth();
        });
      } else {
        this.playSynth();
      }
    },

    getActiveAudioSrc() {
      if (state.music.mode === 'upload' && sessionAudioObjectUrl) return sessionAudioObjectUrl;
      if (state.music.mode === 'url' && state.music.customUrl.trim()) return state.music.customUrl.trim();
      return '';
    },

    playSynth() {
      const preset = SYNTH_PRESETS[state.music.synthPreset] || SYNTH_PRESETS.canon;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!this.audioCtx) this.audioCtx = new AudioCtx();
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume().catch(() => {});
        }
      } catch {
        return;
      }

      this.noteIdx = 0;
      const playStep = () => {
        if (!this.isPlaying || !this.audioCtx) return;
        const freq = preset.notes[this.noteIdx % preset.notes.length];
        this.noteIdx += 1;

        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const overtone = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        const filter = this.audioCtx.createBiquadFilter();

        osc.type = preset.wave;
        osc.frequency.setValueAtTime(freq, now);
        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(freq * 2, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1600, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.055, now + 0.045);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

        const overGain = this.audioCtx.createGain();
        overGain.gain.value = 0.16;

        osc.connect(filter);
        overtone.connect(overGain);
        overGain.connect(filter);
        filter.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 1.5);
        overtone.stop(now + 1.5);
      };

      playStep();
      this.synthTimer = setInterval(playStep, preset.tempoMs);
    },

    stop() {
      this.isPlaying = false;
      if (this.synthTimer) {
        clearInterval(this.synthTimer);
        this.synthTimer = null;
      }
      this.audioEl.pause();
      updateMusicButton();
    },

    toggle() {
      if (this.isPlaying) {
        this.stop();
        showToast('Đã tạm dừng nhạc nền');
      } else {
        this.play();
        showToast('Đang phát nhạc nền cưới');
      }
    }
  };

  /* -------------------- HELPERS -------------------- */
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== 'object') return target;
    const out = Array.isArray(target) ? target.slice() : { ...target };
    for (const key of Object.keys(source)) {
      const sv = source[key];
      const tv = target ? target[key] : undefined;
      if (sv && typeof sv === 'object' && !Array.isArray(sv) && tv && typeof tv === 'object' && !Array.isArray(tv)) {
        out[key] = deepMerge(tv, sv);
      } else if (sv !== undefined) {
        out[key] = sv;
      }
    }
    return out;
  }

  function $(id) {
    return document.getElementById(id);
  }

  function setText(id, val) {
    const el = $(id);
    if (el) el.textContent = val ?? '';
  }

  function showToast(msg) {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2900);
  }

  function getGuestParamName() {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get('guest') || params.get('to');
    return guest ? guest.trim() : '';
  }

  function saveState(quiet = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const status = $('adminSaveStatus');
      if (status) status.textContent = 'Đã lưu tạm trên trình duyệt ✓';
      if (!quiet) showToast('Đã lưu thay đổi & cập nhật thiệp!');
    } catch {
      showToast('Dung lượng ảnh quá lớn cho bộ nhớ trình duyệt. Hãy nén nhỏ hoặc xuất file JSON.');
    }
  }

  function compressImageFile(file, maxDim = 1100, quality = 0.8) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let { width, height } = img;
          if (Math.max(width, height) > maxDim) {
            const ratio = maxDim / Math.max(width, height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* Deterministic crisp fallback QR canvas (used if VietQR image cannot load offline) */
  function drawFallbackQr(canvas, seedText, label) {
    const size = 240;
    const cells = 25;
    const pad = 16;
    const cell = (size - pad * 2) / cells;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    let h = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      h ^= seedText.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const rand = () => {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      return ((h >>> 0) % 1000) / 1000;
    };

    const drawFinder = (gx, gy) => {
      ctx.fillStyle = '#1e354d';
      ctx.fillRect(pad + gx * cell, pad + gy * cell, 7 * cell, 7 * cell);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(pad + (gx + 1) * cell, pad + (gy + 1) * cell, 5 * cell, 5 * cell);
      ctx.fillStyle = '#4877a1';
      ctx.fillRect(pad + (gx + 2) * cell, pad + (gy + 2) * cell, 3 * cell, 3 * cell);
    };

    const isFinderArea = (x, y) =>
      (x < 8 && y < 8) || (x > cells - 9 && y < 8) || (x < 8 && y > cells - 9);

    ctx.fillStyle = '#1e354d';
    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        if (isFinderArea(x, y)) continue;
        if (x >= 10 && x <= 14 && y >= 10 && y <= 14) continue;
        if (rand() > 0.48) {
          ctx.fillRect(pad + x * cell, pad + y * cell, cell - 0.5, cell - 0.5);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(cells - 7, 0);
    drawFinder(0, cells - 7);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(pad + 9.5 * cell, pad + 9.5 * cell, 6 * cell, 6 * cell);
    ctx.strokeStyle = '#91b3d2';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(pad + 9.8 * cell, pad + 9.8 * cell, 5.4 * cell, 5.4 * cell);
    ctx.fillStyle = '#4877a1';
    ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label || 'VietQR', size / 2, size / 2);
  }

  function buildVietQrUrl(acc) {
    const bank = encodeURIComponent(acc.bankId || 'VCB');
    const num = encodeURIComponent((acc.accountNumber || '').replace(/\s+/g, ''));
    const info = encodeURIComponent(acc.transferNote || 'Mung cuoi');
    const holder = encodeURIComponent(acc.accountName || '');
    return `https://img.vietqr.io/image/${bank}-${num}-compact2.png?addInfo=${info}&accountName=${holder}`;
  }

  function updateMusicButton() {
    const btn = $('musicToggleBtn');
    if (!btn) return;
    btn.classList.toggle('is-playing', musicEngine.isPlaying);
    btn.setAttribute('aria-label', musicEngine.isPlaying ? 'Tắt nhạc nền' : 'Phát nhạc nền');
  }

  /* -------------------- RENDER GUEST VIEW -------------------- */
  function renderGuest() {
    document.title = state.meta.title || `Thiệp Cưới — ${state.groom.shortName} & ${state.bride.shortName}`;

    // Envelope
    setText('envMonogramTop', state.meta.monogram);
    setText('envSealText', state.meta.monogram.replace(/\s+/g, ''));
    setText('envPeekNames', `${state.groom.shortName} & ${state.bride.shortName}`);
    setText('envPeekDate', state.hero.dateDisplay);
    setText('envPrefix', state.envelope.greetingPrefix);
    const paramGuest = getGuestParamName();
    setText('envGuestName', paramGuest || state.envelope.defaultGuestName);
    setText('envTagline', state.envelope.tagline);
    setText('envBtnText', state.envelope.buttonText);

    // Nav & Hero
    setText('navBrand', state.meta.monogram);
    setText('heroEyebrow', state.hero.eyebrow);
    setText('heroGroomShort', state.groom.shortName);
    setText('heroBrideShort', state.bride.shortName);
    setText('heroDateDisplay', state.hero.dateDisplay);
    setText('heroLocationShort', state.hero.locationShort);
    setText('heroQuote', state.hero.quote);
    $('heroCoverImg').src = state.hero.coverImage;
    $('heroCoverImg').alt = `Ảnh cưới ${state.groom.shortName} và ${state.bride.shortName}`;
    setText('heroSolarShort', `${String(state.weddingDate.day).padStart(2, '0')}/${String(state.weddingDate.month).padStart(2, '0')}/${state.weddingDate.year}`);
    setText('heroLunarShort', state.weddingDate.lunarDisplay.replace(/^Nhằm ngày\s*/i, ''));
    $('aiDemoBanner').hidden = !state.meta.showAiDemoNote;

    // Couple
    $('groomPhoto').src = state.groom.photo;
    $('groomPhoto').alt = `Chú rể ${state.groom.fullName}`;
    setText('groomRole', `${state.groom.roleLabel} · ${state.groom.order}`);
    setText('groomFullName', state.groom.fullName);
    setText('groomFather', state.groom.father);
    setText('groomMother', state.groom.mother);
    setText('groomHometown', state.groom.hometown);
    setText('groomBio', state.groom.bio);

    $('bridePhoto').src = state.bride.photo;
    $('bridePhoto').alt = `Cô dâu ${state.bride.fullName}`;
    setText('brideRole', `${state.bride.roleLabel} · ${state.bride.order}`);
    setText('brideFullName', state.bride.fullName);
    setText('brideFather', state.bride.father);
    setText('brideMother', state.bride.mother);
    setText('brideHometown', state.bride.hometown);
    setText('brideBio', state.bride.bio);

    // Calendar & Countdown
    setText('weddingSolarTitle', state.weddingDate.solarDisplay);
    setText('weddingLunarSubtitle', state.weddingDate.lunarDisplay);
    renderCalendar();
    startCountdown();

    // Venue Banner & Events
    $('venueBannerImg').src = state.venueBanner.image;
    setText('venueBannerCaption', state.venueBanner.caption);

    $('eventsGrid').innerHTML = state.events.map(ev => `
      <article class="event-card">
        <span class="event-time-badge">${esc(ev.time)}</span>
        <h3 class="event-title">${esc(ev.title)}</h3>
        <p class="event-subtitle">${esc(ev.subtitle)}</p>
        <div class="event-detail">
          <p><strong>${esc(ev.dateText)}</strong> · ${esc(ev.lunarText)}</p>
          <p class="event-venue-name">${esc(ev.venue)}</p>
          <p>${esc(ev.address)}</p>
        </div>
        <p class="event-note">${esc(ev.note)}</p>
        <a href="${esc(ev.mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">
          <svg viewBox="0 0 24 24" class="icon-sm" aria-hidden="true"><path d="M12 21s-7-5.8-7-11a7 7 0 0 1 14 0c0 5.2-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
          Mở Google Maps
        </a>
      </article>
    `).join('');

    // Gallery
    $('galleryGrid').innerHTML = state.gallery.map((photo, idx) => `
      <button type="button" class="gallery-item" data-gallery-idx="${idx}" aria-label="Xem ảnh: ${esc(photo.caption)}">
        <img src="${esc(photo.src)}" alt="${esc(photo.caption)}" />
        <span class="gallery-caption">${esc(photo.caption)}</span>
      </button>
    `).join('');

    $('galleryGrid').querySelectorAll('[data-gallery-idx]').forEach(btn => {
      btn.addEventListener('click', () => openLightbox(Number(btn.dataset.galleryIdx)));
    });

    // Gifts / VietQR
    setText('giftsHeading', state.gifts.heading);
    setText('giftsNote', state.gifts.note);
    renderGifts();

    // Closing Invitation / Thank You Note
    setText('closingEyebrow', state.closing.eyebrow);
    setText('closingTitle', state.closing.title);
    setText('closingMessage', state.closing.message);
    setText('closingSignature', state.closing.signature);

    // Minimal Footer
    setText('footerMonogram', state.meta.monogram);
    setText('footerNames', `${state.groom.shortName} & ${state.bride.shortName}`);
    setText('footerDate', state.hero.dateDisplay);
  }

  function renderCalendar() {
    const year = Number(state.weddingDate.year) || 2027;
    const month = Number(state.weddingDate.month) || 5;
    const day = Number(state.weddingDate.day) || 24;

    setText('calMonthTitle', `Tháng ${String(month).padStart(2, '0')}`);
    setText('calYearTitle', String(year));

    const firstDay = new Date(year, month - 1, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month, 0).getDate();

    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push('<span class="cal-day is-empty" aria-hidden="true"></span>');
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const cls = d === day ? 'cal-day is-wedding' : 'cal-day';
      cells.push(`<span class="${cls}"${d === day ? ' aria-label="Ngày cưới"' : ''}>${d}</span>`);
    }
    $('calDaysGrid').innerHTML = cells.join('');
  }

  function startCountdown() {
    clearInterval(countdownTimer);
    const update = () => {
      const target = new Date(state.weddingDate.isoDate).getTime();
      const diff = target - Date.now();
      if (Number.isNaN(target) || diff <= 0) {
        setText('cdDays', '00');
        setText('cdHours', '00');
        setText('cdMins', '00');
        setText('cdSecs', '00');
        setText('countdownNote', 'Hôm nay chính là ngày hạnh phúc nhất của chúng tôi!');
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setText('cdDays', String(d).padStart(2, '0'));
      setText('cdHours', String(h).padStart(2, '0'));
      setText('cdMins', String(m).padStart(2, '0'));
      setText('cdSecs', String(s).padStart(2, '0'));
      setText('countdownNote', 'Đếm ngược đến khoảnh khắc chúng tôi chính thức về chung một nhà.');
    };
    update();
    countdownTimer = setInterval(update, 1000);
  }

  function renderGifts() {
    const grid = $('giftsGrid');
    grid.innerHTML = state.gifts.accounts.map((acc, idx) => {
      const qrSrc = acc.customQrImage ? acc.customQrImage : buildVietQrUrl(acc);
      return `
        <article class="gift-card">
          <h3 class="gift-label">${esc(acc.label)}</h3>
          <div class="qr-frame" id="qrFrame-${idx}">
            <img src="${esc(qrSrc)}" alt="Mã QR ${esc(acc.label)}" data-qr-idx="${idx}" loading="lazy" />
          </div>
          <div class="gift-bank-meta">
            <p class="gift-bank-name">${esc(acc.bankName)} (${esc(acc.bankId)})</p>
            <p class="gift-acc-num">${esc(acc.accountNumber)}</p>
            <p class="gift-acc-holder">${esc(acc.accountName)}</p>
          </div>
          <div class="gift-actions">
            <button type="button" class="btn-primary btn-sm" data-copy-acc="${esc(acc.accountNumber)}">Sao chép STK</button>
            <button type="button" class="btn-outline btn-sm" data-copy-note="${esc(acc.transferNote)}">Copy nội dung</button>
          </div>
          <p class="gift-demo-badge">${acc.customQrImage ? 'Mã QR chuyển khoản' : 'Quét mã VietQR hoặc sao chép số tài khoản'}</p>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('img[data-qr-idx]').forEach(img => {
      img.addEventListener('error', () => {
        const idx = Number(img.dataset.qrIdx);
        const acc = state.gifts.accounts[idx];
        const frame = $(`qrFrame-${idx}`);
        if (!frame || !acc) return;
        const canvas = document.createElement('canvas');
        drawFallbackQr(canvas, `${acc.bankId}-${acc.accountNumber}-${acc.accountName}`, acc.bankId);
        frame.innerHTML = '';
        frame.appendChild(canvas);
      });
    });

    grid.querySelectorAll('[data-copy-acc]').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.copyAcc, 'Đã sao chép số tài khoản!'));
    });
    grid.querySelectorAll('[data-copy-note]').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.copyNote, 'Đã sao chép nội dung chuyển khoản!'));
    });
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast('Không thể sao chép tự động, vui lòng bôi đen để copy.');
    }
    ta.remove();
  }

  /* -------------------- ENVELOPE -------------------- */
  function openEnvelope() {
    const card = $('envelopeCard');
    const overlay = $('envelopeOverlay');
    card.classList.add('is-opening');
    if (state.music.enabled && !musicEngine.isPlaying) {
      musicEngine.play();
    }
    setTimeout(() => {
      overlay.classList.add('is-hidden');
      document.body.classList.remove('envelope-locked');
      window.scrollTo({ top: 0, behavior: 'instant' });
      triggerReveals();
    }, 820);
  }

  function reopenEnvelope() {
    const card = $('envelopeCard');
    const overlay = $('envelopeOverlay');
    card.classList.remove('is-opening');
    overlay.classList.remove('is-hidden');
    document.body.classList.add('envelope-locked');
  }

  /* -------------------- ADD TO CALENDAR (.ics) -------------------- */
  function downloadIcs() {
    const start = new Date(state.weddingDate.isoDate);
    if (Number.isNaN(start.getTime())) {
      showToast('Ngày cưới chưa hợp lệ để xuất lịch.');
      return;
    }
    const end = new Date(start.getTime() + 3 * 3600 * 1000);
    const fmt = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const mainEvent = state.events[state.events.length - 1] || state.events[0] || {};
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ThiepCuoiOnline//VN',
      'BEGIN:VEVENT',
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:Đám cưới ${state.groom.shortName} & ${state.bride.shortName}`,
      `LOCATION:${mainEvent.venue || ''} - ${mainEvent.address || ''}`,
      `DESCRIPTION:${state.closing.message || state.hero.quote || ''}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dam-cuoi.ics';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải file lịch (.ics)!');
  }

  /* -------------------- LIGHTBOX -------------------- */
  function openLightbox(idx) {
    if (!state.gallery.length) return;
    lightboxIndex = (idx + state.gallery.length) % state.gallery.length;
    const item = state.gallery[lightboxIndex];
    $('lightboxImg').src = item.src;
    $('lightboxImg').alt = item.caption || '';
    setText('lightboxCaption', item.caption || '');
    $('lightboxModal').hidden = false;
  }

  function closeLightbox() {
    $('lightboxModal').hidden = true;
  }

  function stepLightbox(delta) {
    openLightbox(lightboxIndex + delta);
  }

  /* -------------------- SCROLL REVEAL -------------------- */
  let revealObserver;
  function triggerReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    els.forEach(el => {
      if (!el.classList.contains('is-visible')) revealObserver.observe(el);
    });
  }

  /* -------------------- PETALS CANVAS -------------------- */
  function initPetals() {
    const canvas = $('petalsCanvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const petals = Array.from({ length: 18 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 3 + Math.random() * 4.5,
      vy: 0.35 + Math.random() * 0.55,
      vx: -0.25 + Math.random() * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      alpha: 0.25 + Math.random() * 0.3,
      blue: Math.random() > 0.45
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of petals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.angle * 1.4) * 0.25;
        p.angle += p.spin;
        if (p.y > h + 16) {
          p.y = -16;
          p.x = Math.random() * w;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.blue ? '#b9d4ec' : '#ffffff';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* -------------------- HIDDEN ADMIN ACCESS & DRAWER -------------------- */
  function requestAdminAccess() {
    if (adminUnlocked) {
      openAdminDrawer();
      return;
    }
    $('pinInput').value = '';
    $('pinError').hidden = true;
    $('pinModal').hidden = false;
    setTimeout(() => $('pinInput').focus(), 80);
  }

  function openAdminDrawer() {
    adminUnlocked = true;
    $('pinModal').hidden = true;
    $('envelopeOverlay').classList.add('is-hidden');
    document.body.classList.remove('envelope-locked');
    $('adminDrawer').hidden = false;
    document.body.classList.add('admin-open');
    triggerReveals();
    renderAdminTab(activeAdminTab);
  }

  function closeAdminDrawer() {
    $('adminDrawer').hidden = true;
    document.body.classList.remove('admin-open');
  }

  function renderAdminTab(tab) {
    activeAdminTab = tab;
    document.querySelectorAll('.admin-tab').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.tab === tab);
    });
    const body = $('adminBody');
    if (tab === 'general') body.innerHTML = buildGeneralTab();
    else if (tab === 'events') body.innerHTML = buildEventsTab();
    else if (tab === 'photos') body.innerHTML = buildPhotosTab();
    else if (tab === 'music') body.innerHTML = buildMusicTab();
    else if (tab === 'gifts') body.innerHTML = buildGiftsTab();
    else if (tab === 'github') body.innerHTML = buildGithubTab();

    bindAdminTabEvents(tab);
  }

  function buildGeneralTab() {
    const baseUrl = window.location.href.split('?')[0].split('#')[0];
    return `
      <div class="admin-section">
        <h3 class="admin-section-title">Cặp đôi &amp; Hiển thị chung</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Tên ngắn Chú rể</label>
            <input data-bind="groom.shortName" value="${esc(state.groom.shortName)}" />
          </div>
          <div class="form-group">
            <label>Tên ngắn Cô dâu</label>
            <input data-bind="bride.shortName" value="${esc(state.bride.shortName)}" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Họ tên Chú rể</label>
            <input data-bind="groom.fullName" value="${esc(state.groom.fullName)}" />
          </div>
          <div class="form-group">
            <label>Họ tên Cô dâu</label>
            <input data-bind="bride.fullName" value="${esc(state.bride.fullName)}" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Chữ lồng (Monogram)</label>
            <input data-bind="meta.monogram" value="${esc(state.meta.monogram)}" />
          </div>
          <div class="form-group">
            <label>Ngày hiển thị Hero</label>
            <input data-bind="hero.dateDisplay" value="${esc(state.hero.dateDisplay)}" />
          </div>
        </div>
        <div class="form-group">
          <label>Câu quote lãng mạn</label>
          <textarea data-bind="hero.quote" rows="2">${esc(state.hero.quote)}</textarea>
        </div>
        <div class="form-group">
          <label>Địa điểm ngắn gọn</label>
          <input data-bind="hero.locationShort" value="${esc(state.hero.locationShort)}" />
        </div>
        <label class="inline-row" style="font-size:0.82rem;cursor:pointer;">
          <input type="checkbox" id="toggleAiNote" ${state.meta.showAiDemoNote ? 'checked' : ''} />
          Hiện dòng ghi chú "Hình ảnh minh họa tạm thời" dưới ảnh bìa
        </label>
      </div>

      <div class="admin-section">
        <h3 class="admin-section-title">Bảo mật Quản trị (PBKDF2-SHA256)</h3>
        <p class="admin-hint">Mật khẩu chỉ được lưu dưới dạng chuỗi băm một chiều có salt (không lưu bản gốc). Nhập mật khẩu mới bên dưới nếu bạn muốn thay đổi.</p>
        <div class="form-group">
          <label for="newAdminPassInput">Mật khẩu mới</label>
          <input id="newAdminPassInput" type="password" placeholder="Tối thiểu 6 ký tự..." autocomplete="new-password" />
        </div>
        <button type="button" class="btn-outline btn-sm" id="updateAdminPassBtn">Cập nhật mật khẩu</button>
      </div>

      <div class="admin-section">
        <h3 class="admin-section-title">Lời mời &amp; Cảm ơn cuối trang</h3>
        <div class="form-group">
          <label>Tiêu đề</label>
          <input data-bind="closing.title" value="${esc(state.closing.title)}" />
        </div>
        <div class="form-group">
          <label>Nội dung</label>
          <textarea data-bind="closing.message" rows="3">${esc(state.closing.message)}</textarea>
        </div>
        <div class="form-group" style="margin-bottom:0">
          <label>Chữ ký</label>
          <input data-bind="closing.signature" value="${esc(state.closing.signature)}" />
        </div>
      </div>

      <div class="admin-section">
        <h3 class="admin-section-title">Gia đình hai bên</h3>
        <div class="admin-card">
          <div class="form-group"><label>Cha chú rể</label><input data-bind="groom.father" value="${esc(state.groom.father)}" /></div>
          <div class="form-group"><label>Mẹ chú rể</label><input data-bind="groom.mother" value="${esc(state.groom.mother)}" /></div>
          <div class="form-group" style="margin-bottom:0"><label>Quê quán Nhà trai</label><input data-bind="groom.hometown" value="${esc(state.groom.hometown)}" /></div>
        </div>
        <div class="admin-card">
          <div class="form-group"><label>Cha cô dâu</label><input data-bind="bride.father" value="${esc(state.bride.father)}" /></div>
          <div class="form-group"><label>Mẹ cô dâu</label><input data-bind="bride.mother" value="${esc(state.bride.mother)}" /></div>
          <div class="form-group" style="margin-bottom:0"><label>Quê quán Nhà gái</label><input data-bind="bride.hometown" value="${esc(state.bride.hometown)}" /></div>
        </div>
      </div>

      <div class="admin-section">
        <h3 class="admin-section-title">Tạo link mời riêng từng khách</h3>
        <p class="admin-hint">Nhập tên khách mời để tạo đường dẫn cá nhân hóa hiện ngay trên phong bì (rất tiện gửi qua Zalo/Messenger).</p>
        <div class="form-group">
          <label>Tên khách mời</label>
          <input id="customGuestInput" placeholder="Ví dụ: Anh Minh &amp; Gia đình" />
        </div>
        <div class="invite-link-box" id="customGuestLink">${esc(baseUrl)}?guest=Anh%20Minh</div>
        <button type="button" class="btn-outline btn-sm" id="copyGuestLinkBtn">Sao chép link mời riêng</button>
      </div>
    `;
  }

  function buildEventsTab() {
    const isoDatePart = `${state.weddingDate.year}-${String(state.weddingDate.month).padStart(2, '0')}-${String(state.weddingDate.day).padStart(2, '0')}`;
    return `
      <div class="admin-section">
        <h3 class="admin-section-title">Ngày cưới chính</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Chọn ngày (dương lịch)</label>
            <input type="date" id="weddingDatePicker" value="${esc(isoDatePart)}" />
          </div>
          <div class="form-group">
            <label>Giờ khai tiệc (24h)</label>
            <input type="time" id="weddingTimePicker" value="${esc((state.weddingDate.isoDate.split('T')[1] || '18:00').slice(0, 5))}" />
          </div>
        </div>
        <div class="form-group">
          <label>Hiển thị Dương lịch</label>
          <input data-bind="weddingDate.solarDisplay" value="${esc(state.weddingDate.solarDisplay)}" />
        </div>
        <div class="form-group">
          <label>Hiển thị Âm lịch</label>
          <input data-bind="weddingDate.lunarDisplay" value="${esc(state.weddingDate.lunarDisplay)}" />
        </div>
      </div>

      <div class="admin-section">
        <h3 class="admin-section-title">Các buổi lễ &amp; Địa điểm</h3>
        ${state.events.map((ev, i) => `
          <div class="admin-card">
            <div class="form-row">
              <div class="form-group"><label>Tên sự kiện</label><input data-ev="${i}" data-field="title" value="${esc(ev.title)}" /></div>
              <div class="form-group"><label>Giờ bắt đầu</label><input data-ev="${i}" data-field="time" value="${esc(ev.time)}" /></div>
            </div>
            <div class="form-group"><label>Ghi chú ngắn</label><input data-ev="${i}" data-field="subtitle" value="${esc(ev.subtitle)}" /></div>
            <div class="form-group"><label>Tên địa điểm</label><input data-ev="${i}" data-field="venue" value="${esc(ev.venue)}" /></div>
            <div class="form-group"><label>Địa chỉ đầy đủ</label><input data-ev="${i}" data-field="address" value="${esc(ev.address)}" /></div>
            <div class="form-group" style="margin-bottom:0"><label>Link Google Maps</label><input data-ev="${i}" data-field="mapUrl" value="${esc(ev.mapUrl)}" /></div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function buildPhotosTab() {
    const slots = [
      { key: 'hero.coverImage', label: 'Ảnh bìa chính (Hero)', src: state.hero.coverImage },
      { key: 'groom.photo', label: 'Chân dung Chú rể', src: state.groom.photo },
      { key: 'bride.photo', label: 'Chân dung Cô dâu', src: state.bride.photo },
      { key: 'venueBanner.image', label: 'Ảnh không gian tiệc cưới', src: state.venueBanner.image }
    ];
    return `
      <div class="admin-section">
        <p class="admin-hint">Bạn có thể tải ảnh trực tiếp từ máy tính/điện thoại (tự động nén gọn để xem thử ngay) hoặc dán link ảnh (Cloudinary, GitHub Raw, Imgur...). Sau khi ưng ý, nhấn <strong>GitHub → Tải wedding-config.json</strong>.</p>
        <h3 class="admin-section-title">Ảnh chính trên thiệp</h3>
        ${slots.map(s => `
          <div class="admin-photo-row">
            <img class="admin-thumb" src="${esc(s.src)}" alt="${esc(s.label)}" />
            <div class="admin-photo-controls">
              <span class="admin-photo-label">${esc(s.label)}</span>
              <input data-photo-url="${esc(s.key)}" value="${esc(s.src.startsWith('data:') ? '' : s.src)}" placeholder="Hoặc dán link URL ảnh..." style="padding:6px 10px;border-radius:8px;border:1px solid var(--border-soft);font-size:0.78rem;" />
              <div class="inline-row">
                <label class="file-btn">Tải ảnh lên<input type="file" accept="image/*" data-photo-file="${esc(s.key)}" /></label>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="admin-section">
        <h3 class="admin-section-title">
          <span>Album ảnh cưới (${state.gallery.length} ảnh)</span>
          <label class="file-btn">+ Thêm ảnh<input type="file" accept="image/*" id="addGalleryFile" multiple /></label>
        </h3>
        <div class="inline-row" style="margin-bottom:12px;">
          <input id="newGalleryUrl" placeholder="Dán link ảnh mới rồi nhấn Thêm..." style="flex:1;padding:8px 10px;border-radius:8px;border:1px solid var(--border-soft);font-size:0.8rem;" />
          <button type="button" class="btn-outline btn-sm" id="addGalleryUrlBtn">Thêm URL</button>
        </div>
        ${state.gallery.map((g, i) => `
          <div class="admin-photo-row">
            <img class="admin-thumb" src="${esc(g.src)}" alt="${esc(g.caption)}" />
            <div class="admin-photo-controls">
              <input data-gal-caption="${i}" value="${esc(g.caption)}" placeholder="Chú thích ảnh..." style="padding:6px 10px;border-radius:8px;border:1px solid var(--border-soft);font-size:0.78rem;" />
              <div class="inline-row">
                <label class="file-btn">Thay ảnh<input type="file" accept="image/*" data-gal-file="${i}" /></label>
                <button type="button" class="link-btn" data-gal-del="${i}" style="color:#a44242">Xóa</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function buildMusicTab() {
    const mode = state.music.mode || 'synth';
    return `
      <div class="admin-section">
        <h3 class="admin-section-title">Điều khiển nhạc nền</h3>
        <label class="inline-row" style="font-size:0.86rem;cursor:pointer;margin-bottom:14px;">
          <input type="checkbox" id="musicEnabledToggle" ${state.music.enabled ? 'checked' : ''} />
          Bật nhạc nền khi khách mở thiệp
        </label>
        <div class="inline-row" style="margin-bottom:16px;">
          <button type="button" class="btn-primary btn-sm" id="adminPlayMusicBtn">${musicEngine.isPlaying ? 'Tạm dừng nghe thử' : 'Nghe thử ngay'}</button>
          <span style="font-size:0.78rem;color:var(--ink-muted)">Đang chọn: <strong>${esc(state.music.customTitle || 'Giai điệu mặc định')}</strong></span>
        </div>

        <div class="admin-card">
          <p class="admin-photo-label" style="margin:0 0 8px;">1. Giai điệu có sẵn (không cần mạng)</p>
          <div class="form-group" style="margin-bottom:8px;">
            <select id="synthPresetSelect">
              ${Object.entries(SYNTH_PRESETS).map(([k, v]) => `
                <option value="${k}" ${state.music.synthPreset === k ? 'selected' : ''}>${esc(v.label)}</option>
              `).join('')}
            </select>
          </div>
          <button type="button" class="btn-outline btn-sm" id="useSynthBtn">${mode === 'synth' ? 'Đang sử dụng ✓' : 'Chọn giai điệu này'}</button>
        </div>

        <div class="admin-card">
          <p class="admin-photo-label" style="margin:0 0 8px;">2. Tải file nhạc từ máy (.mp3 / .wav / .m4a)</p>
          <p class="admin-hint">Bản xem thử phát ngay lập tức trên trình duyệt. Khi đẩy lên GitHub Pages, hãy chép file MP3 vào thư mục <code>assets/music/</code> và điền đường dẫn <code>assets/music/ten-bai-hat.mp3</code> ở mục 3.</p>
          <label class="file-btn">Chọn file MP3 từ máy<input type="file" accept="audio/*" id="musicFileUpload" /></label>
          ${sessionAudioFileName ? `<p class="admin-hint" style="margin:8px 0 0;color:var(--blue-primary)">Đã nạp: <strong>${esc(sessionAudioFileName)}</strong></p>` : ''}
        </div>

        <div class="admin-card">
          <p class="admin-photo-label" style="margin:0 0 8px;">3. Dùng link MP3 / đường dẫn GitHub</p>
          <div class="form-group" style="margin-bottom:8px;">
            <input id="musicUrlInput" value="${esc(state.music.customUrl)}" placeholder="Ví dụ: assets/music/wedding-song.mp3 hoặc https://..." />
          </div>
          <button type="button" class="btn-outline btn-sm" id="useMusicUrlBtn">Áp dụng link nhạc</button>
        </div>
      </div>
    `;
  }

  function buildGiftsTab() {
    return `
      <div class="admin-section">
        <div class="form-group">
          <label>Tiêu đề mục Mừng cưới</label>
          <input data-bind="gifts.heading" value="${esc(state.gifts.heading)}" />
        </div>
        <div class="form-group">
          <label>Lời nhắn ngắn</label>
          <textarea data-bind="gifts.note" rows="3">${esc(state.gifts.note)}</textarea>
        </div>
      </div>

      <div class="admin-section">
        <h3 class="admin-section-title">Tài khoản &amp; Mã QR VietQR</h3>
        <p class="admin-hint">Nhập đúng Ngân hàng + Số tài khoản + Tên chủ TK để hệ thống tự sinh mã <strong>VietQR</strong> chuẩn ngân hàng Việt Nam — hoặc tải ảnh QR sẵn có của bạn lên.</p>
        ${state.gifts.accounts.map((acc, i) => `
          <div class="admin-card">
            <div class="form-group"><label>Nhãn hiển thị</label><input data-acc="${i}" data-field="label" value="${esc(acc.label)}" /></div>
            <div class="form-row">
              <div class="form-group">
                <label>Ngân hàng</label>
                <select data-acc="${i}" data-field="bankId">
                  ${VIETNAM_BANKS.map(b => `<option value="${b.id}" ${acc.bankId === b.id ? 'selected' : ''}>${esc(b.name)} (${b.id})</option>`).join('')}
                </select>
              </div>
              <div class="form-group"><label>Số tài khoản</label><input data-acc="${i}" data-field="accountNumber" value="${esc(acc.accountNumber)}" /></div>
            </div>
            <div class="form-group"><label>Tên chủ tài khoản (không dấu)</label><input data-acc="${i}" data-field="accountName" value="${esc(acc.accountName)}" /></div>
            <div class="form-group"><label>Nội dung chuyển khoản mặc định</label><input data-acc="${i}" data-field="transferNote" value="${esc(acc.transferNote)}" /></div>
            <div class="inline-row">
              <label class="file-btn">Tải ảnh QR riêng<input type="file" accept="image/*" data-qr-upload="${i}" /></label>
              ${acc.customQrImage ? `<button type="button" class="link-btn" data-qr-clear="${i}" style="color:#a44242">Dùng lại VietQR tự động</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function buildGithubTab() {
    return `
      <div class="admin-section">
        <h3 class="admin-section-title">Lưu cấu hình lên GitHub Pages</h3>
        <p class="admin-hint">Vì trang chạy hoàn toàn tĩnh (không cần server/database), mọi thay đổi trên web có thể xuất thành 1 file duy nhất để cập nhật thẳng lên GitHub:</p>
        <ol class="github-steps">
          <li>Nhấn <strong>Tải wedding-config.json</strong> bên dưới.</li>
          <li>Chép ảnh thật vào <code>assets/images/</code> và nhạc MP3 vào <code>assets/music/</code> (nếu có).</li>
          <li>Ghi đè file <code>data/wedding-config.json</code> rồi commit &amp; push lên GitHub Pages.</li>
        </ol>
        <div class="inline-row" style="margin-bottom:12px;">
          <button type="button" class="btn-primary btn-sm" id="exportJsonBtn">Tải wedding-config.json</button>
          <label class="file-btn">Nhập file JSON<input type="file" accept="application/json,.json" id="importJsonInput" /></label>
        </div>
        <button type="button" class="btn-danger" id="resetDemoBtn">Khôi phục cấu hình mặc định</button>
      </div>
    `;
  }

  function setPath(obj, path, value) {
    const parts = path.split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = value;
  }

  function bindAdminTabEvents(tab) {
    const body = $('adminBody');

    body.querySelectorAll('[data-bind]').forEach(el => {
      el.addEventListener('input', () => {
        setPath(state, el.dataset.bind, el.value);
        renderGuest();
        saveState(true);
      });
    });

    if (tab === 'general') {
      $('toggleAiNote')?.addEventListener('change', (e) => {
        state.meta.showAiDemoNote = e.target.checked;
        renderGuest();
        saveState(true);
      });
      $('updateAdminPassBtn')?.addEventListener('click', async () => {
        const val = $('newAdminPassInput').value;
        if (!val || val.length < 6) {
          showToast('Vui lòng nhập mật khẩu tối thiểu 6 ký tự.');
          return;
        }
        try {
          state.meta.adminPasswordHash = await hashPassword(val);
          $('newAdminPassInput').value = '';
          saveState();
          showToast('Đã băm & cập nhật mật khẩu mới (nhớ tải JSON khi đẩy GitHub).');
        } catch (err) {
          showToast(err.message || 'Không thể băm mật khẩu trên trình duyệt này.');
        }
      });
      const guestInput = $('customGuestInput');
      const linkBox = $('customGuestLink');
      const baseUrl = window.location.href.split('?')[0].split('#')[0];
      guestInput?.addEventListener('input', () => {
        const name = guestInput.value.trim() || 'Quý khách';
        linkBox.textContent = `${baseUrl}?guest=${encodeURIComponent(name)}`;
      });
      $('copyGuestLinkBtn')?.addEventListener('click', () => {
        copyText(linkBox.textContent, 'Đã sao chép đường link mời riêng!');
      });
    }

    if (tab === 'events') {
      const syncDateTime = () => {
        const dVal = $('weddingDatePicker').value;
        const tVal = $('weddingTimePicker').value || '18:00';
        if (!dVal) return;
        const [y, m, d] = dVal.split('-').map(Number);
        state.weddingDate.year = y;
        state.weddingDate.month = m;
        state.weddingDate.day = d;
        state.weddingDate.isoDate = `${dVal}T${tVal}:00+07:00`;
        const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
        const wd = weekdays[new Date(y, m - 1, d).getDay()];
        state.weddingDate.solarDisplay = `${wd}, ${String(d).padStart(2, '0')} tháng ${String(m).padStart(2, '0')} năm ${y}`;
        state.hero.dateDisplay = `${String(d).padStart(2, '0')} . ${String(m).padStart(2, '0')} . ${y}`;
        renderGuest();
        saveState(true);
      };
      $('weddingDatePicker')?.addEventListener('change', syncDateTime);
      $('weddingTimePicker')?.addEventListener('change', syncDateTime);

      body.querySelectorAll('[data-ev]').forEach(el => {
        el.addEventListener('input', () => {
          state.events[Number(el.dataset.ev)][el.dataset.field] = el.value;
          renderGuest();
          saveState(true);
        });
      });
    }

    if (tab === 'photos') {
      body.querySelectorAll('[data-photo-url]').forEach(inp => {
        inp.addEventListener('change', () => {
          const val = inp.value.trim();
          if (!val) return;
          setPath(state, inp.dataset.photoUrl, val);
          renderGuest();
          saveState(true);
          renderAdminTab('photos');
        });
      });
      body.querySelectorAll('[data-photo-file]').forEach(inp => {
        inp.addEventListener('change', async () => {
          const file = inp.files?.[0];
          if (!file) return;
          showToast('Đang xử lý & tối ưu ảnh...');
          try {
            const dataUrl = await compressImageFile(file, 1100, 0.78);
            setPath(state, inp.dataset.photoFile, dataUrl);
            renderGuest();
            saveState();
            renderAdminTab('photos');
          } catch {
            showToast('Không thể đọc file ảnh này.');
          }
        });
      });
      $('addGalleryUrlBtn')?.addEventListener('click', () => {
        const val = $('newGalleryUrl').value.trim();
        if (!val) return;
        state.gallery.push({ id: `g-${Date.now()}`, src: val, caption: 'Khoảnh khắc hạnh phúc' });
        renderGuest();
        saveState();
        renderAdminTab('photos');
      });
      $('addGalleryFile')?.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        showToast('Đang thêm ảnh vào album...');
        for (const f of files) {
          try {
            const dataUrl = await compressImageFile(f, 960, 0.76);
            state.gallery.push({ id: `g-${Date.now()}-${Math.random()}`, src: dataUrl, caption: f.name.replace(/\.[^.]+$/, '') });
          } catch { /* ignore invalid */ }
        }
        renderGuest();
        saveState();
        renderAdminTab('photos');
      });
      body.querySelectorAll('[data-gal-caption]').forEach(inp => {
        inp.addEventListener('input', () => {
          state.gallery[Number(inp.dataset.galCaption)].caption = inp.value;
          renderGuest();
          saveState(true);
        });
      });
      body.querySelectorAll('[data-gal-file]').forEach(inp => {
        inp.addEventListener('change', async () => {
          const file = inp.files?.[0];
          if (!file) return;
          const idx = Number(inp.dataset.galFile);
          try {
            state.gallery[idx].src = await compressImageFile(file, 960, 0.76);
            renderGuest();
            saveState();
            renderAdminTab('photos');
          } catch {
            showToast('Không thể thay ảnh.');
          }
        });
      });
      body.querySelectorAll('[data-gal-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.gallery.splice(Number(btn.dataset.galDel), 1);
          renderGuest();
          saveState(true);
          renderAdminTab('photos');
        });
      });
    }

    if (tab === 'music') {
      $('musicEnabledToggle')?.addEventListener('change', (e) => {
        state.music.enabled = e.target.checked;
        if (!state.music.enabled) musicEngine.stop();
        saveState(true);
      });
      $('adminPlayMusicBtn')?.addEventListener('click', () => {
        musicEngine.toggle();
        renderAdminTab('music');
      });
      $('useSynthBtn')?.addEventListener('click', () => {
        const key = $('synthPresetSelect').value;
        state.music.mode = 'synth';
        state.music.synthPreset = key;
        state.music.customTitle = SYNTH_PRESETS[key].label;
        saveState();
        musicEngine.play();
        renderAdminTab('music');
      });
      $('synthPresetSelect')?.addEventListener('change', (e) => {
        const key = e.target.value;
        state.music.mode = 'synth';
        state.music.synthPreset = key;
        state.music.customTitle = SYNTH_PRESETS[key].label;
        saveState(true);
        if (musicEngine.isPlaying) musicEngine.play();
      });
      $('musicFileUpload')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (sessionAudioObjectUrl) URL.revokeObjectURL(sessionAudioObjectUrl);
        sessionAudioObjectUrl = URL.createObjectURL(file);
        sessionAudioFileName = file.name;
        state.music.mode = 'upload';
        state.music.customTitle = file.name;
        try { localStorage.setItem(AUDIO_STORAGE_NOTE, file.name); } catch { /* ignore */ }
        musicEngine.play();
        showToast(`Đang phát thử: ${file.name}`);
        renderAdminTab('music');
      });
      $('useMusicUrlBtn')?.addEventListener('click', () => {
        const url = $('musicUrlInput').value.trim();
        if (!url) {
          showToast('Vui lòng nhập đường dẫn file MP3.');
          return;
        }
        state.music.mode = 'url';
        state.music.customUrl = url;
        state.music.customTitle = url.split('/').pop() || 'Nhạc tùy chỉnh';
        saveState();
        musicEngine.play();
        renderAdminTab('music');
      });
    }

    if (tab === 'gifts') {
      body.querySelectorAll('[data-acc]').forEach(el => {
        const eventType = el.tagName === 'SELECT' ? 'change' : 'input';
        el.addEventListener(eventType, () => {
          const acc = state.gifts.accounts[Number(el.dataset.acc)];
          acc[el.dataset.field] = el.value;
          if (el.dataset.field === 'bankId') {
            const bank = VIETNAM_BANKS.find(b => b.id === el.value);
            acc.bankName = bank ? bank.name : el.value;
          }
          renderGuest();
          saveState(true);
        });
      });
      body.querySelectorAll('[data-qr-upload]').forEach(inp => {
        inp.addEventListener('change', async () => {
          const file = inp.files?.[0];
          if (!file) return;
          const idx = Number(inp.dataset.qrUpload);
          try {
            state.gifts.accounts[idx].customQrImage = await compressImageFile(file, 700, 0.86);
            renderGuest();
            saveState();
            renderAdminTab('gifts');
          } catch {
            showToast('Không thể tải ảnh QR.');
          }
        });
      });
      body.querySelectorAll('[data-qr-clear]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.gifts.accounts[Number(btn.dataset.qrClear)].customQrImage = '';
          renderGuest();
          saveState(true);
          renderAdminTab('gifts');
        });
      });
    }

    if (tab === 'github') {
      $('exportJsonBtn')?.addEventListener('click', exportConfigJson);
      $('importJsonInput')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            state = deepMerge(clone(DEFAULT_CONFIG), parsed);
            renderGuest();
            saveState();
            renderAdminTab('github');
          } catch {
            showToast('File JSON không hợp lệ.');
          }
        };
        reader.readAsText(file);
      });
      $('resetDemoBtn')?.addEventListener('click', () => {
        if (!confirm('Khôi phục toàn bộ cấu hình mặc định ban đầu?')) return;
        localStorage.removeItem(STORAGE_KEY);
        state = clone(DEFAULT_CONFIG);
        renderGuest();
        renderAdminTab('github');
        showToast('Đã khôi phục cấu hình mặc định.');
      });
    }
  }

  function exportConfigJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wedding-config.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải file wedding-config.json!');
  }

  /* -------------------- LOAD CONFIG -------------------- */
  async function loadInitialConfig() {
    let base = clone(DEFAULT_CONFIG);
    try {
      const res = await fetch('data/wedding-config.json', { cache: 'no-store' });
      if (res.ok) {
        const remote = await res.json();
        base = deepMerge(base, remote);
      }
    } catch {
      // Fallback to DEFAULT_CONFIG when opened offline or directly via file://
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        base = deepMerge(base, JSON.parse(saved));
      }
    } catch {
      // Ignore corrupt localStorage
    }

    state = base;
  }

  /* -------------------- BOOT -------------------- */
  async function init() {
    document.body.classList.add('envelope-locked');
    musicEngine.init();
    await loadInitialConfig();
    renderGuest();
    initPetals();

    $('openEnvelopeBtn').addEventListener('click', openEnvelope);
    $('openEnvelopeCta').addEventListener('click', openEnvelope);
    $('reopenEnvelopeBtn').addEventListener('click', reopenEnvelope);
    $('downloadIcsBtn').addEventListener('click', downloadIcs);
    $('closingSaveDateBtn').addEventListener('click', downloadIcs);
    $('musicToggleBtn').addEventListener('click', () => musicEngine.toggle());

    $('lightboxClose').addEventListener('click', closeLightbox);
    $('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
    $('lightboxNext').addEventListener('click', () => stepLightbox(1));
    $('lightboxModal').addEventListener('click', (e) => {
      if (e.target === $('lightboxModal')) closeLightbox();
    });
    window.addEventListener('keydown', (e) => {
      if ($('lightboxModal').hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    // Hidden Admin login modal
    $('pinCloseBtn').addEventListener('click', () => { $('pinModal').hidden = true; });
    $('pinModal').addEventListener('click', (e) => {
      if (e.target === $('pinModal')) $('pinModal').hidden = true;
    });
    $('pinForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const entered = $('pinInput').value;
      const errEl = $('pinError');
      const submitBtn = $('pinSubmitBtn');
      errEl.hidden = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang kiểm tra...';
      try {
        const ok = await verifyPassword(entered, state.meta.adminPasswordHash);
        if (ok) {
          openAdminDrawer();
        } else {
          errEl.textContent = 'Mật khẩu chưa đúng. Vui lòng thử lại.';
          errEl.hidden = false;
        }
      } catch (err) {
        errEl.textContent = err.message || 'Không thể xác thực trên trình duyệt này.';
        errEl.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Đăng nhập';
      }
    });

    // Discreet backup trigger: 5 rapid clicks on footer monogram
    let secretClicks = 0;
    let secretTimer = null;
    $('footerMonogram').addEventListener('click', () => {
      secretClicks += 1;
      clearTimeout(secretTimer);
      secretTimer = setTimeout(() => { secretClicks = 0; }, 2200);
      if (secretClicks >= 5) {
        secretClicks = 0;
        requestAdminAccess();
      }
    });

    $('adminCloseBtn').addEventListener('click', closeAdminDrawer);
    $('adminPreviewBtn').addEventListener('click', closeAdminDrawer);
    $('adminSaveBtn').addEventListener('click', () => saveState());
    $('adminExportQuickBtn').addEventListener('click', exportConfigJson);

    document.querySelectorAll('.admin-tab').forEach(btn => {
      btn.addEventListener('click', () => renderAdminTab(btn.dataset.tab));
    });

    // Hidden Admin URL trigger: ?admin=1 (prompts for hashed password)
    if (new URLSearchParams(window.location.search).get('admin') === '1') {
      requestAdminAccess();
    }

    document.querySelectorAll('.hero-section .reveal').forEach(el => el.classList.add('is-visible'));
  }

  init();
})();
