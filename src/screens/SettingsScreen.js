import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import { Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { updatePassword, getUserProfile, saveProfileImage } from '../database/db';

const SettingsScreen = ({ navigation, username, setIsLoggedIn }) => {
  const insets = useSafeAreaInsets();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  React.useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const profile = await getUserProfile();
    if (profile && profile.profileImage) {
      setProfileImage(profile.profileImage);
    }
  };

  const pickImageFromGallery = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Kami memerlukan akses ke galeri foto');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (!result.canceled) {
        const imageUri = result.assets[0].uri;
        await saveProfileImage(imageUri);
        setProfileImage(imageUri);
        Alert.alert('Berhasil', 'Foto profil berhasil diubah');
      }
    } catch (error) {
      Alert.alert('Error', 'Gagal memilih foto');
      console.log('Image picker error:', error);
    }
  };

  const handleSetProfileImage = async () => {
    Alert.alert(
      'Ubah Foto Profil',
      'Pilih sumber foto:',
      [
        {
          text: '📱 Pilih dari Galeri',
          onPress: pickImageFromGallery
        },
        {
          text: '🎨 Pilih Avatar',
          onPress: showAvatarOptions
        },
        {
          text: 'Batal',
          onPress: () => {}
        }
      ]
    );
  };

  const showAvatarOptions = () => {
    const avatarColors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
      '#F7DC6F', '#BB8FCE', '#85C1E2'
    ];

    const colorOptions = avatarColors.map((color, idx) => ({
      text: `Avatar ${idx + 1}`,
      onPress: async () => {
        const svgUri = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='${color.replace('#', '%23')}'/%3E%3Ccircle cx='50' cy='35' r='15' fill='white'/%3E%3Cpath d='M30 70 Q50 60 70 70' stroke='white' stroke-width='8' fill='none'/%3E%3C/svg%3E`;
        await saveProfileImage(svgUri);
        setProfileImage(svgUri);
        Alert.alert('Berhasil', 'Avatar berhasil diubah');
      }
    }));

    colorOptions.push({
      text: 'Batal',
      onPress: () => {}
    });

    Alert.alert('Pilih Avatar', 'Pilih salah satu:', colorOptions);
  };

  const handleChangePassword = async () => {
    if (!currentPassword.trim()) {
      Alert.alert('Error', 'Password saat ini harus diisi');
      return;
    }

    if (!newPassword.trim()) {
      Alert.alert('Error', 'Password baru harus diisi');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Password baru tidak sesuai');
      return;
    }

    if (newPassword.length < 3) {
      Alert.alert('Error', 'Password baru minimal 3 karakter');
      return;
    }

    setLoading(true);
    try {
      const success = await updatePassword(username, currentPassword, newPassword);

      if (success) {
        Alert.alert('Berhasil', 'Password telah diubah', [
          {
            text: 'OK',
            onPress: () => {
              setCurrentPassword('');
              setNewPassword('');
              setConfirmPassword('');
            },
          },
        ]);
      } else {
        Alert.alert('Error', 'Password saat ini salah');
      }
    } catch (error) {
      Alert.alert('Error', 'Terjadi kesalahan saat mengubah password');
      console.log('Change password error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Apakah Anda yakin ingin logout?', [
      { text: 'Batal', onPress: () => {} },
      {
        text: 'Logout',
        onPress: () => setIsLoggedIn(false),
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView>
        {/* Header */}
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) }]}>
          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Pengaturan</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Profile Picture Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>PROFIL FOTO</Text>
            <View style={styles.profileContainer}>
              {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.profileLargeImage} />
              ) : (
                <View style={styles.profilePlaceholder}>
                  <MaterialIcons name="person" size={48} color="#4a9b7f" />
                </View>
              )}
              <TouchableOpacity 
                style={styles.changeAvatarButton}
                onPress={handleSetProfileImage}
              >
                <MaterialIcons name="edit" size={20} color="#fff" />
                <Text style={styles.changeAvatarText}>Pilih Avatar</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Change Password Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>GANTI PASSWORD</Text>

            {/* Current Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>PASSWORD SAAT INI</Text>
              <TextInput
                style={styles.input}
                placeholder="••••"
                value={currentPassword}
                onChangeText={setCurrentPassword}
                secureTextEntry
                placeholderTextColor="#bbb"
              />
            </View>

            {/* New Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>PASSWORD BARU</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry
                placeholderTextColor="#bbb"
              />
            </View>

            {/* Confirm Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>KONFIRMASI PASSWORD</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                placeholderTextColor="#bbb"
              />
            </View>

            {/* Save Button */}
            <TouchableOpacity
              style={[styles.saveButton, loading && styles.saveButtonDisabled]}
              onPress={handleChangePassword}
              disabled={loading}
            >
              <Text style={styles.saveButtonText}>
                {loading ? 'MENYIMPAN...' : 'SIMPAN PASSWORD'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Developer Info Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>DEVELOPER</Text>

            <View style={styles.developerCard}>
              <View style={styles.developerAvatar}>
                <MaterialIcons name="person" size={40} color="#fff" />
              </View>

              <View style={styles.developerInfo}>
                <Text style={styles.developerName}>[Nama Mahasiswa]</Text>
                <Text style={styles.developerNIM}>NIM: [XXXX-XXX-XXX]</Text>
                <Text style={styles.developerRole}>DEVELOPER APLIKASI</Text>
              </View>
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <MaterialIcons name="logout" size={20} color="#f44336" />
            <Text style={styles.logoutButtonText}>LOGOUT</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    marginBottom: 15,
    letterSpacing: 0.5,
  },
  profileContainer: {
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
    borderRadius: 12,
  },
  profileLargeImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  profilePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  changeAvatarButton: {
    flexDirection: 'row',
    backgroundColor: '#4a9b7f',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    gap: 8,
  },
  changeAvatarText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    backgroundColor: '#fafafa',
    color: '#333',
  },
  saveButton: {
    backgroundColor: '#4a9b7f',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  developerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  developerAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4a9b7f',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  developerInfo: {
    flex: 1,
  },
  developerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  developerNIM: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  developerRole: {
    fontSize: 11,
    fontWeight: '600',
    color: '#4a9b7f',
    letterSpacing: 0.5,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#f44336',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  logoutButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#f44336',
    marginLeft: 8,
    letterSpacing: 0.5,
  },
});

export default SettingsScreen;
