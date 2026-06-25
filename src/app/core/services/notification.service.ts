import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id:      string;
  message: string;
  type:    ToastType;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private _toasts$ = new BehaviorSubject<Toast[]>([]);

  readonly toasts$: Observable<Toast[]> = this._toasts$.asObservable();

  show(message: string, type: ToastType = 'info', duration = 4000): void {
    const id    = Math.random().toString(36).slice(2);
    const toast: Toast = { id, message, type };
    this._toasts$.next([...this._toasts$.value, toast]);
    setTimeout(() => this.dismiss(id), duration);
  }

  success(message: string): void { this.show(message, 'success'); }
  error(message: string):   void { this.show(message, 'error', 6000); }
  warning(message: string): void { this.show(message, 'warning'); }
  info(message: string):    void { this.show(message, 'info'); }

  dismiss(id: string): void {
    this._toasts$.next(this._toasts$.value.filter(t => t.id !== id));
  }
}
