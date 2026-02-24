import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FavoriteOffer, Application } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class UserDataService {
    private readonly http = inject(HttpClient);
    private readonly favoritesUrl = `${environment.api.baseUrl}${environment.api.endpoints.favorites}`;
    private readonly applicationsUrl = `${environment.api.baseUrl}${environment.api.endpoints.applications}`;

    getFavorites(userId: number): Observable<FavoriteOffer[]> {
        const params = new HttpParams().set('userId', userId.toString());
        return this.http.get<FavoriteOffer[]>(this.favoritesUrl, { params });
    }

    addFavorite(favorite: FavoriteOffer): Observable<FavoriteOffer> {
        return this.http.post<FavoriteOffer>(this.favoritesUrl, favorite);
    }

    removeFavorite(favoriteId: number): Observable<void> {
        return this.http.delete<void>(`${this.favoritesUrl}/${favoriteId}`);
    }

    getApplications(userId: number): Observable<Application[]> {
        const params = new HttpParams().set('userId', userId.toString());
        return this.http.get<Application[]>(this.applicationsUrl, { params });
    }

    addApplication(application: Application): Observable<Application> {
        return this.http.post<Application>(this.applicationsUrl, application);
    }

    updateApplication(application: Application): Observable<Application> {
        if (!application.id) {
            throw new Error('Application ID is required for update operation');
        }
        return this.http.put<Application>(`${this.applicationsUrl}/${application.id}`, application);
    }

    removeApplication(applicationId: number): Observable<void> {
        return this.http.delete<void>(`${this.applicationsUrl}/${applicationId}`);
    }
}
