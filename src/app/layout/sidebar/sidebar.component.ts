import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  private readonly authService = inject(AuthService);
  
  get user() {
    return this.authService.currentUser();
  }

  get userAvatarUrl() {
    const u = this.user;
    if (!u) return '';
    const nameStr = u.name.split(' ').join('+');
    return `https://ui-avatars.com/api/?name=${nameStr}&background=6366f1&color=fff`;
  }

  toggleRole() {
    this.authService.toggleRole();
  }

  navItems = [
    { label: 'Courses', route: '/courses', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' }
  ];
}
