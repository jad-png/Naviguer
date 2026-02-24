import { User } from "./user.interface";

export interface AuthState {
    currentUser: User | null;
    isAuthenticated: boolean;
}
