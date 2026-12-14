/**
 * Konfigurasi Global — Game 3: Math Overdrive
 * Critical Champions Season 1 | OSIS Satya SMA Negeri 1 Praya
 */

window.APP_CONFIG = {
  // 1. PIN Keamanan Panel Operator
  OPERATOR_PIN: "2026",

  // 2. Endpoint Google Apps Script (Bank Soal Game 3)
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwRTrF47iVu-4CtGNin1EnEmDbQcPDP8RCzCjluxv_uFwHgbOV2MOKC_0t2Qghq4Rn2/exec",

  // 3. Konfigurasi Firebase Realtime Database (Server Singapore)
  FIREBASE_CONFIG: {
    databaseURL: "https://math-overdrive-default-rtdb.asia-southeast1.firebasedatabase.app/"
  },

  // 4. Konstanta Aturan Permainan Math Overdrive (Penyisihan 2: Sesi 3 & Sesi 4)
  GAME_RULES: {
    STATE_PATH: "math_overdrive/live_state",
    QUESTIONS_PATH: "math_overdrive/question_bank",
    TIMERS: {
      BOOST_PAUSE: 5,     // 00:05 jeda Point Boost sebelum tampil soal (Ronde 2 & 3)
      BUZZER: 60,         // 01:00 (60 detik) tampil soal & rebutan bel utama
      ANSWER: 10,         // 00:10 waktu jawab utama / lemparan
      TOSSUP_BUZZER: 10   // 00:10 rebutan lemparan
    },
    POINTS: {
      1: {
        hasTossup: false,
        hasBoost: false,
        main: { correct: 100, wrong: -50 },
        tossup: { correct: 0, wrong: 0 }
      },
      2: {
        hasTossup: true,
        hasBoost: true,
        main: { correct: 200, wrong: -100 },
        tossup: { correct: 200, wrong: -50 }
      },
      3: {
        hasTossup: true,
        hasBoost: true,
        main: { correct: 300, wrong: -150 },
        tossup: { correct: 300, wrong: -75 }
      },
      TB: {
        hasTossup: false,
        hasBoost: false,
        main: { correct: 100, wrong: -100 },
        tossup: { correct: 0, wrong: 0 }
      }
    }
  }
};