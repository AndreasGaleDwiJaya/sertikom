// Utility functions untuk aplikasi

export const formatDate = (date) => {
  if (!date) return '';
  if (typeof date === 'string') {
    return new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

export const getDayName = (dateString) => {
  const date = new Date(dateString);
  const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  return days[date.getDay()];
};

export const isToday = (dateString) => {
  const today = new Date();
  const date = new Date(dateString);
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

export const isPast = (dateString) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateString);
  return date < today;
};

export const getDaysUntil = (dateString) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateString);
  const diffTime = date - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const getMonthStats = (tasks) => {
  const stats = {};
  tasks.forEach((task) => {
    const date = new Date(task.dueDate);
    const month = date.toISOString().split('T')[0].substring(0, 7);
    if (!stats[month]) {
      stats[month] = { total: 0, completed: 0 };
    }
    stats[month].total++;
    if (task.completed) {
      stats[month].completed++;
    }
  });
  return stats;
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const truncateText = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length > maxLength) {
    return text.substring(0, maxLength) + '...';
  }
  return text;
};

export const getStatusColor = (completed) => {
  return completed ? '#4caf50' : '#f44336';
};

export const getCategoryColor = (category) => {
  return category === 'penting' ? '#f44336' : '#4caf50';
};
