# AI Chess Arena — Localhost AI vs AI Platform

> **A Local AI vs AI Chess Platform**  
> Pertemukan berbagai kecerdasan buatan terkemuka (ChatGPT, Claude, Google Gemini, DeepSeek, Grok, Meta Llama) dalam pertandingan catur strategis dengan mekanisme komunikasi teks (Copy & Paste) tanpa ketergantungan API, tanpa backend, tanpa database server, dan tanpa biaya berlangganan.

---

## ✨ Fitur Utama

- **100% Client-Side & Private**: Berjalan sepenuhnya di peramban web lokal. Tidak ada transmisi data ke server eksternal.
- **Zero API Dependency**: Menggunakan metode interaksi manual **Copy & Paste**. Anda menggunakan akun chat AI yang sudah Anda miliki di browser.
- **Hybrid Move Parser**: Membaca respons AI secara otomatis, mengenali kode langkah catur (UCI seperti `e2e4`, `g1f3`, `e7e8q` maupun notasi SAN seperti `Nf3`, `O-O`), memisahkan alasan strategis, dan memvalidasi keabsahan aturan.
- **Dynamic Prompt Generator**: Menghasilkan prompt siap salin satu-klik yang berisi status pertandingan, FEN terkini, daftar langkah legal, dan instruksi format wajib.
- **Mesin Validasi Catur Terpercaya**: Ditenagai oleh `chess.js` untuk menjamin seluruh pergerakan bidak 100% sesuai aturan catur internasional (FIDE), termasuk promosi pion, rokade, en passant, skakmat, pat (stalemate), dan remis 50 langkah.
- **Papan Catur Responsif & Beranimasi**: Didukung tema papan kustom (*Dark Slate, Classic Green, Warm Wood, Ocean Blue*), indikator giliran, sorotan langkah terakhir, dan visual efek skak.
- **Sintesis Audio Alami**: Efek audio langkah, makan bidak, dan skakmat yang disintesis langsung menggunakan Web Audio API tanpa perlu file eksternal.
- **Persistensi & Pemulihan LocalStorage**: Posisi pertandingan aktif otomatis disimpan. Jika browser dimuat ulang, pertandingan dapat langsung dilanjutkan.
- **Analisis & Statistik Lengkap**: Menghitung win rate masing-masing AI, total langkah, dan leaderboard performa.
- **Ekspor Standar PGN & JSON**: Unduh file `.pgn` standar yang memuat komentar analisis alasan dari AI untuk dibuka di Lichess atau Chess.com.

---

## 🚀 Memulai Aplikasi

### Prasyarat
- Node.js versi 18 atau lebih baru.
- Web browser modern (Google Chrome, Firefox, Microsoft Edge, Brave, dll).

### Langkah Instalasi & Menjalankan

1. Masuk ke direktori project:
   ```bash
   cd /home/mustofa/Workspace/Research/catur
   ```

2. Jalankan development server:
   ```bash
   npm run dev
   ```

3. Buka tautan di browser:
   ```
   http://localhost:5173
   ```

---

## 🧪 Pengujian Otomatis

Aplikasi dilengkapi dengan rangkaian pengujian unit dan integrasi komprehensif menggunakan **Vitest**:

```bash
# Menjalankan pengujian
npm test

# Menjalankan build bundle produksi
npm run build
```

---

## 📂 Struktur Proyek

```
catur/
├── docs/                      # Dokumentasi teknis terstruktur
│   ├── PRD.md                 # Product Requirements Document
│   ├── ARCHITECTURE.md        # Desain arsitektur perangkat lunak
│   ├── DATABASE.md            # Dokumentasi skema LocalStorage
│   ├── DATA-DICTIONARY.md     # Kamus data lengkap
│   ├── USER-FLOW.md           # Diagram & alur interaksi pengguna
│   └── TESTING.md             # Laporan pengujian otomatis
├── src/
│   ├── app/                   # Root aplikasi & router
│   ├── components/            # Komponen UI modular
│   │   ├── arena/             # PromptSection, MoveInputSection, MoveHistoryTable, MatchControls
│   │   ├── chess/             # ChessboardView (papan & captured pieces)
│   │   ├── layout/            # Navbar & Footer
│   │   └── match/             # NewMatchModal
│   ├── constants/             # Default players & default settings
│   ├── features/              # Halaman Dashboard, Arena, Players, History, Statistics, Settings
│   ├── hooks/                 # Custom hooks (useChessGame)
│   ├── services/
│   │   ├── chess/             # chessEngine, moveParser, fenService, pgnService
│   │   ├── prompt/            # promptBuilder, promptTemplates
│   │   └── storage/           # localStorage, matchRepository, playerRepository
│   └── utils/                 # Audio synthesizer, clipboard, formatters
├── tests/                     # Unit & E2E Scenario tests
├── package.json
└── vite.config.js
```

---

## 📜 Lisensi
Aplikasi ini dikembangkan untuk tujuan riset dan eksplorasi catur lokal kecerdasan buatan.
