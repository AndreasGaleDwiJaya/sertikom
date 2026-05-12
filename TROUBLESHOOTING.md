# Quick Commands & Troubleshooting

## 🚀 Quick Commands

### Start Development
```bash
npm start
```

### Build & Run

**Android Emulator:**
```bash
npm run android
```

**iOS Simulator (macOS):**
```bash
npm run ios
```

**Expo Go (Quick Test):**
```bash
npm start
# Tekan 'a' untuk Android atau baca QR code
```

### Development Commands

**Reload App (in terminal):**
- Press `r` untuk full reload
- Press `m` untuk menu
- Press `q` untuk quit

**Clear Cache:**
```bash
npm start -- --clear
```

**Clear All:**
```bash
npm start -- --clear
rm -rf node_modules
npm install
```

### Testing

**Run Debug:**
```bash
npm start
# Press 'm' > "Enable Remote Debugging"
```

**Open DevTools:**
```bash
# Automatically opens when debugging enabled
```

## 🔧 Common Issues & Fixes

### ❌ Issue: "Cannot find module 'expo'"

**Solution:**
```bash
npm install expo
npm start --clear
```

### ❌ Issue: "Port 19000/19001 already in use"

**Solution:**
```bash
# Use different port
npm start -- --port 19002

# Or kill existing process (Windows)
netstat -ano | findstr :19000
taskkill /PID <PID> /F

# Or kill (macOS/Linux)
lsof -ti:19000 | xargs kill -9
```

### ❌ Issue: "Module not found: datetimepicker"

**Solution:**
```bash
npm install @react-native-community/datetimepicker
npm start --clear
```

### ❌ Issue: "Database locked"

**Solution:**
```bash
# Close all instances of app
# Restart development server
npm start --clear
```

### ❌ Issue: "App crashes on startup"

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm start --clear

# Or uninstall app on device/emulator and rebuild
```

### ❌ Issue: "Navigation not working"

**Solution:**
- Check screen names match exactly in navigation setup
- Verify component exported correctly
- Check props passing correctly
- Use DevTools to inspect navigation state

### ❌ Issue: "Data tidak muncul di list"

**Solution:**
```javascript
// Add this di screen yang fetch data
useFocusEffect(
  React.useCallback(() => {
    loadData();
  }, [])
);
```

### ❌ Issue: "Date picker tidak muncul"

**Solution:**
```bash
npm install @react-native-community/datetimepicker
# Rebuild app
```

### ❌ Issue: "Keyboard covering input"

**Solution:** Sudah di-handle dengan `KeyboardAvoidingView`

### ❌ Issue: "Database file not found"

**Solution:**
```javascript
// Database auto-created, tapi jika tidak:
await initDatabase();
```

## 📋 Debugging Checklist

### General Debugging

- [ ] Check console untuk error messages
- [ ] Verify all imports correct
- [ ] Check variable names spelling
- [ ] Verify database initialized
- [ ] Check network requests (if any)

### Navigation Debugging

- [ ] Check screen names registered
- [ ] Verify navigation.navigate() parameters
- [ ] Check props passing correctly
- [ ] Look at navigation state (DevTools)

### Database Debugging

- [ ] Verify database initialized
- [ ] Check SQL syntax
- [ ] Verify table exists
- [ ] Check data types match schema
- [ ] Use SQLite Browser to inspect

### UI Debugging

- [ ] Check styles applied
- [ ] Verify component renders
- [ ] Check conditional rendering
- [ ] Inspect element (DevTools)
- [ ] Check device rotation

## 📱 Device Testing

### Test on Android Device

1. Install Expo Go from Play Store
2. Connect phone same WiFi network
3. In terminal: `npm start`
4. Scan QR code with Expo Go

### Test on iOS Device

1. Install Expo Go from App Store
2. Connect phone same WiFi network
3. In terminal: `npm start`
4. Scan QR code with Camera

## 🔍 Inspector Tools

### React DevTools

```bash
npm install -g react-devtools
react-devtools
```

### Redux DevTools (if using Redux)

```bash
npm install redux-devtools
```

### Network Debugging

Press `m` in terminal → "Show Network Inspector"

### Performance Monitoring

Press `m` in terminal → "Toggle Performance Monitor"

## 🗄️ Database Inspection

### Android (Using ADB)

```bash
# List databases
adb shell "run-as com.example.agendanusantara ls -la /data/data/com.example.agendanusantara/databases"

# Pull database
adb pull /data/data/com.example.agendanusantara/databases/agenda.db

# Push database
adb push agenda.db /data/data/com.example.agendanusantara/databases/
```

### Using SQLite Browser

1. Install SQLite Browser
2. Open `agenda.db` file
3. Browse tables dan data

## 📝 Logging Best Practices

### Development Logging

```javascript
// Debug log
console.log('Debug:', value);

// Warning
console.warn('Warning:', message);

// Error
console.error('Error:', error);
```

### Conditional Logging

```javascript
if (__DEV__) {
  console.log('Development only');
}
```

## 🚢 Production Build

### Prerequisites

- Expo Account (register di expo.io)
- EAS CLI: `npm install -g eas-cli`
- Login: `eas login`

### Build Android APK

```bash
eas build --platform android --local
```

### Build iOS IPA

```bash
eas build --platform ios --local
```

### Build Web

```bash
npm run web
```

## 📦 Deployment

### To Expo

```bash
eas publish
```

### To App Store/Play Store

Requires additional setup:
- Apple Developer Account
- Google Play Account
- Signing certificates

```bash
eas submit --platform ios
eas submit --platform android
```

## 🔐 Security Best Practices

- ✅ Never commit `.env` dengan secrets
- ✅ Use HTTPS untuk API calls (jika ada)
- ✅ Validate user input
- ✅ Use secure storage untuk sensitive data
- ✅ Implement rate limiting
- ✅ Use environment variables

## ⚡ Performance Tips

1. **Use FlatList** untuk long lists (sudah implemented)
2. **Memoize components** untuk prevent re-renders
3. **Use useMemo** untuk expensive calculations
4. **Use useCallback** untuk function references
5. **Lazy load images** jika ada
6. **Optimize database queries** dengan proper indexes

## 📚 Learning Resources

- [React Native Docs](https://reactnative.dev)
- [Expo Docs](https://docs.expo.dev)
- [React Navigation](https://reactnavigation.org)
- [SQLite React Native](https://github.com/expo/expo/tree/main/packages/expo-sqlite)

## 🤝 Getting Help

1. **Error Messages**: Google error message exactly
2. **Stack Overflow**: Search React Native + your issue
3. **GitHub Issues**: Check existing issues
4. **Expo Discord**: Community support
5. **Documentation**: Read official docs first

## ✅ Pre-Deployment Checklist

- [ ] All screens tested
- [ ] All buttons working
- [ ] Database functions working
- [ ] No console errors
- [ ] No memory leaks
- [ ] Responsive on different sizes
- [ ] Performance acceptable
- [ ] Error handling implemented
- [ ] Default data initialized
- [ ] App icon & splash configured

## 🎉 Common Success Indicators

✅ App launches without crashing
✅ Login works with default credentials
✅ Can add tasks
✅ Can view task list
✅ Can mark tasks complete
✅ Data persists after close
✅ All navigation works
✅ No errors in console

---

**Remember**: Jika stuck, coba `npm start --clear` dulu! 🚀
