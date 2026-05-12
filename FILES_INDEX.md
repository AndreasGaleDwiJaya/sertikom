# 📑 File Index & Navigation

Panduan file mana yang harus dibaca untuk kebutuhan yang berbeda.

## 🎯 Untuk Situasi Berbeda

### Saya Ingin...

#### ✅ **Memulai Cepat**
1. Baca: `START_HERE.md` (5 menit)
2. Jalankan: `npm install && npm start`
3. Buka di Expo Go

#### ✅ **Setup Lengkap**
1. Baca: `SETUP.md`
2. Follow step-by-step
3. Test di device

#### ✅ **Memahami Kode**
1. Baca: `TECHNICAL.md`
2. Lihat: `src/` folder structure
3. Baca comments di setiap file

#### ✅ **Develop Features Baru**
1. Baca: `TECHNICAL.md` (Architecture)
2. Lihat: `src/screens/HomeScreen.js` (contoh)
3. Edit: tambah file baru di `src/screens/`

#### ✅ **Fix Error/Troubleshooting**
1. Baca: `TROUBLESHOOTING.md`
2. Cari error Anda di sana
3. Follow solution

#### ✅ **Ringkasan Project**
1. Baca: `PROJECT_SUMMARY.md`
2. Lihat: checklist ✅
3. Verify: semua feature implemented

---

## 📁 Complete File Tree

```
sertikom/
│
├── 📄 App.js                    ← ENTRY POINT (main app)
├── 📄 app.json                  ← Expo configuration
├── 📄 package.json              ← Dependencies list
├── 📄 babel.config.js           ← Babel config
├── 📄 jsconfig.json             ← JS config
├── 📄 .env                      ← Environment variables
├── 📄 .gitignore                ← Git ignore rules
├── 📄 verify_project.sh         ← Project verification script
│
├── 📚 DOCUMENTATION FOLDER
│   ├── 🎯 START_HERE.md         ← **START THIS** (quick start)
│   ├── 📖 README.md             ← Full documentation
│   ├── ⚙️  SETUP.md             ← Detailed setup guide
│   ├── 💻 TECHNICAL.md          ← Technical deep-dive
│   ├── 🐛 TROUBLESHOOTING.md    ← Error fixes
│   ├── 📊 PROJECT_SUMMARY.md    ← Project overview
│   └── 📑 THIS FILE             ← File index
│
├── 📁 src/
│   ├── 📁 screens/              ← Screen components
│   │   ├── LoginScreen.js           (Authentication)
│   │   ├── HomeScreen.js            (Dashboard)
│   │   ├── AddImportantTaskScreen.js (Create important task)
│   │   ├── AddRegularTaskScreen.js   (Create regular task)
│   │   ├── TaskListScreen.js        (View all tasks)
│   │   └── SettingsScreen.js        (Settings & password)
│   │
│   ├── 📁 database/             ← Database layer
│   │   └── db.js                (SQLite functions)
│   │
│   ├── 📁 navigation/           ← Navigation setup
│   │   └── RootNavigator.js     (Stack navigator)
│   │
│   └── 📁 utils/                ← Utility functions
│       ├── helpers.js           (Helper functions)
│       └── constants.js         (App constants)
│
└── 📁 assets/                   ← App assets
    └── icon.json                (Placeholder for icon)
```

---

## 📖 File Descriptions

### Root Files

| File | Size | Purpose |
|------|------|---------|
| `App.js` | ~400 lines | Main app component, database init, state management |
| `app.json` | ~30 lines | Expo project configuration |
| `package.json` | ~30 lines | Dependencies and scripts |
| `babel.config.js` | ~5 lines | Babel transpiler config |
| `jsconfig.json` | ~10 lines | JS language config |
| `.env` | ~5 lines | Environment variables |
| `.gitignore` | ~10 lines | Git ignore rules |

### Documentation

| File | Purpose | Time |
|------|---------|------|
| `START_HERE.md` | Quick 5-minute setup | 5 min |
| `README.md` | Complete documentation | 30 min |
| `SETUP.md` | Detailed setup with options | 20 min |
| `TECHNICAL.md` | Architecture & development | 30 min |
| `TROUBLESHOOTING.md` | Error solutions | As needed |
| `PROJECT_SUMMARY.md` | Project overview & checklist | 10 min |

### Source Code

| File | Lines | Purpose |
|------|-------|---------|
| `screens/LoginScreen.js` | ~150 | Login form & authentication |
| `screens/HomeScreen.js` | ~200 | Dashboard & stats |
| `screens/AddImportantTaskScreen.js` | ~180 | Add important task form |
| `screens/AddRegularTaskScreen.js` | ~180 | Add regular task form |
| `screens/TaskListScreen.js` | ~200 | View & manage tasks |
| `screens/SettingsScreen.js` | ~200 | Settings & password change |
| `database/db.js` | ~300 | SQLite database functions |
| `navigation/RootNavigator.js` | ~60 | Navigation setup |
| `utils/helpers.js` | ~80 | Utility functions |
| `utils/constants.js` | ~60 | App constants |

---

## 🗺️ Navigation Map

```
START_HERE.md
    ↓ (Read this first)
    
Quick Start (5 min)
    ↓
App Running?
    ├─ YES → SETUP.md (if want details)
    └─ NO → TROUBLESHOOTING.md

Want to understand code?
    ↓
TECHNICAL.md (Architecture)
    ↓
    ├─ App.js (state management)
    ├─ src/screens/* (UI components)
    ├─ src/database/db.js (database)
    └─ src/navigation/RootNavigator.js (routing)

Want overview of project?
    ↓
PROJECT_SUMMARY.md
    ├─ Feature checklist
    ├─ Requirements verification
    └─ Status & timeline

Got error?
    ↓
TROUBLESHOOTING.md
    └─ Find your error & solution

Want full documentation?
    ↓
README.md
    └─ Everything explained
```

---

## 📋 Quick Reference

### Commands

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm start` | Start dev server |
| `npm run android` | Build for Android |
| `npm run ios` | Build for iOS |
| `npm start --clear` | Clear cache & restart |

### Screen Names

| Screen | Route Name | Color |
|--------|-----------|-------|
| Login | `Login` | - |
| Home | `Home` | Teal |
| Add Important | `AddImportant` | Red |
| Add Regular | `AddRegular` | Green |
| Task List | `TaskList` | Teal |
| Settings | `Settings` | Teal |

### Database Tables

| Table | Columns |
|-------|---------|
| `users` | id, username, password |
| `tasks` | id, title, description, dueDate, category, completed, createdDate |

---

## 🎯 Common Tasks

### Task: "Saya ingin mengerti aplikasi ini"
```
1. Baca: START_HERE.md (apa itu app)
2. Baca: TECHNICAL.md (architecture)
3. Lihat: App.js (entry point)
4. Lihat: src/screens/ (UI)
5. Lihat: src/database/db.js (database)
```

### Task: "Saya ingin menambah feature baru"
```
1. Baca: TECHNICAL.md (architecture)
2. Lihat: src/screens/HomeScreen.js (contoh)
3. Buat: src/screens/NewScreen.js
4. Daftarkan di: src/navigation/RootNavigator.js
5. Test feature
```

### Task: "Error saat jalankan"
```
1. Lihat error message di terminal
2. Buka: TROUBLESHOOTING.md
3. Cari masalah yang mirip
4. Follow solution
```

### Task: "Ingin ngerti database"
```
1. Buka: src/database/db.js
2. Baca: TECHNICAL.md (Database Schema section)
3. Lihat: usage di screens (misal: LoginScreen.js)
4. Modify: SQL queries sesuai kebutuhan
```

---

## 📊 Learning Path

### Beginner (30 min)
1. START_HERE.md
2. Run app
3. Test features

### Intermediate (1-2 hours)
1. SETUP.md
2. README.md
3. src/screens/ files
4. Play with code

### Advanced (3-5 hours)
1. TECHNICAL.md
2. Semua file source code
3. DATABASE architecture
4. Modifikasi & add features

---

## 🔍 Finding Things

### Ingin menemukan...

**Login logic?**
- → `src/screens/LoginScreen.js`
- → `src/database/db.js` (function: `verifyUser()`)

**Dashboard?**
- → `src/screens/HomeScreen.js`

**Add task form?**
- → `src/screens/AddImportantTaskScreen.js`
- → `src/screens/AddRegularTaskScreen.js`

**Task list?**
- → `src/screens/TaskListScreen.js`

**Database functions?**
- → `src/database/db.js`

**Navigation?**
- → `src/navigation/RootNavigator.js`

**Colors & constants?**
- → `src/utils/constants.js`

**Helper functions?**
- → `src/utils/helpers.js`

---

## ⚡ File Importance Ranking

🔴 **Critical (Must have)**
- App.js
- package.json
- src/screens/*.js
- src/database/db.js

🟡 **Important**
- src/navigation/RootNavigator.js
- app.json

🟢 **Optional (Nice to have)**
- babel.config.js
- jsconfig.json
- .env

---

## 📞 File Help

Setiap file JS memiliki:
- ✅ Comments explaining logic
- ✅ Function descriptions
- ✅ Usage examples
- ✅ Error handling

Cukup baca comments di file untuk memahami!

---

## 🎉 Next Steps

1. **Baca**: `START_HERE.md` (5 min)
2. **Install**: `npm install` (2 min)
3. **Run**: `npm start` (1 min)
4. **Open**: Di Expo Go / Emulator (2 min)
5. **Test**: Semua features (5 min)
6. **Explore**: Kode di `src/` folder
7. **Modify**: Sesuai kebutuhan Anda

---

**Happy Coding! 🚀**

Jika butuh bantuan, check TROUBLESHOOTING.md atau readme di masing-masing file.
