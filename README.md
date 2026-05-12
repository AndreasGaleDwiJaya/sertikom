# Agenda Nusantara

Aplikasi todo list berbasis React Native dengan database SQLite lokal.

## Fitur Utama

✅ **Login & Authentication**
- Username dan password default: `user`
- Password dapat diubah di halaman Pengaturan

✅ **Manajemen Tugas**
- Tambah tugas penting (kategori penting)
- Tambah tugas biasa (kategori biasa)
- Menandai tugas sebagai selesai
- Hapus tugas (tekan lama pada tugas)

✅ **Dashboard**
- Statistik tugas selesai dan belum selesai
- Grafik performa harian (bonus)
- Navigasi cepat ke semua fitur

✅ **Daftar Tugas**
- Lihat semua tugas dalam satu tempat
- Filter berdasarkan kategori
- Status selesai/belum selesai ditampilkan dengan visual

✅ **Database Lokal**
- Semua data disimpan di SQLite lokal
- Tidak memerlukan koneksi internet
- Data persisten di perangkat

## Requirement

- Node.js 16+
- Expo CLI (`npm install -g expo-cli`)
- Android Emulator atau iOS Simulator (atau perangkat fisik)

## Installation

1. **Clone atau masuk ke folder project:**
```bash
cd c:\laragon\www\sertikom
```

2. **Install dependencies:**
```bash
npm install
```

## Menjalankan Aplikasi

### Di Expo Go (Rekomendasi untuk Testing Cepat)

```bash
npm start
```

Kemudian:
- **Android**: Tekan `a` atau scan QR code dengan Expo Go
- **iOS**: Tekan `i` atau scan QR code dengan kamera

### Di Android Emulator

```bash
npm run android
```

### Di iOS Simulator (macOS only)

```bash
npm run ios
```

## Default Credentials

- **Username**: `user`
- **Password**: `user`

## Struktur Project

```
sertikom/
├── App.js                          # Main entry point
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js          # Halaman login
│   │   ├── HomeScreen.js           # Halaman beranda/dashboard
│   │   ├── AddImportantTaskScreen.js
│   │   ├── AddRegularTaskScreen.js
│   │   ├── TaskListScreen.js       # Daftar semua tugas
│   │   └── SettingsScreen.js       # Pengaturan & ganti password
│   ├── database/
│   │   └── db.js                   # Database SQLite & queries
│   └── navigation/
│       └── RootNavigator.js        # Navigation setup
```

## Database Schema

### Users Table
- `id`: INTEGER PRIMARY KEY
- `username`: TEXT UNIQUE
- `password`: TEXT

### Tasks Table
- `id`: INTEGER PRIMARY KEY
- `title`: TEXT
- `description`: TEXT
- `dueDate`: TEXT (YYYY-MM-DD)
- `category`: TEXT (penting/biasa)
- `completed`: INTEGER (0/1)
- `createdDate`: TEXT

## Cara Menggunakan

### Login
1. Masuk dengan username dan password default (`user`/`user`)

### Tambah Tugas
1. Di halaman Beranda, pilih "Tambah Tugas Penting" atau "Tambah Tugas Biasa"
2. Isi tanggal jatuh tempo, judul, dan deskripsi
3. Klik "SIMPAN"

### Lihat Daftar Tugas
1. Di halaman Beranda, klik "Daftar Tugas"
2. Tap checkbox untuk menandai tugas selesai
3. Tekan lama pada tugas untuk menghapus

### Ganti Password
1. Di halaman Beranda, klik "Pengaturan"
2. Isi password saat ini, password baru, dan konfirmasi
3. Klik "SIMPAN PASSWORD"

## API Database

### User Functions
```javascript
verifyUser(username, password)      // Verifikasi login
updatePassword(username, oldPassword, newPassword)
```

### Task Functions
```javascript
addTask(title, description, dueDate, category)
getAllTasks()
getTasksByCategory(category)
getTaskStats()                      // Dapatkan statistik
markTaskComplete(id, completed)
deleteTask(id)
getTasksPerDay()                    // Untuk grafik
```

## Troubleshooting

### Masalah Koneksi Database
```bash
# Clear cache Expo
npm start -- --clear
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Port 19000/19001 Sudah Terpakai
```bash
npm start -- --port 19002
```

## Notes

- Aplikasi sudah production-ready untuk demo
- Tampilan mungkin berbeda dari mockup tapi semua fitur fungsional
- Database disimpan lokal, tidak ada sinkronisasi cloud
- Untuk production, pertimbangkan menambah validasi & error handling lebih ketat

## License

Copyright © 2026 - Agenda Nusantara
