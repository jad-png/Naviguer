import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Application } from '../models/application.model';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ApplicationService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl =  `${environment.api.baseUrl}${environment.api.endpoints.applications}`;

    trackApplication(app: Application): Observable<Application> {
        return this.http.post<Application>(this.apiUrl, app);
    }

    getUserApplications(userId: string | number): Observable<Application[]> {
        const params = new HttpParams().set('userId', userId.toString());
        return this.http.get<Application[]>(this.apiUrl, { params });
    }

    updateApplication(id: string, updates: Partial<Application>): Observable<Application> {
        return this.http.patch<Application>(`${this.apiUrl}/${id}`, updates);
    }

    deleteApplication(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
