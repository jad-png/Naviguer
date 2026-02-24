import { User } from './user.interface';

export interface LoginResponse {
    success: boolean;
    user?: User;
    error?: string;
}
