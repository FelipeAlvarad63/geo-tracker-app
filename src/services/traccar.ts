import axios from "axios";
import { User } from '../types';

const BASE = 'https://demo.traccar.org/api';

export async function traccarLogin(email: string, password: string): Promise<{ user?: User; error?: string }> {
    try {
        const res = await axios.post(
            `${BASE}/session`,
            { email, password },
            {
                withCredentials: true,
                timeout: 8000,
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }
        );

        const data = res.data || {};
        const user: User = {
            id: String(data.id || data.userId || ''),
            email: data.email || '',
            name: data.name || '',
        };

        return { user };
    } catch (err: any) {
        const msg = err?.response?.data || err?.message || 'Login error';
        return { error: typeof msg === 'string' ? msg : JSON.stringify(msg) };
    }
}

export default traccarLogin;

