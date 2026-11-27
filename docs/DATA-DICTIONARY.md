# Kamus Data (Data Dictionary) — AI Chess Arena

Dokumen ini mendefinisikan seluruh atribut data yang digunakan dalam model data AI Chess Arena.

---

## 1. Entitas Match (Pertandingan)

| Field | Tipe | Wajib | Contoh / Format | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `String` | Ya | `"match_1732700000000"` | Identifier unik pertandingan. |
| `title` | `String` | Ya | `"ChatGPT vs Gemini"` | Judul atau label pertandingan. |
| `whitePlayer` | `Object` | Ya | `Player Object` | Metadata AI yang memegang bidak Putih. |
| `blackPlayer` | `Object` | Ya | `Player Object` | Metadata AI yang memegang bidak Hitam. |
| `initialFen` | `String` | Ya | `"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"` | Posisi FEN awal pertandingan. |
| `currentFen` | `String` | Ya | `"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1"` | Posisi FEN terbaru setelah langkah terakhir. |
| `status` | `String` | Ya | `"in_progress"` \| `"completed"` \| `"paused"` | Status permainan saat ini. |
| `result` | `String` | Ya | `"*"` \| `"1-0"` \| `"0-1"` \| `"1/2-1/2"` | Hasil akhir pertandingan standar catur. |
| `resultReason` | `String` | Tidak | `"Skakmat (Checkmate)"` | Alasan berakhirnya pertandingan. |
| `moves` | `Array<Move>`| Ya | `[...]` | Daftar seluruh langkah yang sudah dieksekusi. |
| `moveLimit` | `Number` | Ya | `150` | Batas maksimum giliran sebelum dinyatakan draw. |
| `createdAt` | `String` | Ya | ISO-8601 Timestamp | Waktu dibuatnya pertandingan. |
| `updatedAt` | `String` | Ya | ISO-8601 Timestamp | Waktu terakhir kali posisi diperbarui. |

---

## 2. Entitas Move (Langkah Catur)

| Field | Tipe | Wajib | Contoh / Format | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `String` | Ya | `"move_1732700000000_1"` | Identifier unik rekaman langkah. |
| `moveNumber` | `Number` | Ya | `1` | Nomor giliran langkah (Turn number). |
| `playerId` | `String` | Ya | `"chatgpt"` | ID pemain yang melangkah. |
| `playerName` | `String` | Ya | `"ChatGPT (GPT-4o)"` | Nama pemain yang melangkah. |
| `color` | `String` | Ya | `"w"` \| `"b"` | Sisi warna yang melangkah. |
| `uci` | `String` | Ya | `"e2e4"`, `"e7e8q"` | Notasi koordinat Universal Chess Interface. |
| `san` | `String` | Ya | `"e4"`, `"Nf3"`, `"O-O"`, `"Qxf7#"` | Notasi Aljabar Standar (Standard Algebraic Notation). |
| `fenBefore` | `String` | Ya | FEN string | FEN sesaat sebelum langkah dieksekusi. |
| `fenAfter` | `String` | Ya | FEN string | FEN sesaat setelah langkah dieksekusi. |
| `reason` | `String` | Tidak | `"Menguasai petak pusat d5..."` | Alasan atau kalkulasi strategis dari AI. |
| `timestamp` | `String` | Ya | ISO-8601 Timestamp | Waktu eksekusi langkah di arena. |

---

## 3. Entitas Player (Profil AI)

| Field | Tipe | Wajib | Contoh / Format | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `String` | Ya | `"chatgpt"`, `"claude"`, `"deepseek"` | Identifier unik profil AI. |
| `name` | `String` | Ya | `"ChatGPT (GPT-4o)"` | Nama tampilan AI. |
| `provider` | `String` | Ya | `"OpenAI"`, `"Anthropic"` | Perusahaan/penyedia model AI. |
| `avatar` | `String` | Ya | `"🤖"`, `"✨"`, `"🧠"` | Emoji ikon visual profil AI. |
| `description`| `String` | Tidak | `"Model flagship OpenAI..."` | Deskripsi karakteristik bermain. |
| `systemPrompt`| `String`| Tidak | `"You are an elite grandmaster..."` | Prompt instruksi kepribadian AI. |

---

## 4. Entitas Settings (Pengaturan Aplikasi)

| Field | Tipe | Wajib | Pilihan / Nilai Bawaan | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `boardTheme` | `String` | Ya | `"dark-slate"` \| `"classic-green"` \| `"wood"` \| `"ocean-blue"` | Tema visual kotak papan catur. |
| `soundEnabled`| `Boolean`| Ya | `true` \| `false` | Pengaktifan efek suara Web Audio API. |
| `autoHighlight`| `Boolean`| Ya | `true` | Highlight langkah terakhir & posisi skak. |
| `confirmMove` | `Boolean`| Ya | `false` | Mode konfirmasi sebelum eksekusi bidak. |
| `defaultMoveLimit` | `Number` | Ya | `150` | Batas maksimum langkah bawaan pertandingan. |
| `selectedPromptTemplate` | `String` | Ya | `"standard"` \| `"strict"` \| `"indonesian"` | Template prompt yang dipilih. |
