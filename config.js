/**
 * Konfigurasi Global — Game 3: Tactical Number Arena
 * Critical Champions Season 1 | OSIS Satya SMA Negeri 1 Praya
 */

window.APP_CONFIG = {
  // 1. PIN Keamanan Panel Operator
  OPERATOR_PIN: "2026",

  // 2. Endpoint Google Apps Script (Bank Soal Game 3: Sesi 1 Paket A, Sesi 2 Paket B, Sesi 3 Paket C)
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbxmtGOUiMJre8eSlnu8kXNerjWQ_MvlhWjqFIAOLoRc6kI1vydkSbKncVbjXsOd_3tveQ/exec",

  // 3. Konfigurasi Firebase Realtime Database (Server Singapore)
  FIREBASE_CONFIG: {
    databaseURL: "https://tactical-number-arena-default-rtdb.asia-southeast1.firebasedatabase.app/"
  },

  // 4. Konstanta Aturan Permainan Tactical Number Arena
  GAME_RULES: {
    STATE_PATH: "tactical_arena/live_state",
    QUESTIONS_PATH: "tactical_arena/question_bank",
    TOTAL_BOXES: 10, // Papan 5 kolom x 2 baris (Kotak 1 s.d. 10)
    TIMERS: {
      PREPARATION: 120,   // 02:00 persiapan tim, kertas buram & uji bel fisik
      BUZZER: 60,         // 01:00 (60 detik) perebutan utama setelah kotak dibuka
      ANSWER: 10,         // 00:10 (10 detik) waktu menjawab utama maupun lemparan
      TOSSUP_BUZZER: 15   // 00:15 (15 detik) waktu tim lawan merebut soal lemparan
    },
    POINTS: {
      MAIN_CORRECT: 150,    // +150 Poin (Penjawab utama benar <= 10 detik)
      MAIN_WRONG: -100,     // -100 Poin (Penjawab utama salah / melebihi 10 detik -> lanjut lempar)
      TOSSUP_CORRECT: 150,  // +150 Poin (Tim lawan ambil lemparan <= 15 detik & jawab benar <= 10 detik)
      TOSSUP_WRONG: -100,   // -100 Poin (Tim lawan ambil lemparan tapi salah / melebihi 10 detik)
      BURN: 0,              // 0 Poin (Tidak ada yang tekan bel dalam 60s / lemparan tidak diambil dalam 15s)
      MAX_SCORE: 1500       // Skor maksimal teoritis (10 soal x 150 poin)
    },
    SESSIONS: {
      "SESI 1": { label: "SESI 1", paket: "PAKET A", prefix: "S1", title: "SESI 1 • PAKET SOAL A" },
      "SESI 2": { label: "SESI 2", paket: "PAKET B", prefix: "S2", title: "SESI 2 • PAKET SOAL B" },
      "SESI 3": { label: "SESI 3", paket: "PAKET C", prefix: "S3", title: "SESI 3 • PAKET SOAL C" }
    }
  }
};