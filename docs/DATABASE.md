# Model Database & Penyimpanan — AI Chess Arena

AI Chess Arena mengadopsi arsitektur **Zero-Backend** dengan menggunakan Browser **LocalStorage** sebagai lapisan penyimpanan persisten. Seluruh data disimpan dalam format JSON terstruktur dengan namespace khusus untuk mencegah konflik dengan aplikasi lain.

---

## 1. Namespace & Storage Keys

Aplikasi mengelompokkan data ke dalam kunci penyimpanan berikut:

| Kunci LocalStorage | Tipe Data | Deskripsi |
| :--- | :--- | :--- |
| `ai-chess-arena:version` | `String` | Versi skema penyimpanan (`1.0.0`). Digunakan untuk migrasi data jika terjadi perubahan skema. |
| `ai-chess-arena:matches` | `Array<Match>` | Seluruh riwayat pertandingan yang pernah dibuat atau diselesaikan. |
| `ai-chess-arena:active-match` | `Match` | Pertandingan yang sedang aktif dimainkan di Arena (memastikan posisi pulih saat halaman dimuat ulang/refresh). |
| `ai-chess-arena:players` | `Array<Player>` | Daftar profil AI (bawaan dan kustom). |
| `ai-chess-arena:settings` | `Settings` | Preferensi pengguna (tema papan, audio, template prompt). |

---

## 2. Struktur Entitas

```mermaid
erDiagram
    PLAYER ||--o{ MATCH : "plays as White"
    PLAYER ||--o{ MATCH : "plays as Black"
    MATCH ||--|{ MOVE : "contains"
    
    PLAYER {
        string id PK
        string name
        string provider
        string avatar
        string description
        string systemPrompt
        string createdAt
    }

    MATCH {
        string id PK
        string title
        string initialFen
        string currentFen
        string status
        string result
        string resultReason
        int moveLimit
        string createdAt
        string updatedAt
    }

    MOVE {
        string id PK
        int moveNumber
        string playerId
        string playerName
        string color
        string uci
        string san
        string fenBefore
        string fenAfter
        string reason
        string timestamp
    }

    SETTINGS {
        string boardTheme
        boolean soundEnabled
        boolean autoHighlight
        boolean confirmMove
        int defaultMoveLimit
        string selectedPromptTemplate
        string customPromptTemplate
    }
```

---

## 3. Strategi Backup, Restore, dan Resilience

1. **Auto-Recovery on Refresh**:
   Setiap langkah yang diterapkan di Arena secara otomatis memperbarui `ai-chess-arena:active-match`. Jika pengguna tidak sengaja menutup atau me-refresh browser, pertandingan akan kembali pada langkah terakhir secara instan.
2. **Ekspor & Impor Cadangan**:
   Pengguna dapat mengekspor seluruh state aplikasi ke file `.json` dan mengimpornya kembali pada perangkat browser lain.
3. **Penyimpanan Terisolasi**:
   Semua fungsi parsing membaca LocalStorage secara defensif dengan `try...catch` dan nilai fallback sehingga kegagalan parsing tidak akan merusak aplikasi.
