import { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/index';
import { traccarLogin } from '../services/traccar';

type AuthContextType = {
    user: User | null;
    loading: boolean;
    signIn: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: false,
    signIn: async () => { },
    signOut: async () => { },
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const restore = async () => {
            try {
                const raw = await AsyncStorage.getItem('@geo:user');
                if (raw) setUser(JSON.parse(raw));
            } catch (err) {
                console.warn('Auth restore err', err);
            } finally {
                setLoading(false);
            }
        };
        restore();
    }, []);

    const signIn = async (email: string, password: string) => {
        setLoading(true);
        try {
            const resp = await traccarLogin(email, password);
            if (resp.user) {
                setUser(resp.user);
                await AsyncStorage.setItem('@geo:user', JSON.stringify(resp.user));
            } else {
                throw new Error(resp.error || 'Login failed');
            }
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        setUser(null);
        await AsyncStorage.removeItem('@geo:user');
    };

    return (
        <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;