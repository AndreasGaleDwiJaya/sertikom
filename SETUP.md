# Quick Start Guide - Agenda Nusantara

## ⚡ Panduan Cepat Setup

### Step 1: Install Dependencies

Buka terminal di folder project (`c:\laragon\www\sertikom`) dan jalankan:

```bash
npm install
```

Tunggu sampai semua package terinstall (ini mungkin memakan waktu 2-5 menit).

### Step 2: Start Expo Server

```bash
npm start
```

Anda akan melihat QR code di terminal dan beberapa opsi:

```
› Press a › open Android
› Press i › open iOS simulator
› Press w › open web
› Press r › reload app
› Press m › toggle menu
› Press q › quit
```

### Step 3: Jalankan di Device/Emulator

#### Opsi A: Gunakan Expo Go (Recommended for Quick Testing)

1. **Install Expo Go** di Android dari Play Store atau iOS dari App Store
2. Di terminal, **tekan `a`** untuk Android atau baca QR code dengan Expo Go
3. Aplikasi akan load di perangkat Anda

#### Opsi B: Gunakan Android Emulator

Pastikan Anda sudah setup Android Emulator di Android Studio:

```bash
npm run android
```

Atau dari command line:
```bash
npm start
# Kemudian tekan 'a'
```

#### Opsi C: Gunakan iOS Simulator (macOS only)

```bash
npm run ios
```

## 🔐 Login Pertama Kali

**Username**: `user`  
**Password**: `user`

## 📋 Fitur yang Bisa Dicoba

1. **Dashboard** - Lihat statistik tugas
2. **Tambah Tugas Penting** - Buat tugas prioritas tinggi
3. **Tambah Tugas Biasa** - Buat tugas regular
4. **Daftar Tugas** - Lihat semua tugas dan mark selesai
5. **Pengaturan** - Ganti password

## 🔧 Troubleshooting

### Error: "Cannot find module 'react-native-gesture-handler'"

```bash
npm install react-native-gesture-handler
npm start --clear
```

### Error: "Module not found"

```bash
rm -rf node_modules
npm install
npm start --clear
```

### Port 19000/19001 Sudah Terpakai

```bash
npm start -- --port 19002
```

### Android Emulator tidak jalan

```bash
# Buka Android Studio > AVD Manager > buat emulator
# Atau jalankan emulator dari command line
emulator -avd <emulator_name>
```

## 📁 Project Structure

```
sertikom/
├── App.js                    ← Main app entry
├── app.json                  ← Expo config
├── package.json              ← Dependencies
├── README.md                 ← Full documentation
├── src/
│   ├── database/
│   │   └── db.js            ← SQLite database
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── HomeScreen.js
│   │   ├── AddImportantTaskScreen.js
│   │   ├── AddRegularTaskScreen.js
│   │   ├── TaskListScreen.js
│   │   └── SettingsScreen.js
│   └── navigation/
│       └── RootNavigator.js
└── assets/                   ← App icons & splash
```

## 📱 Default Credentials

| Field | Value |
|-------|-------|
| Username | user |
| Password | user |

Bisa diganti di halaman Pengaturan.

## ✅ Checklist Features

- [x] Login dengan username/password
- [x] Halaman dashboard dengan statistik
- [x] Tambah tugas penting (merah)
- [x] Tambah tugas biasa (hijau)
- [x] Date picker untuk jatuh tempo
- [x] Daftar semua tugas
- [x] Mark task selesai
- [x] Hapus task
- [x] Ganti password
- [x] Grafik statistik harian (bonus)
- [x] Database lokal SQLite
- [x] Responsive UI

## 💡 Tips

1. **Development Mode**: Tekan `r` di terminal untuk reload aplikasi
2. **Debug**: Tekan `m` untuk open menu dengan debug options
3. **Clear Cache**: Gunakan `npm start --clear` jika ada masalah
4. **Hot Reload**: Gunakan Ctrl+S (atau Cmd+S) untuk auto reload

## 🚀 Next Steps

Setelah aplikasi berjalan:

1. Test semua fitur login & task management
2. Coba tambah, hapus, dan mark task selesai
3. Ganti password di settings
4. Lihat data di database (gunakan SQLite browser jika perlu)

## 📞 Help

- Lihat README.md untuk dokumentasi lengkap
- Cek error di terminal jika ada masalah
- Pastikan Node.js versi 16+ terinstall: `node -v`
- Pastikan npm terinstall: `npm -v`

---

**Selamat mencoba Agenda Nusantara! 🎉**
