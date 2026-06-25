import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent }        from './shared/components/toast/toast.component';
import { ConfirmModalComponent } from './shared/components/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastComponent, ConfirmModalComponent],
  template: `
    <router-outlet></router-outlet>
    <app-toast></app-toast>
    <app-confirm-modal></app-confirm-modal>
  `,
  styles: [`
    :host { display: block; height: 100vh; }
  `]
})
export class AppComponent {}
