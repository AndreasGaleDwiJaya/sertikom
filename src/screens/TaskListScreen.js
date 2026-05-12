import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getAllTasks, markTaskComplete, deleteTask } from '../database/db';

const TaskListScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      loadTasks();
    }, [])
  );

  const loadTasks = async () => {
    setLoading(true);
    try {
      const allTasks = await getAllTasks();
      setTasks(allTasks);
    } catch (error) {
      Alert.alert('Error', 'Gagal memuat daftar tugas');
      console.log('Load tasks error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (id, currentStatus) => {
    try {
      await markTaskComplete(id, !currentStatus);
      loadTasks();
    } catch (error) {
      Alert.alert('Error', 'Gagal mengubah status tugas');
      console.log('Toggle complete error:', error);
    }
  };

  const handleDeleteTask = (id) => {
    Alert.alert('Hapus Tugas', 'Apakah Anda yakin ingin menghapus tugas ini?', [
      { text: 'Batal', onPress: () => {} },
      {
        text: 'Hapus',
        onPress: async () => {
          try {
            await deleteTask(id);
            loadTasks();
          } catch (error) {
            Alert.alert('Error', 'Gagal menghapus tugas');
            console.log('Delete task error:', error);
          }
        },
      },
    ]);
  };

  const TaskItem = ({ item }) => {
    const isImportant = item.category === 'penting';
    const arrowColor = isImportant ? '#f44336' : '#4caf50';

    return (
      <TouchableOpacity
        style={[styles.taskItem, item.completed && styles.completedTask]}
        onLongPress={() => handleDeleteTask(item.id)}
      >
        <View style={styles.taskContent}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => handleToggleComplete(item.id, item.completed)}
          >
            {item.completed ? (
              <MaterialIcons name="check-box" size={24} color="#4caf50" />
            ) : (
              <MaterialIcons
                name="check-box-outline-blank"
                size={24}
                color="#ccc"
              />
            )}
          </TouchableOpacity>

          <View style={styles.taskInfo}>
            <Text
              style={[
                styles.taskTitle,
                item.completed && styles.completedText,
              ]}
            >
              {item.title}
            </Text>
            <Text style={styles.taskDate}>
              {new Date(item.dueDate).toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              })}{' '}
              · {isImportant ? 'Penting' : 'Biasa'}
            </Text>
          </View>
        </View>

        <MaterialIcons name="arrow-forward-ios" size={20} color={arrowColor} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) }]}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <MaterialIcons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daftar Tugas</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Task List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Memuat tugas...</Text>
        </View>
      ) : tasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialIcons name="assignment" size={48} color="#ccc" />
          <Text style={styles.emptyText}>Belum ada tugas</Text>
          <Text style={styles.emptySubtext}>
            Buat tugas baru dengan tombol di halaman Beranda
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <TaskItem item={item} />}
          contentContainerStyle={styles.listContent}
          scrollEnabled={true}
        />
      )}

      {/* Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>Tekan lama untuk hapus tugas</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#4a9b7f',
    paddingHorizontal: 20,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: '#999',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4a9b7f',
  },
  completedTask: {
    opacity: 0.6,
    borderLeftColor: '#4caf50',
  },
  taskContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    marginRight: 12,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  taskDate: {
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 12,
    color: '#ccc',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  infoContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  infoText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});

export default TaskListScreen;
