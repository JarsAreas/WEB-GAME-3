/**
 * Mesin Audio Panggung — Game 3: Final Showdown
 * Polyphonic WAV Generator (Zero External File Dependencies)
 */

window.ShowdownSFX = (() => {
  const soundUrls = {};
  let activated = false;

  function buildWavUrl(notes) {
    const sampleRate = 22050;
    const totalDur = Math.max(...notes.map(n => n.start + n.dur)) + 0.06;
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
          } else if (n.wave === "square") {
            osc = Math.sin(phase) >= 0 ? 0.7 : -0.7;
          }

          mixed += osc * env * (n.vol || 0.75);
        }
      }

      const clamped = Math.max(-0.98, Math.min(0.98, mixed));
      view.setInt16(44 + i * 2, clamped * 32767, true);
    }

    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  }

  function initSounds() {
    if (soundUrls.testAudio) return;

    // Uji Audio & Fanfare Ringan
    soundUrls.testAudio = buildWavUrl([
      { freq: 523.25, start: 0.00, dur: 0.18, vol: 0.85, wave: "triangle" },
      { freq: 659.25, start: 0.13, dur: 0.18, vol: 0.85, wave: "triangle" },
      { freq: 783.99, start: 0.26, dur: 0.32, vol: 0.90, wave: "triangle" }
    ]);

    // Hitung Mundur 3-2-1 & MULAI!
    soundUrls.countdownTick = buildWavUrl([
      { freq: 659.25, start: 0.00, dur: 0.16, vol: 0.85, wave: "triangle" }
    ]);

    soundUrls.countdownGo = buildWavUrl([
      { freq: 880.00, start: 0.00, dur: 0.38, vol: 0.92, wave: "triangle" }
    ]);

    // Klik & Koreksi Skor
    soundUrls.click = buildWavUrl([
      { freq: 587.33, start: 0.00, dur: 0.10, vol: 0.65, wave: "triangle" }
    ]);
    soundUrls.scoreAdjust = soundUrls.click;

    // Buka Soal
    soundUrls.openBox = buildWavUrl([
      { freq: 440.00, start: 0.00, dur: 0.14, vol: 0.80, wave: "triangle" },
      { freq: 659.25, start: 0.11, dur: 0.24, vol: 0.85, wave: "triangle" }
    ]);

    // Token Pengganda Poin 2x (Power-Up Shimmer)
    soundUrls.tokenClaim = buildWavUrl([
      { freq: 587.33, start: 0.00, dur: 0.12, vol: 0.82, wave: "triangle" },
      { freq: 880.00, start: 0.09, dur: 0.15, vol: 0.86, wave: "triangle" },
      { freq: 1174.66, start: 0.19, dur: 0.28, vol: 0.90, wave: "sine" }
    ]);

    // Bel Rebutan Tim (Sharp Stage Buzzer)
    soundUrls.buzz = buildWavUrl([
      { freq: 523.25, start: 0.00, dur: 0.10, vol: 0.92, wave: "square" },
      { freq: 783.99, start: 0.07, dur: 0.32, vol: 0.95, wave: "triangle" }
    ]);

    // Lempar Soal (Alert Double Pulse)
    soundUrls.throwOpen = buildWavUrl([
      { freq: 440.00, start: 0.00, dur: 0.14, vol: 0.85, wave: "triangle" },
      { freq: 554.37, start: 0.14, dur: 0.14, vol: 0.85, wave: "triangle" },
      { freq: 659.25, start: 0.28, dur: 0.24, vol: 0.90, wave: "triangle" }
    ]);

    // Jawaban Benar
    soundUrls.correct = buildWavUrl([
      { freq: 523.25, start: 0.00, dur: 0.16, vol: 0.85, wave: "triangle" },
      { freq: 659.25, start: 0.11, dur: 0.16, vol: 0.85, wave: "triangle" },
      { freq: 783.99, start: 0.22, dur: 0.18, vol: 0.88, wave: "triangle" },
      { freq: 1046.5, start: 0.33, dur: 0.44, vol: 0.92, wave: "triangle" }
    ]);

    // Jawaban Salah
    soundUrls.wrong = buildWavUrl([
      { freq: 246.94, start: 0.00, dur: 0.25, vol: 0.85, wave: "sawtooth" },
      { freq: 185.00, start: 0.18, dur: 0.45, vol: 0.90, wave: "sawtooth" }
    ]);

    // Soal Hangus (Netral Turun)
    soundUrls.hangus = buildWavUrl([
      { freq: 392.00, start: 0.00, dur: 0.20, vol: 0.78, wave: "triangle" },
      { freq: 329.63, start: 0.18, dur: 0.34, vol: 0.82, wave: "triangle" }
    ]);

    // Detik Kritis (5 Detik Terakhir)
    soundUrls.tick = buildWavUrl([
      { freq: 880.00, start: 0.00, dur: 0.08, vol: 0.78, wave: "triangle" }
    ]);

    // Waktu Habis
    soundUrls.timeUp = buildWavUrl([
      { freq: 330.00, start: 0.00, dur: 0.30, vol: 0.88, wave: "sawtooth" },
      { freq: 220.00, start: 0.22, dur: 0.52, vol: 0.92, wave: "sawtooth" }
    ]);

    // Aktivasi Mode Tie-Breaker
    soundUrls.tieBreaker = buildWavUrl([
      { freq: 329.63, start: 0.00, dur: 0.18, vol: 0.85, wave: "triangle" },
      { freq: 440.00, start: 0.15, dur: 0.18, vol: 0.85, wave: "triangle" },
      { freq: 659.25, start: 0.30, dur: 0.36, vol: 0.92, wave: "triangle" }
    ]);

    // Fanfare Podium / Hasil Akhir
    soundUrls.podium = buildWavUrl([
      { freq: 523.25, start: 0.00, dur: 0.18, vol: 0.88, wave: "triangle" },
      { freq: 659.25, start: 0.15, dur: 0.18, vol: 0.88, wave: "triangle" },
      { freq: 783.99, start: 0.30, dur: 0.20, vol: 0.90, wave: "triangle" },
      { freq: 1046.5, start: 0.46, dur: 0.55, vol: 0.95, wave: "triangle" }
    ]);
  }

  function play(name) {
    initSounds();
    const url = soundUrls[name];
    if (!url) return false;
    try {
      const audio = new Audio(url);
      audio.volume = 1.0;
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise.then(() => {
          activated = true;
        }).catch(() => {});
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function markActivated() {
    initSounds();
    activated = true;
  }

  function isActivated() {
    return activated;
  }

  return { play, markActivated, isActivated };
})();
