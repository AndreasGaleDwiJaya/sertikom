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
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { verifyUser } from '../database/db';

const LoginScreen = ({ navigation, setIsLoggedIn, setUsername }) => {
  const [username, setUsernameLocal] = useState('user');
  const [password, setPassword] = useState('user');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Username dan password harus diisi');
      return;
    }

    setLoading(true);
    try {
      const isValid = await verifyUser(username, password);
      if (isValid) {
        setUsername(username);
        setIsLoggedIn(true);
      } else {
        Alert.alert('Error', 'Username atau password salah');
      }
    } catch (error) {
      Alert.alert('Error', 'Terjadi kesalahan saat login');
      console.log('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <MaterialIcons name="checklist" size={80} color="#4a9b7f" />
          </View>

          {/* App Name */}
          <View style={styles.titleContainer}>
            <View style={styles.title}>
              <MaterialIcons name="done" size={24} color="#ffffff" />
            </View>
            <Text style={styles.appName}>Agenda Nusantara</Text>
            <Text style={styles.subtitle}>Kelola tugasmu, raih harimu</Text>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Username Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>USERNAME</Text>
              <TextInput
                style={styles.input}
                placeholder="user"
                value={username}
                onChangeText={setUsernameLocal}
                placeholderTextColor="#bbb"
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>PASSWORD</Text>
              <TextInput
                style={styles.input}
                placeholder="••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholderTextColor="#bbb"
              />
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginButton, loading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.loginButtonText}>
                {loading ? 'MEMPROSES...' : 'LOGIN'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const Text = (props) => {
  return <View {...props} />;
};

// Fix: Import Text properly
import { Text as RNText } from 'react-native';

const LoginScreen2 = ({ navigation, setIsLoggedIn, setUsername }) => {
  const [usernameLocal, setUsernameLocal] = useState('user');
  const [password, setPassword] = useState('user');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!usernameLocal.trim() || !password.trim()) {
      Alert.alert('Error', 'Username dan password harus diisi');
      return;
    }

    setLoading(true);
    try {
      const isValid = await verifyUser(usernameLocal, password);
      if (isValid) {
        setUsername(usernameLocal);
        setIsLoggedIn(true);
      } else {
        Alert.alert('Error', 'Username atau password salah');
      }
    } catch (error) {
      Alert.alert('Error', 'Terjadi kesalahan saat login');
      console.log('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <MaterialIcons name="checklist" size={80} color="#4a9b7f" />
          </View>

          {/* App Name */}
          <View style={styles.titleContainer}>
            <View style={styles.titleIcon}>
              <MaterialIcons name="done" size={24} color="#ffffff" />
            </View>
            <RNText style={styles.appName}>Agenda Nusantara</RNText>
            <RNText style={styles.subtitle}>Kelola tugasmu, raih harimu</RNText>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Username Input */}
            <View style={styles.inputGroup}>
              <RNText style={styles.label}>USERNAME</RNText>
              <TextInput
                style={styles.input}
                placeholder="user"
                value={usernameLocal}
                onChangeText={setUsernameLocal}
                placeholderTextColor="#bbb"
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <RNText style={styles.label}>PASSWORD</RNText>
              <TextInput
                style={styles.input}
                placeholder="••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholderTextColor="#bbb"
              />
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginButton, loading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={loading}
            >
              <RNText style={styles.loginButtonText}>
                {loading ? 'MEMPROSES...' : 'LOGIN'}
              </RNText>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  logoContainer: {
    marginBottom: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  titleIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#4a9b7f',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
  },
  formContainer: {
    width: '100%',
    maxWidth: 300,
  },
  inputGroup: {
    marginBottom: 20,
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
    backgroundColor: '#fff',
    color: '#333',
  },
  loginButton: {
    backgroundColor: '#4a9b7f',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default LoginScreen2;
