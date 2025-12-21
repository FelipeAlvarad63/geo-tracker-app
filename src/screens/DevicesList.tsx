import React, { useState, useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function DevicesListScreen() {
    const { signOut, loading } = useContext(AuthContext);
    const [error, setError] = useState('');

    const onSignOut = async () => {
        setError('');
        try {
            await signOut();
        } catch (e: any) {
            setError(e.message || 'Logout fallido');
        }
    };

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>DevicesList (a implementar)</Text>
            <Button title={loading ? 'Saliendo...' : 'Cerrar sesión'} onPress={onSignOut} disabled={loading} />
        </View>
    );
}