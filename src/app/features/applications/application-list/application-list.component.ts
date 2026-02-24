import { Component, OnInit, inject, signal, DestroyRef } from '@angular/core';
import { AsyncPipe, DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApplicationService } from '../../../core/services/application.service';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../shared/services/toast.service';
import { Application } from '../../../core/models';

@Component({
    selector: 'app-application-list',
    standalone: true,
    imports: [AsyncPipe, DatePipe, NgClass, FormsModule],
    templateUrl: './application-list.component.html',
    styleUrl: './application-list.component.css'
})
export class ApplicationListComponent implements OnInit {
    private readonly applicationService = inject(ApplicationService);
    private readonly authService = inject(AuthService);
    private readonly toastService = inject(ToastService);
    private readonly destroyRef = inject(DestroyRef);

    readonly applications = signal<Application[]>([]);
    readonly isLoading = signal(false);

    ngOnInit(): void {
        this.loadApplications();
    }

    loadApplications(): void {
        const user = this.authService.currentUser();
        if (user) {
            this.isLoading.set(true);
            this.applicationService.getUserApplications(user.id)
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe({
                    next: (data) => {
                        this.applications.set(data);
                        this.isLoading.set(false);
                    },
                    error: () => this.isLoading.set(false)
                });
        }
    }

    onStatusChange(app: Application): void {
        if (!app.id) return;
        this.applicationService.updateApplication(app.id, { status: app.status })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: () => this.toastService.success('Status updated!'),
                error: () => this.toastService.error('Failed to update status')
            });
    }

    saveNotes(app: Application): void {
        if (!app.id) return;
        this.applicationService.updateApplication(app.id, { notes: app.notes })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: () => this.toastService.success('Notes saved!'),
                error: () => this.toastService.error('Failed to save notes')
            });
    }

    removeApplication(id: string): void {
        if (confirm('Are you sure you want to delete this application record?')) {
            this.applicationService.deleteApplication(id)
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe({
                    next: () => {
                        this.applications.update(apps => apps.filter(a => a.id !== id));
                        this.toastService.success('Application removed from tracking');
                    },
                    error: () => this.toastService.error('Failed to remove application')
                });
        }
    }
}
