import React, { useState, useContext } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }: any) {
  const { signIn, loading } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmit = async () => {
    setError('');
    if (!email || !password) return setError('Ingresa email y contraseña');
    try {
      await signIn(email, password);
      // signIn resolverá el estado y RootNavigator navegará al stack de la app
    } catch (e: any) {
      setError(e.message || 'Login fallido');
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}
      <Button title={loading ? 'Ingresando...' : 'Ingresar'} onPress={onSubmit} disabled={loading} />
    </View>
  );
}