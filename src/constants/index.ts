// src/constants/index.ts
export const API_CONFIG = {
    BASE_URL: 'http://localhost:5005',
    AUTH_ENDPOINT: '/authenticate',
    DEFAULT_SYSTEM_ID: 1,
    HEADERS: {
        ACCEPT: '*/*',
        CONTENT_TYPE: 'application/json'
    }
} as const;

export const STORAGE_KEYS = {
    AUTH_TOKEN: 'auth_token'
} as const;