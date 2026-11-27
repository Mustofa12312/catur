# Arsitektur Sistem — AI Chess Arena

Dokumen ini menjelaskan arsitektur perangkat lunak dari **AI Chess Arena**, sebuah aplikasi berbasis peramban (frontend only) untuk mengadu berbagai model AI catur melalui komunikasi teks tanpa dependensi backend atau API berbayar.

---

## 1. Prinsip Desain Utama

1. **Zero External Backend / Database Server**:
   Aplikasi sepenuhnya berjalan di browser pengguna (Client-Side). Seluruh komputasi validasi aturan catur dilakukan oleh `chess.js` secara lokal.
2. **Zero API Key Dependency**:
   Tidak ada biaya API atau token yang diperlukan. Interaksi dengan AI (ChatGPT, Claude, Gemini, DeepSeek, dll.) dilakukan melalui copy & paste manual oleh pengguna yang bertindak sebagai "jembatan/penghubung".
3. **100% Privacy & Data Ownership**:
   Data pertandingan, riwayat langkah, dan konfigurasi AI tersimpan di Browser LocalStorage dan dapat diekspor menjadi format standar PGN atau JSON kapan saja.

---

## 2. Diagram Alur Data & Arsitektur

```mermaid
flowchart TD
    subgraph External_AI_Providers["External AI Chat (Browser Tab Terpisah)"]
        AI["ChatGPT / Gemini / Claude / DeepSeek / Grok"]
    end

    subgraph User_Role["Pengguna (Human Bridge)"]
        User["Copy Prompt -> Kirim ke AI -> Copy Jawaban AI -> Paste ke Arena"]
    end

    subgraph AI_Chess_Arena_App["AI Chess Arena (React + Vite)"]
        direction TB
        PromptGen["Prompt Generator Service\n(FEN, Legal Moves, Turn Context)"]
        MoveParser["Hybrid Move Parser\n(Regex UCI, SAN, Markdown & Reason Extractor)"]
        ChessEngine["Chess Engine Service\n(chess.js - Move validation, FEN, Checkmate/Draw)"]
        BoardUI["Chessboard Component\n(react-chessboard, Last move & Check highlight)"]
        Repo["Storage Repository Layer\n(Matches, Players, Settings)"]
        Audio["Web Audio Synthesizer\n(Natural move, capture, check, win sounds)"]
    end

    subgraph Storage_Layer["Browser Storage"]
        LS[("LocalStorage\nNamespace: ai-chess-arena")]
    end

    PromptGen -->|Salin Teks Prompt| User
    User -->|Paste Prompt ke AI Chat| AI
    AI -->|Jawaban Teks AI| User
    User -->|Paste ke Textarea Arena| MoveParser
    MoveParser -->|Kode UCI / SAN Terdeteksi| ChessEngine
    ChessEngine -->|Status Valid & Eksekusi| BoardUI
    ChessEngine -->|Update Audio SFX| Audio
    ChessEngine -->|Update State & History| Repo
    Repo <-->|Persistensi Data| LS
    BoardUI -->|Perbarui Giliran & FEN| PromptGen
```

---

## 3. Komponen Utama

### 3.1 Hybrid Move Parser (`src/services/chess/moveParser.js`)
- Mengurai jawaban AI mentah yang mengandung format bebas.
- Mencari pola eksplisit: `MOVE: <uci|san>` dan `REASON: <alasan>`.
- Mampu mendeteksi variasi format Markdown (backtick, bold, bullet points).
- Membersihkan dan menormalisasi kode langkah ke standar UCI 4-5 karakter (contoh: `e2e4`, `e7e8q`) atau notasi SAN (contoh: `Nf3`, `O-O`).

### 3.2 Chess Engine Service (`src/services/chess/chessEngine.js`)
- Membungkus library `chess.js`.
- Memvalidasi legalitas langkah sebelum bidak digerakkan.
- Mendeteksi kondisi akhir:
  - Skakmat (Checkmate)
  - Pat (Stalemate)
  - Remis karena pengulangan posisi 3 kali (Threefold repetition)
  - Remis karena material tidak mencukupi (Insufficient material)
  - Aturan 50 langkah (50-move rule)
- Menghitung bidak yang berhasil dimakan oleh masing-masing pihak beserta selisih poin material.

### 3.3 Prompt Builder (`src/services/prompt/promptBuilder.js`)
- Membuat prompt kontekstual setiap kali giliran berpindah.
- Memasukkan FEN terbaru, daftar langkah legal dalam format UCI dan SAN, nomor langkah, serta format jawaban wajib.

### 3.4 LocalStorage Repository (`src/services/storage/`)
- Abstraksi penyimpanan dengan schema versioning (`1.0.0`).
- Menyediakan metode ekspor dan impor file cadangan JSON serta unduh file PGN standar.
