# 🎯 START HERE - Agenda Nusantara

Selamat datang! Ini adalah panduan paling singkat untuk memulai aplikasi **Agenda Nusantara**.

## ⚡ 5 Menit Quick Start

### 1️⃣ Install Dependencies (2 menit)

Buka terminal/PowerShell di folder `sertikom` dan jalankan:

```bash
npm install
```

Tunggu sampai selesai...

### 2️⃣ Start Development Server (30 detik)

```bash
npm start
```

Anda akan melihat QR code dan pilihan di terminal.

### 3️⃣ Jalankan Aplikasi di Device (2 menit)

**Pilih satu dari 3 cara:**

#### ✅ Cara A: Expo Go (Paling Mudah)
1. Install **Expo Go** dari Play Store (Android) atau App Store (iOS)
2. Di terminal, **tekan `a`** (untuk Android)
3. Atau scan QR code yang muncul dengan kamera Anda
4. Aplikasi akan terbuka di Expo Go!

#### ✅ Cara B: Android Emulator
1. Buka Android Studio
2. Buat/jalankan emulator dari AVD Manager
3. Di terminal, **tekan `a`**
4. Aplikasi akan terbuka di emulator

#### ✅ Cara C: iOS Simulator (macOS saja)
```bash
npm run ios
```

### 4️⃣ Login

Masukkan:
- **Username**: `user`
- **Password**: `user`

### ✨ Selesai!

Anda sekarang bisa:
- ➕ Tambah tugas penting & biasa
- 📋 Lihat daftar tugas
- ✅ Mark task selesai
- 🔐 Ganti password

---

## 🆘 Jika Tidak Jalan

### Masalah: "npm not found"
```bash
# Install Node.js dari nodejs.org
# Atau jika sudah, restart terminal
```

### Masalah: Port 19000 sudah pakai
```bash
npm start -- --port 19002
```

### Masalah: Module not found
```bash
npm install
npm start --clear
```

### Masalah: Emulator not found
- Buka Android Studio
- Buat virtual device dari AVD Manager
- Jalankan dari sana

### Masalah: Lainnya
Lihat file `TROUBLESHOOTING.md` untuk solusi lengkap.

---

## 📚 Dokumentasi Lengkap

| File | Untuk |
|------|--------|
| `README.md` | Dokumentasi lengkap |
| `SETUP.md` | Setup lebih detail |
| `TECHNICAL.md` | Info teknis & development |
| `TROUBLESHOOTING.md` | Solusi error |
| `PROJECT_SUMMARY.md` | Ringkasan project |

---

## 🎮 Test Features

Setelah login, coba:

1. **Lihat Dashboard** - Statistik tugas Anda
2. **Tambah Tugas Penting** - Tugas merah dengan deadline
3. **Tambah Tugas Biasa** - Tugas hijau biasa
4. **Buka Daftar Tugas** - Lihat semua tugas
5. **Centang Task** - Mark selesai dengan checkbox
6. **Tekan Lama** - Hapus task
7. **Buka Settings** - Ganti password

---

## 💡 Tips

- **Reload App**: Tekan `r` di terminal
- **Menu**: Tekan `m` di terminal
- **Quit**: Tekan `q` di terminal
- **Clear Cache**: `npm start --clear`

---

## 🚀 Next

Setelah testing selesai:

1. Lihat `TECHNICAL.md` untuk understand kode
2. Lihat `README.md` untuk docs lengkap
3. Modifikasi sesuai kebutuhan Anda
4. Deploy ke device actual saat ready

---

## ❓ FAQ

**Q: Apakah perlu online?**
A: Tidak! Database lokal di device.

**Q: Data kemana?**
A: Disimpan di SQLite lokal.

**Q: Bisa untuk production?**
A: Ya! Sudah ready untuk demo.

**Q: Support iOS?**
A: Ya, dengan Expo Go atau iOS Simulator.

---

**Pertanyaan lain? Lihat dokumentasi atau error message di terminal.**

**Good luck! 🎉**
