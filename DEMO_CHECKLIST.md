# ✅ FINAL CHECKLIST - Agenda Nusantara

Sebelum demonstrasi ke asesor, verifikasi semua item di checklist ini.

## 📋 Pre-Demonstration Checklist

### 🔧 Project Setup

- [ ] `npm install` telah dijalankan (ada folder `node_modules`)
- [ ] Tidak ada error di terminal saat setup
- [ ] `npm start` berjalan tanpa error
- [ ] QR code muncul saat `npm start`
- [ ] Bisa connect ke Expo Go / Emulator

### 🎮 Application Features

#### Login Screen
- [ ] Username field visible
- [ ] Password field visible (masked)
- [ ] Login button clickable
- [ ] Accepts default credentials (user/user)
- [ ] Navigates to Home on successful login
- [ ] Shows error for wrong credentials
- [ ] Has app logo/icon at top
- [ ] Has app name "Agenda Nusantara"

#### Home Screen (Beranda)
- [ ] Greeting message shows
- [ ] Current date displays
- [ ] "Tugas Selesai" statistic shows
- [ ] "Tugas Belum Selesai" statistic shows
- [ ] Chart/graph displays (bonus)
- [ ] 4 navigation buttons present:
  - [ ] Tambah Tugas Penting
  - [ ] Tambah Tugas Biasa
  - [ ] Daftar Tugas
  - [ ] Pengaturan

#### Add Important Task Screen
- [ ] Opens when button clicked
- [ ] Has date picker for due date
- [ ] Has title input field
- [ ] Has description input field
- [ ] "SIMPAN" button saves task to database
- [ ] "<< Kembali" button goes back to Home
- [ ] Header color is RED (#c62828)
- [ ] Successfully adds to database

#### Add Regular Task Screen
- [ ] Opens when button clicked
- [ ] Has date picker for due date
- [ ] Has title input field
- [ ] Has description input field
- [ ] "SIMPAN" button saves task to database
- [ ] "<< Kembali" button goes back to Home
- [ ] Header color is GREEN (#43a047)
- [ ] Successfully adds to database

#### Task List Screen
- [ ] Opens when "Daftar Tugas" clicked
- [ ] Shows all tasks (both important & regular)
- [ ] Shows correct date for each task
- [ ] Important tasks have RED arrow icon
- [ ] Regular tasks have GREEN arrow icon
- [ ] Checkbox visible for each task
- [ ] Clicking checkbox marks task complete
- [ ] Completed tasks show visual change (strikethrough/gray)
- [ ] Long press deletes task
- [ ] List scrollable if many tasks

#### Settings Screen
- [ ] Opens when "Pengaturan" clicked
- [ ] Has "PASSWORD SAAT INI" field
- [ ] Has "PASSWORD BARU" field
- [ ] Has "KONFIRMASI PASSWORD" field
- [ ] "SIMPAN PASSWORD" button works
- [ ] Wrong current password shows error
- [ ] Correct password updates successfully
- [ ] Developer info section visible
- [ ] Developer name/NIM placeholder present
- [ ] Logout button present

### 💾 Database

- [ ] SQLite database created (agenda.db)
- [ ] Users table exists with default user (user/user)
- [ ] Tasks table exists with all columns
- [ ] Tasks persist after app close
- [ ] Statistics calculate correctly
- [ ] No online/API connectivity required

### 🎨 UI/UX

- [ ] All colors match design (Teal, Red, Green)
- [ ] Responsive on different screen sizes
- [ ] No text overflow
- [ ] Buttons easily clickable
- [ ] Forms visible with keyboard
- [ ] No layout issues
- [ ] Consistent styling across screens

### ⚠️ Error Handling

- [ ] Empty login shows error message
- [ ] Wrong login shows error message
- [ ] Adding task without title shows error
- [ ] Invalid password change shows error
- [ ] Database errors handled gracefully
- [ ] No app crashes on normal usage

### 🔒 Security

- [ ] Credentials verified before login
- [ ] Password field masked
- [ ] Session maintained after login
- [ ] Logout clears login state
- [ ] No sensitive data in console

### 🚀 Performance

- [ ] App loads in < 5 seconds
- [ ] No lag when adding task
- [ ] No lag when marking complete
- [ ] List scrolls smoothly
- [ ] No memory leaks
- [ ] App responsive to user input

---

## 📝 Demonstration Script

### Before Demonstration

1. **Prepare Device/Emulator**
   ```bash
   npm install
   npm start
   # Wait for QR code
   # Open in Expo Go or Emulator
   ```

2. **Clear Previous Data** (optional)
   - Uninstall app and reinstall fresh
   - Or delete all tasks from list

3. **Test Quick** (2 min)
   - Login with user/user
   - Add one task
   - Mark complete
   - Check it appears

### During Demonstration

**Part 1: Login (1 min)**
```
1. Show login screen
2. Enter username: user
3. Enter password: user
4. Click Login
5. Explain: "Database lokal menyimpan credentials"
```

**Part 2: Dashboard (2 min)**
```
1. Show home screen
2. Point out statistics
3. Show chart (bonus feature)
4. Explain: "4 tombol navigasi utama"
5. Show responsive layout
```

**Part 3: Add Task (2 min)**
```
1. Click "Tambah Tugas Penting"
2. Pick date with date picker
3. Enter title and description
4. Click Simpan
5. Back to home (show stats updated)
6. Repeat for "Tugas Biasa"
```

**Part 4: View & Manage Tasks (2 min)**
```
1. Click "Daftar Tugas"
2. Show list with all tasks
3. Mark one complete (checkbox)
4. Show visual change (strikethrough)
5. Long press to delete
6. Back to home (stats updated)
```

**Part 5: Settings (1 min)**
```
1. Click "Pengaturan"
2. Try change password with wrong old password
3. Show error message
4. Try with correct password
5. Show success
6. Show developer info
```

**Part 6: Code Review (if requested)**
```
1. Open IDE/Editor
2. Show structure: src/screens, src/database
3. Explain: db.js handles SQLite
4. Show: Screen components simple and clear
5. Explain: No API/internet needed
```

---

## 🐛 Troubleshooting During Demo

### If app won't start
```bash
npm start --clear
# Wait 30 seconds
# Reconnect device
```

### If date picker not showing
- Try on actual device instead of emulator
- Or click date field again

### If list showing old data
- Long press back button
- Go to Home then back to list

### If login doesn't work
- Make sure database initialized
- Check credentials: user/user
- Check console for errors

### If password change fails
- Make sure old password is exactly "user"
- Check no typos
- Try logout and login again

---

## 📊 Scoring Points

✅ **Minimum (Must Have)**
- [ ] All 6 screens working
- [ ] SQLite database functional
- [ ] Login/logout works
- [ ] Add task works
- [ ] View task works
- [ ] Mark complete works
- [ ] Change password works
- [ ] No online connectivity

✅ **Bonus**
- [ ] Chart display
- [ ] Error handling
- [ ] Responsive UI
- [ ] Developer info
- [ ] Logout feature
- [ ] Long press delete
- [ ] Statistics update
- [ ] Date picker works

---

## 🎯 Final Verification

Run through this final check 1 hour before demo:

```bash
# 1. Clear cache
npm start --clear

# 2. Wait for ready
# (Check terminal says "ready")

# 3. Open in device
# (Use Expo Go or Emulator)

# 4. Quick test (2 min)
- Login (user/user)
- Add 1 important task
- Add 1 regular task
- Mark 1 complete
- Delete 1 task
- Change password
- Logout

# 5. Verify
- All shows correct data
- No crashes
- No errors in console
- Responsive
- Fast
```

---

## 📱 Device Preparation

### For Expo Go Demo
```
1. Install Expo Go app
2. Connect phone to WiFi
3. Scan QR code from terminal
4. App should open
```

### For Emulator Demo
```
1. Open Android Studio
2. Create/run emulator
3. Press 'a' in terminal
4. Wait for build
5. App opens in emulator
```

### For Actual Android Device
```
1. USB debugging ON
2. Connect phone via USB
3. Press 'a' in terminal
4. Build & run
5. App opens on phone
```

---

## ✨ Pro Tips for Demo

1. **Use same device throughout** - Don't switch between emulator/device
2. **Pre-load some data** - Add 2-3 tasks before demo starts
3. **Know your talking points** - Prepare short explanations
4. **Have backup** - Record screen or have backup device
5. **Test beforehand** - Demo run 1 hour before actual
6. **Check network** - WiFi working if using Expo Go
7. **Have source code ready** - Have IDE open showing code
8. **Know the code** - Be able to explain any part asked

---

## 📝 Notes for Asesor

If asesor asks to:

**"Show the code"**
- Open: `src/screens/LoginScreen.js`
- Open: `src/database/db.js`
- Show: Navigation in `src/navigation/RootNavigator.js`

**"Explain the architecture"**
- Frontend: React Native screens
- Database: SQLite local
- Navigation: React Navigation
- State: React hooks

**"Add a feature now"**
- Show: Can modify screen component
- Show: Can add database function
- Show: Can update query

**"Explain database"**
- Show: `src/database/db.js`
- Explain: 2 tables (users, tasks)
- Show: SQL functions

---

## ✅ Go/No-Go Decision

### GO to Demo if:
- [ ] All features working
- [ ] No major crashes
- [ ] Login works
- [ ] Add/view tasks works
- [ ] Database functional
- [ ] Code is understandable
- [ ] Can answer basic questions

### NO-GO if:
- [ ] App crashes on startup
- [ ] Login always fails
- [ ] Tasks not saving
- [ ] Major UI issues
- [ ] Can't explain code

---

## 📅 Timeline

**1 Week Before**
- [ ] Finish all features
- [ ] Thorough testing
- [ ] Test on actual device

**3 Days Before**
- [ ] Code review
- [ ] Prepare demo script
- [ ] Test one more time

**1 Day Before**
- [ ] Final testing
- [ ] Prepare device
- [ ] Have backup ready

**Demo Day**
- [ ] Arrive early
- [ ] Test once before demo
- [ ] Stay calm, explain clearly
- [ ] Handle questions professionally

---

## 🎉 Remember

> "Lebih baik demo yang simple dan berfungsi sempurna, daripada demo yang kompleks tapi ada bug."

Focus pada:
- ✅ Fungsionalitas sempurna
- ✅ Penjelasan jelas
- ✅ Code yang clean
- ✅ User experience yang smooth

Good luck dengan demonstrasi! 🚀

---

**Last Updated**: 6 Mei 2026
**Version**: 1.0.0
**Status**: Ready for Demonstration ✅
