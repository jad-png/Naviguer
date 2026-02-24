import { User } from './user.interface';

export interface RegisterResponse {
    success: boolean;
    user?: User;
    error?: string;
}
