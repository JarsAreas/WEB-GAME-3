/**
 * Konfigurasi Global & Helper Utilitas - Game 3: Math Duel
 * Digunakan bersama oleh proyektor.html dan index.html
 */

const GAME3_CONFIG = {
  // URL Firebase Realtime Database khusus Game 3 (tanpa tanda '/' di akhir)
  FIREBASE_URL: "https://math-duel-da6c1-default-rtdb.asia-southeast1.firebasedatabase.app",
  FIREBASE_PATH: "/game3",

  // URL Google Apps Script Web App API khusus Game 3
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyJhFJ9X-utouT7cWlYVoZpZz3qaeZt8ZYleFI5fYpKgWPot1OOw4t-6q7iIc1vPveWtA/exec",

  // Kode Akses untuk masuk ke Panel Operator (index.html)
  OPERATOR_PIN: "2026",

  // Pengaturan Waktu & Aturan Permainan
  TOTAL_SOAL: 15,
  DURASI_REBUTAN_DETIK: 60,
  DURASI_JAWAB_DETIK: 10,

  // Key penyimpanan cache lokal di browser (untuk mode darurat offline)
  STORAGE_KEY_SOAL: "coc_g3_bank_soal_cache",
  STORAGE_KEY_AUTH: "coc_g3_operator_auth"
};

/**
 * Mengonversi link share Google Drive menjadi direct thumbnail resolusi tinggi (w1200)
 * Mendukung format: /file/d/ID/view, ?id=ID, open?id=ID, uc?id=ID
 */
function convertDriveUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";

  const patterns = [
    /\/file\/d\/([a-zA-Z0-9_-]+)/,
    /[?&]id=([a-zA-Z0-9_-]+)/,
    /\/d\/([a-zA-Z0-9_-]+)/
  ];

  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match && match[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`;
    }
  }
  return trimmed;
}

/**
 * Mengembalikan informasi default ronde & poin berdasarkan nomor soal (1-15)
 */
function getRoundMeta(nomorSoal) {
  const num = Number(nomorSoal) || 1;
  if (num >= 1 && num <= 5) {
    return { ronde: "Ronde 1", level: "Mudah", poin_benar: 100, poin_salah: -50 };
  }
  if (num >= 6 && num <= 10) {
    return { ronde: "Ronde 2", level: "Sedang", poin_benar: 200, poin_salah: -100 };
  }
  return { ronde: "Ronde 3", level: "Sulit", poin_benar: 300, poin_salah: -150 };
}

/**
 * Membuat objek riwayat soal default (1-15 = BELUM)
 */
function createDefaultRiwayat() {
  const obj = {};
  for (let i = 1; i <= GAME3_CONFIG.TOTAL_SOAL; i++) {
    obj[String(i)] = "BELUM";
  }
  return obj;
}

/**
 * State awal default untuk node /game3 di Firebase
 */
function createDefaultGameState(sesi = "Sesi 1") {
  return {
    sesi_aktif: sesi,
    jumlah_tim: 2,
    tim1_nama: "TIM ALPHA",
    tim1_skor: 0,
    tim2_nama: "TIM BETA",
    tim2_skor: 0,
    tim3_nama: "TIM GAMMA",
    tim3_skor: 0,
    nomor_soal_aktif: 0,
    status_soal: "STANDBY", // STANDBY | REBUTAN | MENJAWAB | SELESAI | HANGUS
    tim_penekan_bel: 0,
    timer_mode: "NONE",     // NONE | REBUTAN_60 | JAWAB_10
    timer_end_timestamp: 0,
    riwayat_soal_json: JSON.stringify(createDefaultRiwayat())
  };
}