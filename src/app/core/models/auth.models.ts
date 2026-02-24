export interface User {
    id: number;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

export interface LoginRequest {
    email: string;
    password: string;
    rememberMe: boolean;
}

export interface LoginResponse {
    success: boolean;
    user?: User;
    error?: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

export interface RegisterResponse {
    success: boolean;
    user?: User;
    error?: string;
}

export interface AuthState {
    currentUser: User | null;
    isAuthenticated: boolean;
}

export function isUser(value: unknown): value is User {
    return (
        typeof value === 'object' &&
        value !== null &&
        'id' in (value as object) &&
        'email' in (value as object) &&
        'firstName' in (value as object) &&
        'lastName' in (value as object)
    );
}

export const USER_STORAGE_KEY = 'currentUser' as const;
