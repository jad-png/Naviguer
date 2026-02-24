import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Job, Application } from '../../../core/models';
import { ApplicationService } from '../../../core/services/application.service';
import { ToastService } from '../../../shared/services/toast.service';
import { AuthService } from '../../../core/services/auth.service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-job-card',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './job-card.component.html',
  styleUrl: './job-card.component.css'
})
export class JobCardComponent {
  @Input({ required: true }) job!: Job;
  @Input() isLoggedIn = false;

  readonly authService = inject(AuthService);
  private readonly applicationService = inject(ApplicationService);
  private readonly toastService = inject(ToastService);

  @Output() onFavorite = new EventEmitter<Job>();

  get truncatedContents(): string {
    if (!this.job.contents) return '';
    const plainText = this.job.contents.replace(/<[^>]*>/g, '');
    return plainText.length > 150 ? plainText.substring(0, 150) + '...' : plainText;
  }

  viewOffer(): void {
    if (this.job.refs?.landing_page) {
      window.open(this.job.refs.landing_page, '_blank');
    }
  }

  trackApplication(): void {
    const user = this.authService.currentUser();
    if (user) {
      const application: Application = {
        userId: user.id,
        offerId: this.job.id,
        apiSource: 'themuse',
        title: this.job.name,
        company: this.job.company.name,
        location: this.job.locations[0]?.name || 'Unknown',
        url: this.job.refs?.landing_page || '',
        status: 'pending',
        notes: '',
        dateAdded: new Date().toISOString()
      };

      this.applicationService.trackApplication(application).subscribe({
        next: () => {
          this.toastService.success('Application tracked successfully!');
        },
        error: () => {
          this.toastService.error('Failed to track application');
        }
      });
    }
  }
}
