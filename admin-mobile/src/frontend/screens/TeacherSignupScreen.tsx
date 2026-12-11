import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useAdminAuth } from '../../backend/hooks/useAdminAuth';
import Colors from '../../frontend/constants/colors';

export const TeacherSignupScreen = () => {
  const { signup, error, loading } = useAdminAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [schoolName, setSchoolName] = useState('');

  const handleSignup = async () => {
    try {
      // Minimal payload; backend tolerates missing optional fields.
      await signup({
        name,
        email,
        password,
        schoolName,
        // Provide dummy values for required optional fields.
        district: 'Vizag',
        phone: '',
        mandal: '',
        address: '',
      } as any);
    } catch (e: any) {
      Alert.alert('Signup failed', e?.message || 'Unknown error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Teacher Signup</Text>
      <Text style={styles.subtitle}>Create your teacher account</Text>
      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="teacher@vidya.test"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="••••••••"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      <TextInput
        placeholder="School name"
        value={schoolName}
        onChangeText={setSchoolName}
        style={styles.input}
      />
      <Pressable style={styles.button} onPress={handleSignup} disabled={loading}>
        {loading ? 'Creating…' : 'Sign Up'}
      </Pressable>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    color: Colors.primary,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  error: {
    color: 'red',
    marginTop: 8,
    fontSize: 12,
  },
});
