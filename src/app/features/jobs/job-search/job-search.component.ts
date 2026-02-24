import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { JobService } from '../../../core/services/job.service';
import { Job, FavoriteOffer } from '../../../core/models';
import { AuthService } from '../../../core/services/auth.service';
import { Store } from '@ngrx/store';
import * as FavoritesActions from '../../../store/favorites/favorites.actions';
import { JobCardComponent } from '../../../shared/components/job-card/job-card.component';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-job-search',
  standalone: true,
  imports: [DatePipe, ReactiveFormsModule, JobCardComponent],
  templateUrl: './job-search.component.html',
  styleUrl: './job-search.component.css'
})
export class JobSearchComponent {
  private readonly fb = inject(FormBuilder);
  private readonly jobService = inject(JobService);
  private readonly store = inject(Store);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toastService = inject(ToastService);
  readonly authService = inject(AuthService);

  readonly searchForm = this.fb.group({
    keywords: [''],
    location: ['']
  });
  
  readonly jobs = signal<Job[]>([]);
  readonly isLoading = signal(false);
  readonly hasSearched = signal(false);
  readonly errorMessage = signal('');
  readonly currentPage = signal(1);
  readonly pageCount = signal(0);
  onSearch(page: number = 1): void {
    const { keywords, location } = this.searchForm.getRawValue();
    const keywordTerm = keywords || '';
    const locationTerm = location || '';

    this.isLoading.set(true);
    this.errorMessage.set('');
    this.currentPage.set(page);

    this.jobService.searchJobs(keywordTerm, locationTerm, page)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.jobs.set(response.results);
          this.pageCount.set(response.page_count);
          this.isLoading.set(false);
          this.hasSearched.set(true);
        },
        error: () => {
          this.isLoading.set(false);
          this.hasSearched.set(true);
          this.toastService.error('Failed to load jobs');
        }
      });
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.pageCount()) {
      this.onSearch(page);
    }
  }

  onToggleFavorite(job: Job): void {
    const user = this.authService.currentUser();
    if (user) {
      const favorite: FavoriteOffer = {
        userId: user.id,
        offerId: job.id,
        name: job.name,
        company: job.company.name,
        location: job.locations[0]?.name || 'Unknown',
        refs: {
          landing_page: job.refs?.landing_page || ''
        }
      };
      this.store.dispatch(FavoritesActions.addFavorite({ favorite }));
      this.toastService.success('Offre ajoutée aux favoris !');
    }
  }
}
