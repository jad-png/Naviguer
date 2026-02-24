import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import {
    Job,
    JobResponse
} from '../models';

@Injectable({
    providedIn: 'root'
})
export class JobService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = environment.museApiUrl;

    searchJobs(keyword: string = '', location: string = '', page: number = 1): Observable<JobResponse> {
        const httpParams = new HttpParams()
            .set('page', page.toString())
            .set('descending', 'true')
            .set('results_per_page', '10');

        return this.http.get<JobResponse>(this.apiUrl, { params: httpParams }).pipe(
            map(response => {
                let results = this.applyFilters([...response.results], keyword, location);
                results = this.sortByDate(results);

                return {
                    ...response,
                    results
                };
            })
        );
    }

    private applyFilters(jobs: Job[], keyword: string, location: string): Job[] {
        let filteredJobs = jobs;
        
        
        if (keyword && keyword.trim()) {
            const searchTerm = keyword.toLowerCase().trim();
            filteredJobs = filteredJobs.filter(job =>
                job.name.toLowerCase().includes(searchTerm)
            );
        }
        
        
        if (location && location.trim()) {
            const searchLocation = location.toLowerCase().trim();
            filteredJobs = filteredJobs.filter(job =>
                job.locations.some(loc =>
                    loc.name.toLowerCase().includes(searchLocation)
                )
            );
        }

        return filteredJobs;
    }

    private sortByDate(jobs: Job[]): Job[] {
        return jobs.sort((a, b) =>
            new Date(b.publication_date).getTime() - new Date(a.publication_date).getTime()
        );
    }
}