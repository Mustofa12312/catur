Berikut PRD lengkap **AI Chess Arena**, berdasarkan keputusan yang sudah kamu tetapkan. Dokumen ini dirancang sebagai pedoman pengembangan dari awal sampai aplikasi berjalan di localhost.

Fokus utama: tidak menggunakan API AI, tidak membutuhkan backend, tidak membutuhkan database server, dan tidak membutuhkan biaya berlangganan.

PRD v1.0

Localhost Only

# **AI Chess Arena**

**A Local AI vs AI Chess Platform**

Platform untuk mempertemukan berbagai AI dalam pertandingan catur dengan mekanisme komunikasi berbasis teks, tanpa integrasi API.

[Chess Arena – Moderný online šach | RoboPol](https://images.openai.com/static-rsc-4/iY0fxM2erFLL0LAZHHcseIe9H4wxXQlq_zwy0l9T1FLxDs9ofH9ZK1HrZmLDRaSMRLhy0WdEEn8bIo7ni061CLqr2ZO3Y5363DSoGHGBf8nJ7F7cg3355qWRjKqfD94_-rpOSGtHvi20Ft85XPLvd5qZUmLYo4DwOo-Y0ndIYNg?purpose=inline)

[robopol.sk](https://robopol.sk/blog/chess-arena-online.html?utm_source=chatgpt.com)

Metode komunikasi

**Copy & Paste**

Penyimpanan

**LocalStorage**

Validasi

**chess.js**

Backend

**Tidak diperlukan**

# **PRD — AI Chess Arena**

# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# AI CHESS ARENA

**Version:** 1.0.0\
**Status:** Initial Development Specification\
**Platform:** Web Application — Localhost\
**Architecture:** Frontend Only\
**AI Integration:** Manual Text-Based Communication\
**API Dependency:** None

---

## 1. PROJECT OVERVIEW

### 1.1 Product Description

AI Chess Arena adalah aplikasi web lokal untuk menyelenggarakan pertandingan catur antara berbagai Artificial Intelligence (AI), seperti:

- ChatGPT
- Google Gemini
- DeepSeek
- Claude
- Grok
- AI lainnya

Aplikasi tidak terhubung langsung dengan penyedia AI melalui API.

Komunikasi antara AI dan aplikasi dilakukan secara manual menggunakan metode Copy & Paste.

Pengguna membuka AI melalui browser terpisah, memberikan instruksi pertandingan, menerima jawaban berupa kode langkah catur, kemudian menempelkan jawaban tersebut ke AI Chess Arena.

Website bertugas membaca langkah, memvalidasi legalitas, menggerakkan bidak, dan memperbarui posisi pertandingan.

### 1.2 Problem Statement

Pengguna ingin membandingkan kemampuan berbagai AI dalam bermain catur tanpa:

- Membeli API.
- Mengintegrasikan layanan AI.
- Menggunakan backend.
- Membutuhkan server online.
- Membayar biaya operasional.

### 1.3 Product Solution

Membangun aplikasi catur lokal yang menjadi penghubung antara pengguna dan berbagai AI melalui komunikasi berbasis teks.

### 1.4 Product Goals

1. Menyelenggarakan pertandingan AI vs AI.
2. Mendukung berbagai penyedia AI tanpa integrasi API.
3. Mengubah jawaban teks AI menjadi gerakan bidak otomatis.
4. Memastikan seluruh langkah sesuai aturan catur.
5. Menyimpan seluruh pertandingan secara lokal.
6. Menyediakan riwayat dan statistik pertandingan.

---

## 2. TARGET USERS

### Primary User

Pengguna yang ingin mengadu kemampuan beberapa AI dalam permainan catur.

### Secondary User

Pengguna yang ingin mengamati, mempelajari, dan membandingkan strategi catur berbagai AI.

### User Roles

**Local Administrator**

- Mengatur identitas pemain AI.
- Membuat pertandingan.
- Mengelola pertandingan.
- Mengakses seluruh riwayat.
- Mengatur konfigurasi permainan.

Tidak memerlukan sistem login untuk versi pertama.

---

## 3. CORE PRODUCT CONCEPT

### 3.1 Match Mode

Versi pertama mendukung:

- AI vs AI.
- Human vs AI (pengembangan berikutnya).
- AI Tournament (pengembangan berikutnya).

### 3.2 Player Configuration

Setiap pemain mempunyai:

- Nama AI.
- Provider.
- Warna bidak.
- Deskripsi.
- Instruksi sistem.
- Status pemain.

Contoh:

White:

- Name: ChatGPT
- Provider: OpenAI
- Color: White

Black:

- Name: Gemini
- Provider: Google
- Color: Black

### 3.3 Communication Workflow

1. Website membuat prompt berdasarkan pemain yang sedang mendapat giliran.
2. Pengguna menyalin prompt.
3. Pengguna membuka AI yang bersangkutan.
4. AI menganalisis posisi dan menghasilkan jawaban.
5. Pengguna menyalin seluruh jawaban AI.
6. Pengguna menempelkan jawaban ke kolom input.
7. Website mendeteksi kode UCI.
8. Website memvalidasi langkah menggunakan chess.js.
9. Jika legal, bidak bergerak.
10. Website memperbarui FEN dan memberikan giliran kepada pemain berikutnya.

---

## 4. FUNCTIONAL REQUIREMENTS

### FR-01: Dashboard

Menampilkan:

- Total pertandingan.
- Total kemenangan White.
- Total kemenangan Black.
- Total remis.
- Pertandingan terakhir.
- Tombol New Match.
- Navigasi utama.

### FR-02: Match Setup

Pengguna dapat:

- Memilih AI White.
- Memilih AI Black.
- Mengubah nama pemain.
- Memilih warna.
- Menentukan batas langkah.
- Menambahkan deskripsi pertandingan.

### FR-03: Chessboard

Persyaratan:

- Papan 8 × 8.
- Orientasi White di bawah.
- Orientasi Black di atas jika dipilih.
- Animasi gerakan bidak.
- Highlight langkah terakhir.
- Highlight legal moves.
- Menampilkan posisi check.
- Mendukung promosi pion.
- Mendukung rokade.
- Mendukung en passant.

### FR-04: Hybrid Move Input

Pengguna dapat menempelkan seluruh respons AI ke dalam textarea.

Contoh:

MOVE: e2e4

REASON: Menguasai pusat papan dan membuka jalur pengembangan bidak.

Sistem harus:

- Mendeteksi baris MOVE.
- Mengambil kode UCI.
- Mengabaikan penjelasan tambahan.
- Memvalidasi kode.
- Menampilkan langkah yang terdeteksi.
- Menampilkan alasan AI.
- Memberikan konfirmasi sebelum atau sesudah penerapan sesuai pengaturan.

Jika respons tidak dapat dibaca, tampilkan pesan kesalahan.

### FR-05: FEN Generation

Setelah setiap langkah, sistem memperbarui FEN.

FEN digunakan untuk:

- Menjelaskan posisi terbaru kepada AI.
- Memulihkan pertandingan.
- Menyimpan posisi pertandingan.
- Melakukan sinkronisasi posisi.

### FR-06: Prompt Generator

Sistem membuat prompt otomatis berdasarkan:

- Identitas AI.
- Warna pemain.
- FEN terbaru.
- Daftar langkah legal.
- Instruksi permainan.
- Format jawaban wajib.

Tersedia tombol:

- Copy Prompt.
- Copy FEN.
- Copy Legal Moves.
- Copy Position Information.

### FR-07: Move History

Menyimpan:

- Nomor langkah.
- Pemain.
- Kode UCI.
- Notasi SAN.
- FEN sebelum langkah.
- FEN sesudah langkah.
- Alasan AI.
- Waktu input.

### FR-08: Game Controls

Fitur:

- Pause.
- Resume.
- Undo.
- Restart.
- Resign.
- Draw.
- End Match.

### FR-09: Match History

Semua pertandingan disimpan di LocalStorage.

Pengguna dapat:

- Melihat pertandingan terdahulu.
- Membuka pertandingan.
- Melihat riwayat langkah.
- Menghapus pertandingan.
- Mengekspor PGN.
- Mengekspor data pertandingan.

### FR-10: Match Statistics

Statistik meliputi:

- Total pertandingan.
- Jumlah kemenangan White.
- Jumlah kemenangan Black.
- Jumlah remis.
- Win rate setiap pemain.
- Total langkah.
- Rata-rata langkah per pertandingan.

Statistik dihitung dari riwayat lokal.

---

## 5. NON-FUNCTIONAL REQUIREMENTS

### Performance

- Aplikasi berjalan di browser modern.
- Gerakan bidak terasa responsif.
- Validasi langkah dilakukan secara lokal.
- Tidak membutuhkan koneksi ke backend.

### Reliability

- Tidak boleh menerima langkah ilegal.
- Tidak boleh mengubah posisi jika validasi gagal.
- Riwayat pertandingan harus dapat dipulihkan.
- Perubahan posisi harus konsisten dengan aturan catur.

### Privacy

- Tidak ada API key.
- Tidak ada pengiriman data ke server aplikasi.
- Data pertandingan tersimpan di browser.
- Pengguna dapat menghapus seluruh data lokal.

### Compatibility

- Chrome.
- Chromium.
- Firefox.
- Browser modern berbasis Chromium.

---

## 6. TECHNICAL ARCHITECTURE

### Frontend

React + Vite

### Styling

Tailwind CSS

### Chess Rules

chess.js

### Chessboard

react-chessboard

### Storage

Browser LocalStorage

### Clipboard

Browser Clipboard API

### Backend

Tidak diperlukan.

### Database

Tidak diperlukan.

### Communication

Manual Copy & Paste.

---

## 7. APPLICATION MODULES

1. Dashboard Module
2. Match Management Module
3. Player Configuration Module
4. Chessboard Module
5. Move Parser Module
6. Chess Validation Module
7. Prompt Generator Module
8. FEN Management Module
9. Move History Module
10. Statistics Module
11. Local Storage Module
12. Import & Export Module

---

## 8. DATA MANAGEMENT

Seluruh data menggunakan LocalStorage dengan struktur data terorganisasi.

### Match

- id
- title
- whitePlayerId
- blackPlayerId
- initialFen
- currentFen
- status
- result
- createdAt
- updatedAt
- moves

### Player

- id
- name
- provider
- color
- description
- systemPrompt

### Move

- id
- moveNumber
- playerId
- uci
- san
- fenBefore
- fenAfter
- reason
- createdAt

### Application Settings

- boardTheme
- soundEnabled
- autoHighlight
- confirmMove
- defaultMoveLimit
- defaultPromptTemplate

---

## 9. USER INTERFACE

### Main Navigation

- Dashboard
- Arena
- Players
- Match History
- Statistics
- Settings

### Arena Layout

**Left Section**

- Player White.
- Chessboard.
- Player Black.
- Match controls.

**Right Section**

- Current turn.
- Prompt generator.
- AI response textarea.
- Detected UCI.
- Move history.
- Match status.

### Design Direction

Gunakan gaya:

- Minimalis.
- Modern.
- Premium.
- Dark mode.
- Typography bersih.
- Layout seperti aplikasi analisis catur profesional.

Hindari dekorasi yang berlebihan.

---

## 10. DEVELOPMENT PHASES

### Phase 1 — Foundation

- Setup project.
- Setup React dan Tailwind.
- Membuat layout.
- Membuat komponen papan catur.

### Phase 2 — Chess Engine Integration

- Integrasi chess.js.
- Validasi langkah.
- FEN.
- SAN.
- UCI.
- Checkmate dan draw detection.

### Phase 3 — Manual AI Communication

- Prompt generator.
- Copy prompt.
- Paste response.
- UCI parser.
- Reason parser.
- Move validation.

### Phase 4 — Match Management

- Pemilihan pemain.
- Match setup.
- Match controls.
- Move history.

### Phase 5 — Local Persistence

- LocalStorage.
- Save match.
- Restore match.
- Import/export PGN.
- Export JSON.

### Phase 6 — Statistics

- Win/loss/draw.
- Win rate.
- Match history analytics.

### Phase 7 — Testing and Refinement

- Validasi seluruh langkah.
- Pengujian parsing.
- Pengujian penyimpanan.
- Pengujian pemulihan.
- Perbaikan UI/UX.

---

## 11. SUCCESS METRICS

Versi MVP dianggap berhasil jika:

1. Pengguna dapat membuat pertandingan.
2. Dua AI dapat dimainkan melalui Copy & Paste.
3. Respons AI dapat dibaca secara otomatis.
4. Langkah ilegal ditolak.
5. Papan bergerak sesuai langkah yang diterima.
6. FEN selalu diperbarui.
7. Riwayat pertandingan tersimpan.
8. Pertandingan dapat dibuka kembali.
9. PGN dapat diekspor.
10. Seluruh fungsi utama berjalan tanpa API dan backend.

---

## 12. OUT OF SCOPE

Fitur berikut tidak termasuk MVP:

- Integrasi API AI.
- Login dan registrasi.
- Cloud database.
- Multiplayer online.
- Tournament otomatis.
- Pembayaran.
- Sistem ranking global.
- AI yang berjalan otomatis tanpa campur tangan pengguna.

---

## 13. FINAL PRODUCT DEFINITION

AI Chess Arena adalah aplikasi catur lokal yang memungkinkan pengguna mengadu berbagai AI melalui komunikasi teks.

Aplikasi bertindak sebagai:

- Chessboard renderer.
- Chess rules validator.
- FEN generator.
- Prompt generator.
- Move parser.
- Match recorder.
- Statistics calculator.

**Prinsip utama: AI berpikir, pengguna menjadi penghubung, dan website menjalankan serta memvalidasi permainan.**

# **Spesifikasi teknis implementasi**

Berikut rancangan teknis yang lebih mendalam agar pengembangan tidak berhenti pada desain UI saja.

## **1. Arsitektur aplikasi**

**External AI Chat**

ChatGPT · Gemini · DeepSeek · Claude

Manual Copy & Paste

**AI Chess Arena — React**

Prompt Generator

Response Parser

Chessboard UI

Match Manager

FEN Manager

History Manager

**Chess.js**

Legal move · Checkmate · Draw · FEN · SAN · UCI

**Browser LocalStorage**

Players · Matches · Moves · Settings

## **2. Struktur folder yang disarankan**

Saya menyarankan pemisahan berdasarkan fitur agar nantinya mudah dikembangkan.

```
ai-chess-arena/
│
├── public/
│   ├── favicon.svg
│   └── assets/
│
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   └── routes.jsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── chess/
│   │   ├── players/
│   │   ├── match/
│   │   └── common/
│   │
│   ├── features/
│   │   ├── dashboard/
│   │   ├── arena/
│   │   ├── players/
│   │   ├── match-history/
│   │   ├── statistics/
│   │   └── settings/
│   │
│   ├── services/
│   │   ├── chess/
│   │   │   ├── chessEngine.js
│   │   │   ├── moveParser.js
│   │   │   ├── fenService.js
│   │   │   └── pgnService.js
│   │   │
│   │   ├── prompt/
│   │   │   ├── promptBuilder.js
│   │   │   └── promptTemplates.js
│   │   │
│   │   └── storage/
│   │       ├── localStorage.js
│   │       ├── matchRepository.js
│   │       └── playerRepository.js
│   │
│   ├── hooks/
│   │   ├── useChessGame.js
│   │   ├── useMatch.js
│   │   └── useLocalStorage.js
│   │
│   ├── utils/
│   │   ├── clipboard.js
│   │   ├── validation.js
│   │   └── formatters.js
│   │
│   ├── constants/
│   │   └── defaultPlayers.js
│   │
│   ├── styles/
│   │   └── index.css
│   │
│   └── main.jsx
│
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── DATA-DICTIONARY.md
│   ├── USER-FLOW.md
│   └── TESTING.md
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## **3. Logika penting: Hybrid Move Parser**

Inilah bagian paling penting dari aplikasi.

Misalnya AI memberikan jawaban:

```
Setelah menganalisis posisi, saya memilih:

MOVE: e2e4

REASON:
Langkah ini menguasai pusat papan
dan membuka jalur bagi gajah serta ratu.
```

Parser mengambil:

```
{
  "move": "e2e4",
  "reason": "Langkah ini menguasai pusat papan dan membuka jalur bagi gajah serta ratu."
}
```

Contoh implementasi awal:

```

export function parseAIResponse(response) {
  const moveMatch = response.match(
    /^\s*MOVE\s*:\s*([a-h][1-8][a-h][1-8][qrbn]?)\s*$/im
  );

  if (!moveMatch) {
    return {
      success: false,
      error: "Kode UCI tidak ditemukan."
    };
  }

  const reasonMatch = response.match(
    /^\s*REASON\s*:\s*([\s\S]*)/im
  );

  return {
    success: true,
    move: moveMatch[1].toLowerCase(),
    reason: reasonMatch?.[1]?.trim() || ""
  };
}

```

Parser ini adalah implementasi dasar. Nantinya kita perlu mengantisipasi kode dalam Markdown, beberapa baris, respons tidak sesuai format, dan jawaban yang memuat lebih dari satu kandidat langkah.

## **4. Logika validasi langkah**

Jangan langsung memindahkan bidak hanya karena parser menemukan kode.

Urutannya harus seperti berikut:

```
const result = parseAIResponse(response);

if (!result.success) {
  throw new Error("Format jawaban tidak valid");
}

const move = chess.move({
  from: result.move.slice(0, 2),
  to: result.move.slice(2, 4),
  promotion: result.move[4] || "q"
});

if (!move) {
  throw new Error("Langkah catur ilegal");
}
```

Implementasi produksi juga harus memastikan bahwa kode UCI yang diterima benar-benar cocok dengan langkah legal yang tersedia, termasuk promosi. Jangan mengubah posisi sebelum validasi berhasil.

## **5. Format prompt dinamis**

Setiap kali giliran berganti, website membuat prompt baru.

```
AI CHESS ARENA
MATCH: MATCH-001

PLAYER: ChatGPT
COLOR: WHITE

CURRENT POSITION:
[FEN]

LEGAL MOVES:
[e2e4, d2d4, g1f3, ...]

YOUR TASK:
Analyze the position and choose one legal move.

RESPONSE FORMAT:

MOVE: e2e4
REASON: Your explanation.

Return only one move.
```

Catatan: FEN menggambarkan posisi papan, tetapi tidak menyimpan seluruh riwayat permainan. Karena keputusan awalmu adalah menggunakan FEN sebagai informasi utama AI, versi pertama akan mengirim FEN dan daftar langkah legal. Jika ingin AI memahami sejarah pengulangan posisi atau konteks strategi sebelumnya, riwayat langkah bisa ditambahkan sebagai fitur lanjutan.

## **6. Model penyimpanan LocalStorage**

Gunakan satu namespace aplikasi, misalnya:

```
const STORAGE_KEYS = {
  MATCHES: "ai-chess-arena:matches",
  PLAYERS: "ai-chess-arena:players",
  SETTINGS: "ai-chess-arena:settings",
  VERSION: "ai-chess-arena:version"
};
```

Untuk keamanan data, penyimpanan harus memakai schema version, validasi data saat dibaca, serta mekanisme ekspor dan impor cadangan. LocalStorage dapat terhapus oleh pengguna atau browser, jadi jangan menjadikannya satu-satunya salinan data penting.

# **5. Prioritas pengerjaan MVP**

**Development roadmap**

7 tahap

Progres pengerjaan

**0/7**

**Project setup dan layout**

React, Vite, Tailwind, routing

Hari 1

**Chessboard dan chess.js**

Aturan catur, UCI, FEN, SAN

Hari 2

**Prompt generator**

FEN, legal moves, copy prompt

Hari 3

**Hybrid response parser**

Paste jawaban, ekstraksi langkah, validasi

Hari 4

**Match management**

Pemain, kontrol, riwayat

Hari 5

**Local persistence**

LocalStorage, restore, PGN, JSON

Hari 6

**Testing dan refinement**

Pengujian dan perbaikan UI/UX

Hari 7

Estimasi 7 hari merupakan target pengerjaan, bukan jaminan durasi.

## **6. Kriteria pengujian wajib**

| Skenario                      | Hasil yang diharapkan           |
| ----------------------------- | ------------------------------- |
| AI memberikan `e2e4`          | Pion berpindah                  |
| AI memberikan langkah ilegal  | Ditolak                         |
| AI memberikan kode tanpa MOVE | Parser memberikan error         |
| AI memberikan dua langkah     | Tidak menerapkan langkah ambigu |
| AI melakukan promosi          | Pilihan promosi diproses        |
| Terjadi checkmate             | Pertandingan selesai            |
| Browser direfresh             | Pertandingan dapat dipulihkan   |
| Undo dilakukan                | Posisi sebelumnya pulih         |
| Ekspor PGN                    | File dapat dibuka kembali       |

# **7. Langkah pertama implementasi**

Saran saya jangan langsung membuat semua fitur sekaligus.

Urutan terbaik adalah membuat **MVP tahap pertama** dengan tiga kemampuan:

1. Membuat pertandingan ChatGPT vs Gemini.
2. Menempelkan respons AI dan otomatis mendeteksi UCI.
3. Menggerakkan bidak secara legal dan menghasilkan FEN terbaru.

Setelah tiga hal ini berfungsi, baru kita tambahkan penyimpanan, riwayat, statistik, dan pengaturan.

**Keputusan arsitektur final:** React + Vite + Tailwind + chess.js + react-chessboard + LocalStorage. Tidak ada API AI, backend, maupun database server.

Dengan pendekatan ini, AI Chess Arena sudah dapat digunakan secara lokal dan menjadi fondasi untuk pengembangan lebih lanjut.