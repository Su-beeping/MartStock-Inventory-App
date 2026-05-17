import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
  Alert, ActivityIndicator
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      return Alert.alert('Error', 'Please enter username and password');
    }

    setLoading(true);
    // Simulate login — replace with real API call later
    setTimeout(() => {
      setLoading(false);
      if (username === 'admin' && password === '1234') {
        router.replace('/(tabs)');
      } else {
        Alert.alert('Login Failed', 'Invalid username or password');
      }
    }, 1200);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Logo / Branding */}
      <View style={styles.logoArea}>
        <View style={styles.logoCircle}>
          <Ionicons name="storefront-outline" size={40} color="#00d4ff" />
        </View>
        <Text style={styles.appName}>MartStock</Text>
        <Text style={styles.tagline}>Smart Inventory Management</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Welcome Back</Text>
        <Text style={styles.cardSubtitle}>Sign in to your account</Text>

        {/* Username */}
        <View style={styles.fieldLabel}>
          <Ionicons name="person-outline" size={14} color="#5a6a7a" />
          <Text style={styles.labelText}>Username</Text>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          placeholderTextColor="#3a4a5a"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        {/* Password */}
        <View style={styles.fieldLabel}>
          <Ionicons name="lock-closed-outline" size={14} color="#5a6a7a" />
          <Text style={styles.labelText}>Password</Text>
        </View>
        <View style={styles.passRow}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Enter password"
            placeholderTextColor="#3a4a5a"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
          />
          <TouchableOpacity
            style={styles.eyeBtn}
            onPress={() => setShowPass(!showPass)}
          >
            <Ionicons
              name={showPass ? 'eye-outline' : 'eye-off-outline'}
              size={18}
              color="#5a6a7a"
            />
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.loginBtn, loading && { opacity: 0.7 }]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="log-in-outline" size={18} color="#fff" />
              <Text style={styles.loginBtnText}>Sign In</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Hint */}
        <Text style={styles.hint}>Demo: username <Text style={{ color: '#00d4ff' }}>admin</Text> · password <Text style={{ color: '#00d4ff' }}>1234</Text></Text>
      </View>

      <Text style={styles.footer}>MartStock · MAD Semester Project 2026</Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#0f1923',
    justifyContent: 'center', paddingHorizontal: 24,
  },
  logoArea: { alignItems: 'center', marginBottom: 32 },
  logoCircle: {
    width: 80, height: 80, borderRadius: 24,
    backgroundColor: '#00d4ff22', justifyContent: 'center',
    alignItems: 'center', marginBottom: 12,
    borderWidth: 1, borderColor: '#00d4ff44',
  },
  appName: { color: '#ffffff', fontSize: 28, fontWeight: '700' },
  tagline: { color: '#5a6a7a', fontSize: 13, marginTop: 4 },
  card: {
    backgroundColor: '#1a2332', borderRadius: 20,
    padding: 24, borderWidth: 1, borderColor: '#2a3a4a',
  },
  cardTitle: { color: '#ffffff', fontSize: 20, fontWeight: '700' },
  cardSubtitle: { color: '#5a6a7a', fontSize: 13, marginTop: 4, marginBottom: 24 },
  fieldLabel: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  labelText: { color: '#5a6a7a', fontSize: 12 },
  input: {
    backgroundColor: '#0f1923', borderRadius: 10, padding: 12,
    borderWidth: 1, borderColor: '#2a3a4a', color: '#ffffff',
    fontSize: 14, marginBottom: 16,
  },
  passRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  eyeBtn: {
    backgroundColor: '#0f1923', padding: 12, borderRadius: 10,
    borderWidth: 1, borderColor: '#2a3a4a', marginBottom: 16,
  },
  loginBtn: {
    backgroundColor: '#00d4ff', borderRadius: 12, padding: 14,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8,
    marginTop: 4,
  },
  loginBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  hint: { color: '#3a4a5a', fontSize: 12, textAlign: 'center', marginTop: 16 },
  footer: { color: '#2a3a4a', fontSize: 11, textAlign: 'center', marginTop: 32 },
});
