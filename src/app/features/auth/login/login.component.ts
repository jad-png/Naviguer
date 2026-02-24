import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    rememberMe: [false]
  });

  readonly isLoading = signal(false);
  readonly errorMessage = signal('');

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      const { email, password, rememberMe } = this.loginForm.getRawValue();

      this.authService.login(email!, password!, rememberMe!)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(success => {
          this.isLoading.set(false);
          if (success) {
            this.router.navigate(['/jobs']);
          } else {
            this.errorMessage.set('Invalid email or password');
          }
        });
    }
  }
}
