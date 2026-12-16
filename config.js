/**
 * Konfigurasi Global — Game 3: Final Showdown (Babak Final)
 * Critical Champions Season 1 | OSIS Satya SMA Negeri 1 Praya
 */

window.APP_CONFIG = {
  // 1. PIN Keamanan Panel Operator
  OPERATOR_PIN: "2026",

  // 2. Endpoint Google Apps Script (Database 25 Soal Utama, Tie-Breaker & Rekap)
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwISWmaSLWUZ4NORT5kjTPH-osEgHsNJO1iVa4PNp8BioLPzs4qZ7IqG6A1FMc1BEsKow/exec",

  // 3. Konfigurasi Firebase Realtime Database (Server Singapore)
  FIREBASE_CONFIG: {
    databaseURL: "https://final-showdown-f702b-default-rtdb.asia-southeast1.firebasedatabase.app/"
  },

  // 4. Konstanta Aturan Permainan Final Showdown
  GAME_RULES: {
    STATE_PATH: "final_showdown/live_state",
    QUESTIONS_PATH: "final_showdown/question_bank",
    TEAM_COUNT: 3,
    TOTAL_MAIN_QUESTIONS: 25,
    TOTAL_TIE_QUESTIONS: 3,
    TOKENS_PER_TEAM: 3,
    TIMERS: {
      PREPARATION: 120,   // 02:00 (2 menit persiapan & pengondisian)
      TOKEN_CLAIM: 5,     // 00:05 (jeda klaim Token Pengganda Poin 2x)
      MAIN_BUZZ: 60,      // 01:00 (rebutan bel utama)
      ANSWER: 10,         // 00:10 (waktu jawab juru bicara)
      THROW_BUZZ: 15,     // 00:15 (rebutan lempar soal)
      TIE_BUZZ: 60,       // 01:00 (rebutan soal tie-breaker)
      TIE_ANSWER: 10,     // 00:10 (waktu jawab tie-breaker)
      RECAP: 120          // 02:00 (rekapitulasi skor akhir)
    },
    POINTS: {
      NORMAL_CORRECT: 150,
      NORMAL_WRONG: -100,
      DOUBLE_CORRECT: 300,
      DOUBLE_WRONG: -200,
      TIE_CORRECT: 100,
      TIE_WRONG: -100,
      MAX_SCORE: 4200     // 22 x 150 + 3 x 300
    }
  },

  // 5. Cadangan Lokal 25 Soal Utama (KaTeX) — Otomatis aktif jika Sheets belum tersinkron
  FALLBACK_QUESTIONS: [
    { nomor: 1, pertanyaan: String.raw`Hitunglah hasil dari $(2^5 \times 3^2) \div 12 + \sqrt{144}$!`, jawaban: "36" },
    { nomor: 2, pertanyaan: String.raw`Perbandingan uang Adi, Budi, dan Cici adalah $2 : 3 : 5$. Jika selisih uang Cici dan Adi adalah Rp60.000,00, berapakah jumlah uang mereka bertiga?`, jawaban: "Rp200.000,00" },
    { nomor: 3, pertanyaan: String.raw`Sebuah jaket dijual seharga Rp240.000,00 setelah mendapat diskon sebesar $20\%$. Berapakah harga awal jaket tersebut sebelum diskon?`, jawaban: "Rp300.000,00" },
    { nomor: 4, pertanyaan: String.raw`Jika $3^{2x-1} = 243$, berapakah nilai $x$?`, jawaban: "3" },
    { nomor: 5, pertanyaan: String.raw`Sederhanakan hasil dari $\sqrt{75} + 2\sqrt{12} - \sqrt{27}$!`, jawaban: String.raw`$6\sqrt{3}$` },
    { nomor: 6, pertanyaan: String.raw`Harga 3 buku tulis dan 2 pulpen adalah Rp19.000,00, sedangkan harga 2 buku tulis dan 2 pulpen yang sama adalah Rp14.000,00. Berapakah harga 1 buah pulpen?`, jawaban: "Rp2.000,00" },
    { nomor: 7, pertanyaan: String.raw`Jika $x_1$ dan $x_2$ adalah akar-akar dari persamaan kuadrat $x^2 - 7x + 10 = 0$, berapakah nilai dari $x_1^2 + x_2^2$?`, jawaban: "29" },
    { nomor: 8, pertanyaan: String.raw`Diketahui suatu barisan aritmetika memiliki suku ke-3 sebesar 11 dan suku ke-7 sebesar 23. Berapakah nilai suku ke-15 barisan tersebut?`, jawaban: "47" },
    { nomor: 9, pertanyaan: String.raw`Hitunglah jumlah 10 suku pertama dari deret aritmetika $4 + 7 + 10 + 13 + \dots$!`, jawaban: "175" },
    { nomor: 10, pertanyaan: String.raw`Suku ke-2 dan suku ke-5 dari suatu barisan geometri berturut-turut adalah 6 dan 48. Berapakah suku ke-7 barisan geometri tersebut?`, jawaban: "192" },
    { nomor: 11, pertanyaan: String.raw`Berapakah jumlah deret geometri tak hingga dari $18 + 6 + 2 + \frac{2}{3} + \dots$?`, jawaban: "27" },
    { nomor: 12, pertanyaan: String.raw`Dalam sebuah gedung pertunjukan terdapat 10 baris kursi. Baris paling depan berisi 15 kursi, dan setiap baris di belakangnya selalu bertambah 3 kursi lebih banyak dari baris di depannya. Berapakah total seluruh kursi di dalam gedung tersebut?`, jawaban: "285 kursi" },
    { nomor: 13, pertanyaan: String.raw`Keliling sebuah belah ketupat adalah $52\text{ cm}$. Jika panjang salah satu diagonalnya adalah $24\text{ cm}$, berapakah luas belah ketupat tersebut?`, jawaban: String.raw`$120\text{ cm}^2$` },
    { nomor: 14, pertanyaan: String.raw`Sebuah kubus memiliki luas permukaan sebesar $294\text{ cm}^2$. Berapakah volume kubus tersebut?`, jawaban: String.raw`$343\text{ cm}^3$` },
    { nomor: 15, pertanyaan: String.raw`Sebuah tangga sepanjang $15\text{ meter}$ disandarkan pada dinding vertikal. Jika jarak ujung bawah tangga ke dinding adalah $9\text{ meter}$, berapa meter tinggi dinding yang dicapai ujung atas tangga?`, jawaban: "12 meter" },
    { nomor: 16, pertanyaan: String.raw`Diketahui segitiga $ABC$ siku-siku di $B$. Jika panjang sisi $AB = 8\text{ cm}$ dan $BC = 15\text{ cm}$, berapakah nilai dari $\sin A$?`, jawaban: String.raw`$\frac{15}{17}$` },
    { nomor: 17, pertanyaan: String.raw`Hitunglah nilai dari $\sin 30^\circ + \cos 60^\circ + \tan 45^\circ$!`, jawaban: "2" },
    { nomor: 18, pertanyaan: String.raw`Besar sudut-sudut dalam sebuah segitiga memiliki perbandingan $2 : 3 : 4$. Berapakah besar sudut terbesar pada segitiga tersebut?`, jawaban: String.raw`$80^\circ$` },
    { nomor: 19, pertanyaan: String.raw`Tentukan angka selanjutnya dari pola bilangan berikut: $3, 6, 11, 18, 27, \dots$!`, jawaban: "38" },
    { nomor: 20, pertanyaan: String.raw`Seorang petani memiliki 17 ekor kambing. Semua kambing kecuali 9 ekor mati karena wabah penyakit. Berapa ekor kambing yang masih hidup?`, jawaban: "9 ekor" },
    { nomor: 21, pertanyaan: String.raw`Sebuah siput berada di dasar sumur sedalam $10\text{ meter}$. Setiap siang siput itu memanjat naik sejauh $3\text{ meter}$, namun setiap malam ia merosot turun sejauh $2\text{ meter}$. Pada hari ke berapa siput tersebut berhasil mencapai bibir sumur?`, jawaban: "Hari ke-8" },
    { nomor: 22, pertanyaan: String.raw`Tentukan dua suku berikutnya dari barisan bilangan berikut: $2, 3, 5, 8, 13, 21, \dots, \dots$!`, jawaban: "34 dan 55" },
    { nomor: 23, pertanyaan: String.raw`Lanjutkan pola deret huruf berikut: $\text{A, C, F, J, O, } \dots$!`, jawaban: "U" },
    { nomor: 24, pertanyaan: String.raw`Dalam sebuah lomba lari, Rina finis tepat di depan Sinta, tetapi di belakang Tono. Sementara itu, Udin finis tepat di belakang Sinta, dan Wati finis paling depan. Siapakah yang finis di urutan ke-4?`, jawaban: "Sinta" },
    { nomor: 25, pertanyaan: String.raw`Empat tahun yang lalu, usia kakak adalah 3 kali usia adik. Jika jumlah usia mereka berdua saat ini adalah 32 tahun, berapakah usia kakak saat ini?`, jawaban: "22 tahun" }
  ]
};
