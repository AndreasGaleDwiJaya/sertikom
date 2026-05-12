import AsyncStorage from '@react-native-async-storage/async-storage';

const DB_NAME = 'agenda_db';

// Initialize database with default user
export const initDatabase = async () => {
  try {
    const existing = await AsyncStorage.getItem(DB_NAME);
    if (!existing) {
      const defaultDB = {
        users: [{ id: 1, username: 'user', password: 'user' }],
        tasks: [],
      };
      await AsyncStorage.setItem(DB_NAME, JSON.stringify(defaultDB));
      console.log('Database initialized');
    }
  } catch (error) {
    console.log('Error initializing database:', error);
  }
};

// Get database
const getDatabase = async () => {
  try {
    const data = await AsyncStorage.getItem(DB_NAME);
    return data ? JSON.parse(data) : { users: [], tasks: [] };
  } catch (error) {
    console.log('Error getting database:', error);
    return { users: [], tasks: [] };
  }
};

// Save database
const saveDatabase = async (db) => {
  try {
    await AsyncStorage.setItem(DB_NAME, JSON.stringify(db));
  } catch (error) {
    console.log('Error saving database:', error);
  }
};

// User functions
export const verifyUser = async (username, password) => {
  try {
    const db = await getDatabase();
    const user = db.users.find(
      (u) => u.username === username && u.password === password
    );
    return !!user;
  } catch (error) {
    console.log('Error verifying user:', error);
    return false;
  }
};

export const updatePassword = async (username, oldPassword, newPassword) => {
  try {
    const db = await getDatabase();
    const user = db.users.find(
      (u) => u.username === username && u.password === oldPassword
    );

    if (!user) {
      return false;
    }

    user.password = newPassword;
    await saveDatabase(db);
    return true;
  } catch (error) {
    console.log('Error updating password:', error);
    return false;
  }
};

// Task functions
export const addTask = async (title, description, dueDate, category) => {
  try {
    const db = await getDatabase();
    const task = {
      id: Date.now(),
      title,
      description,
      dueDate,
      category,
      completed: 0,
      createdDate: new Date().toISOString(),
    };
    db.tasks.push(task);
    await saveDatabase(db);
    return true;
  } catch (error) {
    console.log('Error adding task:', error);
    return false;
  }
};

export const getAllTasks = async () => {
  try {
    const db = await getDatabase();
    const sorted = db.tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    return sorted;
  } catch (error) {
    console.log('Error fetching tasks:', error);
    return [];
  }
};

export const getTasksByCategory = async (category) => {
  try {
    const db = await getDatabase();
    return db.tasks
      .filter((task) => task.category === category)
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  } catch (error) {
    console.log('Error fetching tasks by category:', error);
    return [];
  }
};

export const getTaskStats = async () => {
  try {
    const db = await getDatabase();
    const completed = db.tasks.filter((task) => task.completed === 1).length;
    const total = db.tasks.length;
    return {
      completed,
      incomplete: total - completed,
      total,
    };
  } catch (error) {
    console.log('Error fetching task stats:', error);
    return { completed: 0, incomplete: 0, total: 0 };
  }
};

export const markTaskComplete = async (id, completed) => {
  try {
    const db = await getDatabase();
    const task = db.tasks.find((t) => t.id === id);
    if (task) {
      task.completed = completed ? 1 : 0;
      await saveDatabase(db);
      return true;
    }
    return false;
  } catch (error) {
    console.log('Error updating task:', error);
    return false;
  }
};

export const deleteTask = async (id) => {
  try {
    const db = await getDatabase();
    db.tasks = db.tasks.filter((task) => task.id !== id);
    await saveDatabase(db);
    return true;
  } catch (error) {
    console.log('Error deleting task:', error);
    return false;
  }
};

export const getTasksPerDay = async () => {
  try {
    const db = await getDatabase();
    const completed = {};

    db.tasks
      .filter((task) => task.completed === 1)
      .forEach((task) => {
        const date = task.dueDate;
        completed[date] = (completed[date] || 0) + 1;
      });

    return Object.entries(completed)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 7);
  } catch (error) {
    console.log('Error fetching tasks per day:', error);
    return [];
  }
};

// Profile functions
export const getUserProfile = async () => {
  try {
    const db = await getDatabase();
    const profile = await AsyncStorage.getItem('user_profile');
    if (profile) {
      return JSON.parse(profile);
    }
    return { username: 'User', profileImage: null };
  } catch (error) {
    console.log('Error getting user profile:', error);
    return { username: 'User', profileImage: null };
  }
};

export const saveProfileImage = async (imageUri) => {
  try {
    const profile = await getUserProfile();
    profile.profileImage = imageUri;
    await AsyncStorage.setItem('user_profile', JSON.stringify(profile));
    return true;
  } catch (error) {
    console.log('Error saving profile image:', error);
    return false;
  }
};

export default {
  initDatabase,
  verifyUser,
  updatePassword,
  addTask,
  getAllTasks,
  getTasksByCategory,
  getTaskStats,
  markTaskComplete,
  deleteTask,
  getTasksPerDay,
};
