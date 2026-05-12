import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getTaskStats, getTasksPerDay, getUserProfile } from '../database/db';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [stats, setStats] = useState({ completed: 0, incomplete: 0, total: 0 });
  const [chartData, setChartData] = useState([]);
  const [profileImage, setProfileImage] = useState(null);
  const [userName, setUserName] = useState('User');

  // Refresh stats and chart when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      refreshStats();
      refreshChartData();
      loadProfile();
    }, [])
  );

  const loadProfile = async () => {
    const profile = await getUserProfile();
    if (profile) {
      setProfileImage(profile.profileImage);
      setUserName(profile.username || 'User');
    }
  };

  const refreshStats = async () => {
    const taskStats = await getTaskStats();
    setStats(taskStats);
  };

  const refreshChartData = async () => {
    const data = await getTasksPerDay();
    setChartData(data);
  };

  const getDayName = (dateString) => {
    const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const date = new Date(dateString);
    return days[date.getDay()];
  };

  const getChartBars = () => {
    // Get last 7 days starting from today
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const count = chartData.find(d => d.date === dateStr)?.count || 0;
      days.push({
        date: dateStr,
        dayName: getDayName(dateStr),
        count: count
      });
    }

    // Find max count for scaling (minimum 3 so bars aren't too small)
    const maxCount = Math.max(...days.map(d => d.count), 3);

    return days.map((day, idx) => {
      const heightPercent = (day.count / maxCount) * 100;
      return (
        <View key={idx} style={styles.chartBar}>
          <View style={[styles.bar, { height: `${heightPercent}%` }]} />
          <Text style={styles.barLabel}>{day.dayName}</Text>
          <Text style={styles.barCount}>{day.count}</Text>
        </View>
      );
    });
  };

  const StatCard = ({ label, value, color }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 15) }]}>
        <View style={styles.headerContent}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>Halo, {userName}! 👋</Text>
            <Text style={styles.date}>
              {new Date().toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </View>
          <TouchableOpacity 
            style={styles.profileImageContainer}
            onPress={() => navigation.navigate('Settings')}
          >
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.profileImage} />
            ) : (
              <View style={styles.profileImagePlaceholder}>
                <MaterialIcons name="person" size={32} color="#fff" />
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats Section */}
      <View style={styles.statsSection}>
        <StatCard
          label="TUGAS SELESAI"
          value={stats.completed}
          color="#4caf50"
        />
        <StatCard
          label="BELUM SELESAI"
          value={stats.incomplete}
          color="#f44336"
        />
      </View>

      {/* Chart Section */}
      <View style={styles.chartSection}>
        <Text style={styles.chartTitle}>TUGAS SELESAI / HARI [BONUS]</Text>
        <View style={styles.chartContainer}>
          {getChartBars()}
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('AddImportant')}
          >
            <View style={[styles.buttonIcon, { backgroundColor: '#e53935' }]}>
              <Text style={{ color: '#fff', fontSize: 24, fontWeight: 'bold' }}>!</Text>
            </View>
            <Text style={styles.buttonLabel}>Tambah Tugas Penting</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('AddRegular')}
          >
            <View style={[styles.buttonIcon, { backgroundColor: '#43a047' }]}>
              <MaterialIcons name="add" size={32} color="#fff" />
            </View>
            <Text style={styles.buttonLabel}>Tambah Tugas Biasa</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('TaskList')}
          >
            <View style={[styles.buttonIcon, { backgroundColor: '#1e88e5' }]}>
              <MaterialIcons name="list" size={32} color="#fff" />
            </View>
            <Text style={styles.buttonLabel}>Daftar Tugas</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <View style={[styles.buttonIcon, { backgroundColor: '#616161' }]}>
              <MaterialIcons name="settings" size={32} color="#fff" />
            </View>
            <Text style={styles.buttonLabel}>Pengaturan</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#4a9b7f',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  date: {
    fontSize: 12,
    color: '#e0f0ed',
  },
  profileImageContainer: {
    marginLeft: 15,
  },
  profileImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#fff',
  },
  profileImagePlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
    gap: 15,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderLeftWidth: 4,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 8,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  chartSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#fafafa',
  },
  chartTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#999',
    marginBottom: 15,
    letterSpacing: 0.5,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 200,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 30,
  },
  chartBar: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-end',
    paddingHorizontal: 4,
  },
  bar: {
    width: 20,
    backgroundColor: '#4a9b7f',
    borderRadius: 6,
    minHeight: 4,
  },
  barLabel: {
    fontSize: 10,
    color: '#999',
    fontWeight: '500',
    marginTop: 8,
  },
  barCount: {
    fontSize: 9,
    color: '#4a9b7f',
    fontWeight: 'bold',
    marginTop: 2,
  },
  buttonsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 60,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 15,
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fafafa',
    paddingVertical: 20,
    borderRadius: 8,
  },
  buttonIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});

export default HomeScreen;
