/**
 * Mesin Audio Panggung (SFX Engine) — Game 3: Math Overdrive
 * Critical Champions Season 1 | OSIS Satya SMA Negeri 1 Praya
 *
 * Fitur:
 * - Dual-Engine: Web Audio API (instan) + Blob WAV Generator (anti-macet & offline-ready)
 * - Auto-unlock pada interaksi layar pertama (klik / sentuh / keyboard USB buzzer)
 * - Mendukung seluruh event SFX dari Panel Operator & Timer Proyektor
 */

(function (global) {
  "use strict";

  const soundUrls = {};
  const soundDefinitions = {};
  let audioCtx = null;
  let activated = false;
  let muted = false;

  // Daftar definisi nada untuk setiap efek suara panggung
  const SFX_PRESETS = {
    testAudio: [
      { freq: 523.25, start: 0.00, dur: 0.16, vol: 0.85, wave: "triangle" }, // C5
      { freq: 659.25, start: 0.12, dur: 0.16, vol: 0.85, wave: "triangle" }, // E5
      { freq: 783.99, start: 0.24, dur: 0.20, vol: 0.90, wave: "triangle" }, // G5
      { freq: 1046.5, start: 0.38, dur: 0.35, vol: 0.95, wave: "triangle" }  // C6
    ],
    countdownTick: [
      { freq: 659.25, start: 0.00, dur: 0.16, vol: 0.85, wave: "triangle" }
    ],
    countdownGo: [
      { freq: 880.00, start: 0.00, dur: 0.38, vol: 0.92, wave: "triangle" },
      { freq: 1318.5, start: 0.05, dur: 0.35, vol: 0.65, wave: "sine" }
    ],
    click: [
      { freq: 587.33, start: 0.00, dur: 0.09, vol: 0.65, wave: "triangle" }
    ],
    scoreAdjust: [
      { freq: 659.25, start: 0.00, dur: 0.10, vol: 0.65, wave: "triangle" }
    ],
    openBox: [
      { freq: 440.00, start: 0.00, dur: 0.12, vol: 0.78, wave: "triangle" },
      { freq: 554.37, start: 0.08, dur: 0.12, vol: 0.80, wave: "triangle" },
      { freq: 659.25, start: 0.16, dur: 0.24, vol: 0.88, wave: "triangle" }
    ],
    // Bel fisik tim (cerah, tegas, dan langsung terdengar di panggung)
    bell: [
      { freq: 1046.50, start: 0.00, dur: 0.25, vol: 1.00, wave: "triangle" },
      { freq: 1318.51, start: 0.00, dur: 0.32, vol: 0.80, wave: "sine" },
      { freq: 1567.98, start: 0.11, dur: 0.50, vol: 0.98, wave: "triangle" }
    ],
    // Aktivasi Token Point Boost 2x
    boost: [
      { freq: 523.25, start: 0.00, dur: 0.11, vol: 0.82, wave: "triangle" },
      { freq: 659.25, start: 0.08, dur: 0.11, vol: 0.85, wave: "triangle" },
      { freq: 783.99, start: 0.16, dur: 0.12, vol: 0.88, wave: "triangle" },
      { freq: 1046.50, start: 0.24, dur: 0.34, vol: 0.95, wave: "triangle" }
    ],
    // Sinyal Lemparan (Toss-up)
    tossup: [
      { freq: 698.46, start: 0.00, dur: 0.14, vol: 0.85, wave: "triangle" },
      { freq: 587.33, start: 0.13, dur: 0.14, vol: 0.85, wave: "triangle" },
      { freq: 880.00, start: 0.26, dur: 0.30, vol: 0.92, wave: "triangle" }
    ],
    // Jawaban Benar
    correct: [
      { freq: 523.25, start: 0.00, dur: 0.15, vol: 0.88, wave: "triangle" },
      { freq: 659.25, start: 0.10, dur: 0.15, vol: 0.88, wave: "triangle" },
      { freq: 783.99, start: 0.20, dur: 0.17, vol: 0.90, wave: "triangle" },
      { freq: 1046.50, start: 0.30, dur: 0.45, vol: 0.96, wave: "triangle" }
    ],
    // Jawaban Salah
    wrong: [
      { freq: 246.94, start: 0.00, dur: 0.24, vol: 0.88, wave: "sawtooth" },
      { freq: 185.00, start: 0.18, dur: 0.46, vol: 0.92, wave: "sawtooth" }
    ],
    // Detik kritis (5 detik terakhir)
    tick: [
      { freq: 932.33, start: 0.00, dur: 0.08, vol: 0.78, wave: "triangle" }
    ],
    // Waktu Habis (00:00)
    timeUp: [
      { freq: 329.63, start: 0.00, dur: 0.28, vol: 0.90, wave: "sawtooth" },
      { freq: 220.00, start: 0.22, dur: 0.52, vol: 0.95, wave: "sawtooth" }
    ]
  };

  function ensureAudioContext() {
    try {
      if (!audioCtx) {
        const Ctx = global.AudioContext || global.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
    } catch (e) {}
  }

  function playViaWebAudio(notes) {
    ensureAudioContext();
    if (!audioCtx || !Array.isArray(notes)) return false;

    try {
      const now = audioCtx.currentTime;
      for (let i = 0; i < notes.length; i++) {
        const n = notes[i];
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = n.wave || "triangle";
        osc.frequency.setValueAtTime(n.freq, now + n.start);

        const peakGain = (n.vol || 0.75) * 0.45;
        gain.gain.setValueAtTime(0.001, now + n.start);
        gain.gain.linearRampToValueAtTime(peakGain, now + n.start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.02);
      }
      activated = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  function buildWavBlobUrl(notes) {
    const sampleRate = 22050;
    const totalDur = Math.max(...notes.map(n => n.start + n.dur)) + 0.05;
    const numSamples = Math.floor(sampleRate * totalDur);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, numSamples * 2, true);

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      let mixed = 0;

      for (let j = 0; j < notes.length; j++) {
        const n = notes[j];
        if (t >= n.start && t <= n.start + n.dur) {
          const localT = t - n.start;
          const progress = localT / n.dur;
          const attack = Math.min(1, localT / 0.012);
          const decay = Math.max(0, 1 - progress);
          const env = attack * decay;
          const phase = 2 * Math.PI * n.freq * localT;

          let osc = Math.sin(phase);
          if (n.wave === "triangle") {
            osc = (2 / Math.PI) * Math.asin(Math.sin(phase));
          } else if (n.wave === "sawtooth") {
            osc = 2 * ((n.freq * localT) - Math.floor(0.5 + n.freq * localT));
          }

          mixed += osc * env * (n.vol || 0.75);
        }
      }

      const clamped = Math.max(-0.98, Math.min(0.98, mixed));
      view.setInt16(44 + i * 2, clamped * 32767, true);
    }

    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  }

  function init() {
    if (soundUrls.testAudio) return;
    Object.keys(SFX_PRESETS).forEach((key) => {
      const notes = SFX_PRESETS[key];
      soundDefinitions[key] = notes;
      soundUrls[key] = buildWavBlobUrl(notes);
    });
  }

  function play(name) {
    if (muted || !name) return;
    init();

    const notes = soundDefinitions[name];
    const url = soundUrls[name];

    if (notes) {
      playViaWebAudio(notes);
    }

    if (url) {
      try {
        const audio = new Audio(url);
        audio.volume = 1.0;
        const p = audio.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            activated = true;
          }).catch(() => {});
        }
      } catch (e) {}
    }
  }

  function markActivated() {
    init();
    ensureAudioContext();
    activated = true;
  }

  function isActivated() {
    return activated;
  }

  function setMuted(state) {
    muted = Boolean(state);
  }

  function isMuted() {
    return muted;
  }

  global.StageAudio = {
    init,
    play,
    markActivated,
    isActivated,
    setMuted,
    isMuted
  };
})(window);