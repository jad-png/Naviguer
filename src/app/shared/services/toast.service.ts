import { Injectable, signal, effect } from '@angular/core';

export interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  visible: boolean;
}

const INITIAL_STATE: ToastState = {
  message: '',
  type: 'info',
  visible: false
};

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  readonly toast = signal<ToastState>(INITIAL_STATE);
  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      if (this.toast().visible) {
        this.clearTimeout();
        this.timeoutId = setTimeout(() => this.hide(), 3000);
      }
    });
  }

  show(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info'): void {
    this.toast.set({
      message,
      type,
      visible: true
    });
  }

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  info(message: string): void {
    this.show(message, 'info');
  }

  warning(message: string): void {
    this.show(message, 'warning');
  }

  hide(): void {
    this.toast.set(INITIAL_STATE);
    this.clearTimeout();
  }

  private clearTimeout(): void {
    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }
}
