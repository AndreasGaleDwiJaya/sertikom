// Application Constants

export const COLORS = {
  PRIMARY: '#4a9b7f',
  PRIMARY_DARK: '#2e7d6e',
  PRIMARY_LIGHT: '#6db89a',
  
  DANGER: '#f44336',
  DANGER_LIGHT: '#ffcdd2',
  
  SUCCESS: '#4caf50',
  SUCCESS_LIGHT: '#c8e6c9',
  
  WARNING: '#ff9800',
  WARNING_LIGHT: '#ffe0b2',
  
  INFO: '#2196f3',
  INFO_LIGHT: '#bbdefb',
  
  GRAY: '#999999',
  GRAY_LIGHT: '#f5f5f5',
  GRAY_LIGHTER: '#fafafa',
  GRAY_DARK: '#666666',
  
  BORDER: '#e0e0e0',
  BACKGROUND: '#ffffff',
  TEXT: '#333333',
  TEXT_LIGHT: '#999999',
};

export const TASK_CATEGORIES = {
  IMPORTANT: 'penting',
  REGULAR: 'biasa',
};

export const TASK_STATUSES = {
  COMPLETED: 1,
  PENDING: 0,
};

export const SCREENS = {
  LOGIN: 'Login',
  HOME: 'Home',
  ADD_IMPORTANT: 'AddImportant',
  ADD_REGULAR: 'AddRegular',
  TASK_LIST: 'TaskList',
  SETTINGS: 'Settings',
};

export const API_TIMEOUT = 10000; // 10 seconds

export const DEFAULT_CREDENTIALS = {
  USERNAME: 'user',
  PASSWORD: 'user',
};

export const DATE_FORMAT = {
  FULL: 'YYYY-MM-DD HH:mm:ss',
  DATE_ONLY: 'YYYY-MM-DD',
  DISPLAY: 'DD MMMM YYYY',
};

export const ERROR_MESSAGES = {
  EMPTY_USERNAME: 'Username harus diisi',
  EMPTY_PASSWORD: 'Password harus diisi',
  INVALID_LOGIN: 'Username atau password salah',
  EMPTY_TITLE: 'Judul tugas harus diisi',
  DB_ERROR: 'Terjadi kesalahan pada database',
  NETWORK_ERROR: 'Terjadi kesalahan jaringan',
};

export const SUCCESS_MESSAGES = {
  TASK_ADDED: 'Tugas berhasil ditambahkan',
  TASK_DELETED: 'Tugas berhasil dihapus',
  PASSWORD_CHANGED: 'Password berhasil diubah',
  LOGIN_SUCCESS: 'Login berhasil',
};
