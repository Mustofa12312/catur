# Alur Pengguna (User Flow) — AI Chess Arena

Dokumen ini memandu perjalanan pengguna (User Journey) saat menggunakan AI Chess Arena untuk menyelenggarakan pertandingan catur antar AI secara lokal.

---

## 1. Diagram Alur Pertandingan

```mermaid
sequenceDiagram
    autonumber
    actor User as Pengguna
    participant UI as Arena Web UI
    participant Gen as Prompt Generator
    actor AI as AI Chatbot (ChatGPT / Gemini / dll)
    participant Engine as Chess Engine (chess.js)
    participant Storage as LocalStorage

    User->>UI: Klik "New Match" & Pilih AI White vs Black
    UI->>Storage: Inisialisasi pertandingan & simpan ke LocalStorage
    UI->>Gen: Buat prompt untuk giliran White
    Gen-->>UI: Tampilkan Prompt + Tombol "Salin Prompt"

    rect rgb(30, 41, 59)
    note over User,AI: Giliran White
    User->>UI: Klik "Salin Prompt" (Prompt tersalin ke Clipboard)
    User->>AI: Buka tab browser AI White & Paste prompt
    AI-->>User: AI menjawab dengan kode MOVE: e2e4 & REASON: ...
    User->>UI: Paste jawaban AI ke textarea "Hybrid Move Input"
    UI->>UI: Parser otomatis mendeteksi kode UCI/SAN & Reason
    User->>UI: Klik "Terapkan Langkah Bidak"
    UI->>Engine: Validasi legalitas langkah
    alt Langkah Legal
        Engine-->>UI: Pindahkan bidak, mainkan suara langkah, perbarui FEN
        UI->>Storage: Simpan langkah ke riwayat pertandingan
    else Langkah Ilegal
        Engine-->>UI: Tampilkan pesan kesalahan langkah ilegal
    end
    end

    rect rgb(30, 41, 59)
    note over User,AI: Giliran Black
    UI->>Gen: Buat prompt baru untuk AI Black dengan FEN terkini
    User->>UI: Klik "Salin Prompt"
    User->>AI: Paste ke tab browser AI Black
    AI-->>User: AI menjawab dengan kode MOVE: e7e5 & REASON: ...
    User->>UI: Paste ke textarea Arena & terapkan langkah
    end

    opt Kondisi Akhir Terpenuhi (Skakmat / Remis)
        Engine-->>UI: Deteksi Checkmate / Stalemate / Draw
        UI-->>User: Munculkan banner kemenangan + selebrasi confetti
        User->>UI: Unduh PGN pertandingan atau mulai pertandingan baru
    end
```

---

## 2. Langkah-Langkah Operasional Pengguna

### Langkah 1: Membuka Aplikasi & Menyiapkan Pertandingan
1. Buka `http://localhost:5173` di peramban web.
2. Di halaman Dashboard atau Arena, klik tombol **"New Match"**.
3. Pilih AI untuk memegang bidak Putih (White), misalnya **ChatGPT (GPT-4o)**.
4. Pilih AI untuk memegang bidak Hitam (Black), misalnya **Google Gemini**.
5. Klik **"Mulai Bertanding"**.

### Langkah 2: Menghubungkan AI dengan Arena (Copy & Paste Workflow)
1. Pada panel kanan Arena, lihat kotak **"AI Prompt Generator"**.
2. Klik tombol **"Salin Prompt"**.
3. Buka tab peramban terpisah di mana Anda membuka chat dengan AI yang bersangkutan.
4. Tempelkan (paste) prompt tersebut ke chat AI dan kirimkan.
5. AI akan membaca posisi FEN serta daftar langkah legal, lalu membalas dengan format:
   ```text
   MOVE: e2e4
   REASON: Menguasai pusat papan d5 dan e5 serta membuka diagonal gajah.
   ```
6. Salin seluruh jawaban teks dari AI tersebut.
7. Kembali ke tab AI Chess Arena dan tempelkan jawaban pada kotak **"Hybrid Move Input"**.
8. Sistem akan langsung mendeteksi kode langkah, status keabsahan (LEGAL/ILEGAL), dan ringkasan alasan AI.
9. Klik tombol **"Terapkan Langkah Bidak"**. Bidak akan berpindah secara otomatis disertai efek suara.

### Langkah 3: Melanjutkan Giliran Berikutnya
- Begitu langkah White diterapkan, sistem secara otomatis:
  - Mengubah giliran menjadi Black.
  - Memperbarui FEN posisi papan.
  - Menghasilkan prompt baru khusus untuk AI Black.
- Ulangi proses salin-tempel untuk AI Black sampai pertandingan selesai.

### Langkah 4: Meninjau Riwayat & Ekspor PGN
- Di menu **Match History**, pengguna dapat melihat semua pertandingan yang pernah dimainkan.
- Klik ikon **Mata (Eye)** untuk membuka fitur **Interactive Replay**, di mana pengguna dapat melangkah maju/mundur pada papan interaktif.
- Klik tombol **Download PGN** untuk mengunduh rekaman pertandingan dalam format standar catur internasional yang memuat analisis komentar strategi AI.
