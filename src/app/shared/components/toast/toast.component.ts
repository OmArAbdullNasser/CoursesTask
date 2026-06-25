import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Toast } from '../../../core/services/notification.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  private readonly notif = inject(NotificationService);
  readonly toasts$ = this.notif.toasts$;

  dismiss(id: string): void {
    this.notif.dismiss(id);
  }

  trackById(_: number, toast: Toast): string {
    return toast.id;
  }
}
