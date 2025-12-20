// User auth
export interface User {
    id: string;
    email: string;
    name: string;
}

// GPS device
export interface Device {
    id: number;
    name: string;
    uniqueId: string;
    status: 'online' | 'offline' | 'unknown';
    lastUpdate: string;
}

// Location device
export interface Location {
    id: number;
    deviceId: number;
    latitude: number;
    longitude: number;
}

export interface WeatherInfo {
    temperature: number;
    description: string;
    humidity: number;
    windSpeed: number;
    icon: string;
}

export interface TraccarSession {
    id: string;
    email: string;
    name: string;
}