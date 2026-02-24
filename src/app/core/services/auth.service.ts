import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap, map, catchError, of } from 'rxjs';
import { User, LoginRequest, LoginResponse, RegisterRequest, RegisterResponse, USER_STORAGE_KEY, isUser } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = `${environment.api.baseUrl}${environment.api.endpoints.users}`;

    private readonly currentUserSignal = signal<User | null>(this.getUserFromStorage());
    readonly currentUser = this.currentUserSignal.asReadonly();

    private getUserFromStorage(): User | null {
        const userJson = localStorage.getItem(USER_STORAGE_KEY) || sessionStorage.getItem(USER_STORAGE_KEY);
        if (!userJson) {
            return null;
        }

        try {
            const parsed: unknown = JSON.parse(userJson);
            return isUser(parsed) ? parsed : null;
        } catch {
            return null;
        }
    }

    register(request: RegisterRequest): Observable<User> {
        const user: Omit<User, 'id'> = {
            email: request.email,
            password: request.password,
            firstName: request.firstName,
            lastName: request.lastName
        };
        return this.http.post<User>(this.apiUrl, user).pipe(
            tap((registeredUser: User) => {
                this.storeUser(registeredUser, false);
            })
        );
    }

    login(email: string, password: string, rememberMe: boolean = false): Observable<boolean> {
        const params = new HttpParams().set('email', email);
        
        return this.http.get<User[]>(this.apiUrl, { params }).pipe(
            map((users: User[]) => {
                const user = users.find((u: User) => u.password === password);
                if (user) {
                    const { password: _, ...userWithoutPassword } = user;
                    this.storeUser(userWithoutPassword as User, rememberMe);
                    return true;
                }
                return false;
            }),
            catchError(() => of(false))
        );
    }

    logout(): void {
        localStorage.removeItem(USER_STORAGE_KEY);
        sessionStorage.removeItem(USER_STORAGE_KEY);
        this.currentUserSignal.set(null);
    }

    updateProfile(user: User): Observable<User> {
        const { password: _, ...userToUpdate } = user;
        return this.http.patch<User>(`${this.apiUrl}/${user.id}`, userToUpdate).pipe(
            tap((updatedUser: User) => {
                this.storeUser(updatedUser, this.isRemembered());
                this.currentUserSignal.set(updatedUser);
            })
        );
    }

    deleteAccount(userId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${userId}`).pipe(
            tap(() => this.logout())
        );
    }

    isAuthenticated(): boolean {
        return this.currentUser() !== null;
    }

    private storeUser(user: User, rememberMe: boolean): void {
        const { password: _, ...userWithoutPassword } = user;
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem(USER_STORAGE_KEY, JSON.stringify(userWithoutPassword));
        this.currentUserSignal.set(userWithoutPassword as User);
    }

    private isRemembered(): boolean {
        return localStorage.getItem(USER_STORAGE_KEY) !== null;
    }
}
