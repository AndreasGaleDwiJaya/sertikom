# Technical Documentation - Agenda Nusantara

## Architecture Overview

Aplikasi ini dibangun dengan arsitektur sederhana namun scalable:

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│     (React Native Screens)          │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Navigation Layer               │
│   (React Navigation Stack)          │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Business Logic Layer           │
│   (Screen Components, Hooks)        │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│       Data Access Layer             │
│    (Database Functions, SQLite)     │
└─────────────────────────────────────┘
```

## File Structure

```
src/
├── screens/                  # Komponen layar utama
│   ├── LoginScreen.js       # Halaman login
│   ├── HomeScreen.js        # Dashboard
│   ├── AddImportantTaskScreen.js
│   ├── AddRegularTaskScreen.js
│   ├── TaskListScreen.js
│   └── SettingsScreen.js
├── database/                # Database layer
│   └── db.js               # SQLite functions
├── navigation/             # Navigation setup
│   └── RootNavigator.js    # Stack navigator
└── utils/                  # Utility functions
    ├── helpers.js          # Helper functions
    └── constants.js        # App constants
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  username TEXT UNIQUE,
  password TEXT
)
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY,
  title TEXT,
  description TEXT,
  dueDate TEXT,           -- Format: YYYY-MM-DD
  category TEXT,          -- 'penting' atau 'biasa'
  completed INTEGER,      -- 0 atau 1
  createdDate TEXT        -- ISO format
)
```

## Key Functions

### Database (src/database/db.js)

**Initialization:**
```javascript
initDatabase()          // Initialize dan create tables
```

**User Operations:**
```javascript
verifyUser(username, password)
updatePassword(username, oldPassword, newPassword)
```

**Task Operations:**
```javascript
addTask(title, description, dueDate, category)
getAllTasks()
getTasksByCategory(category)
getTaskStats()          // Statistik tugas
markTaskComplete(id, completed)
deleteTask(id)
getTasksPerDay()        // Untuk grafik
```

### Screens

#### LoginScreen.js
- Handle login validation
- Call `verifyUser()` dari database
- Set `isLoggedIn` state

#### HomeScreen.js
- Fetch dan tampilkan `getTaskStats()`
- Tombol navigasi ke screens lain
- Grafik hardcoded (bonus)

#### AddImportantTaskScreen.js
- Form input dengan date picker
- Call `addTask()` dengan category 'penting'

#### AddRegularTaskScreen.js
- Form input dengan date picker
- Call `addTask()` dengan category 'biasa'

#### TaskListScreen.js
- `FlatList` yang render dari `getAllTasks()`
- Checkbox untuk `markTaskComplete()`
- Long press untuk delete

#### SettingsScreen.js
- Change password form
- Call `updatePassword()`
- Developer info

## State Management

Aplikasi ini menggunakan React's built-in state management:

```javascript
// Di App.js
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [username, setUsername] = useState('');
const [dbReady, setDbReady] = useState(false);
```

Props di-pass turun melalui navigation params:

```javascript
// Passing props ke screen
<Stack.Screen
  name="Settings"
  component={(props) => (
    <SettingsScreen
      {...props}
      username={username}
      setIsLoggedIn={setIsLoggedIn}
    />
  )}
/>
```

## Navigation Flow

```
LoginScreen
    ↓ (login success)
HomeScreen ← (always can go back here)
    ├→ AddImportantTaskScreen → HomeScreen
    ├→ AddRegularTaskScreen → HomeScreen
    ├→ TaskListScreen → HomeScreen
    └→ SettingsScreen → HomeScreen
```

## Styling

Semua styles defined di setiap screen dengan `StyleSheet.create()`:

```javascript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  // ... more styles
});
```

Colors defined di `src/utils/constants.js`:

```javascript
export const COLORS = {
  PRIMARY: '#4a9b7f',
  DANGER: '#f44336',
  // ... more colors
};
```

## Error Handling

Semua database operations dibungkus di try-catch:

```javascript
try {
  const result = await executeQuery(sql, params);
  // Handle result
} catch (error) {
  console.log('Error:', error);
  Alert.alert('Error', 'User-friendly message');
}
```

## Performance Considerations

1. **FlatList Optimization**: `TaskListScreen` menggunakan `FlatList` untuk efficient rendering
2. **useFocusEffect**: Screens yang perlu refresh data menggunakan `useFocusEffect`
3. **Async Operations**: Database operations async untuk prevent blocking UI
4. **Memoization**: Bisa tambah `useMemo` dan `useCallback` jika perlu optimasi lanjutan

## Adding New Features

### Add New Screen

1. Create screen component di `src/screens/NewScreen.js`
2. Export di navigation:
```javascript
<Stack.Screen name="NewScreen" component={NewScreen} />
```
3. Navigate dari existing screen:
```javascript
navigation.navigate('NewScreen')
```

### Add New Database Function

1. Add function di `src/database/db.js`:
```javascript
export const newDatabaseFunction = async (params) => {
  try {
    const result = await executeRead(sql, [params]);
    return result;
  } catch (error) {
    console.log('Error:', error);
    return [];
  }
};
```

2. Use di screen:
```javascript
import { newDatabaseFunction } from '../database/db';

const data = await newDatabaseFunction(params);
```

### Styling Guidelines

- Use consistent spacing (8px, 16px, 24px)
- Primary color: `#4a9b7f`
- Use semantic colors (danger, success, warning)
- Responsive: test di berbagai ukuran device

## Testing

Minimal testing checklist:

- [ ] Login dengan credentials yang benar
- [ ] Login dengan credentials yang salah
- [ ] Tambah tugas penting
- [ ] Tambah tugas biasa
- [ ] Mark task selesai
- [ ] Hapus task
- [ ] Ganti password dengan password salah
- [ ] Ganti password berhasil
- [ ] Navigation bekerja
- [ ] Data persist setelah close app

## Debugging

### Enable React DevTools
```bash
npm install --save-dev @react-native-community/hooks
npm start
# Press 'm' untuk menu debug
```

### Check Database
Install SQLite browser dan buka file `agenda.db` di:
- Android: `/data/data/com.example.agendanusantara/databases/agenda.db`
- iOS: `/Library/Application Support/CyberDuck/`

### Console Logging
```javascript
console.log('Debug message:', value);
// View di Metro Bundler terminal
```

## Production Build

### Android APK
```bash
eas build --platform android
```

### iOS IPA
```bash
eas build --platform ios
```

Butuh Expo account dan setup di eas.json

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react-native | 0.73.0 | Mobile framework |
| expo | ~50.0.0 | Managed React Native |
| expo-sqlite | ~13.0.0 | Local database |
| @react-navigation/native | ^6.1.9 | Navigation |
| @react-native-community/datetimepicker | ^8.0.1 | Date picker |
| @expo/vector-icons | Built-in | Icons |

## Troubleshooting

**Issue**: Database tidak sync
**Solution**: 
```bash
npm start --clear
# Delete app dan reinstall
```

**Issue**: Navigation state tidak update
**Solution**: Use `useFocusEffect` untuk refresh data saat screen aktif

**Issue**: Input tidak terlihat
**Solution**: Wrap dengan `KeyboardAvoidingView` dan `ScrollView`

---

Untuk questions, lihat kode langsung - semuanya well-documented dengan comments.
