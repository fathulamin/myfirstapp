import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';

const USERS = [{ userId: 'afafisal', password: '1234' }];

export default function LoginScreen() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    const match = USERS.some(
      (user) => user.userId === userId.trim() && user.password === password
    );

    if (!match) {
      setError('Invalid user ID or password.');
      return;
    }

    setError('');
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Tealive Login</Text>
        <Text style={styles.subtitle}>Welcome back, brew something good.</Text>

        <View style={styles.field}>
          <Text style={styles.label}>User ID</Text>
          <TextInput
            value={userId}
            onChangeText={setUserId}
            placeholder="Enter your user ID"
            placeholderTextColor="#9BA39B"
            style={styles.input}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor="#9BA39B"
            style={styles.input}
            secureTextEntry
          />
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Sign in</Text>
        </Pressable>

        <Text style={styles.helper}>User ID: afafisal • Password: 1234</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F1E8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFF9F0',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E7E1D4',
    shadowColor: '#C6BDA8',
    shadowOpacity: 0.22,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  title: {
    fontSize: 26,
    fontFamily: 'SpaceMono',
    color: '#0F3D2E',
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 18,
    fontSize: 12,
    color: '#6F786F',
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    color: '#0F3D2E',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E1D4',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F3D2E',
  },
  error: {
    color: '#B2412D',
    fontSize: 12,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#0F3D2E',
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonText: {
    color: '#F4F1E8',
    fontSize: 14,
    fontFamily: 'SpaceMono',
  },
  helper: {
    marginTop: 16,
    fontSize: 11,
    color: '#9BA39B',
    textAlign: 'center',
  },
});
