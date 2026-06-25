import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Redirect root → courses list
  { path: '', redirectTo: 'courses', pathMatch: 'full' },

  // Lazy-load the courses feature — protected by authGuard
  {
    path: 'courses',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/courses/courses.routes').then(m => m.COURSES_ROUTES),
  },

  // Placeholder routes
  { path: 'login',        loadComponent: () => import('./features/courses/pages/course-list/course-list.component').then(m => m.CourseListComponent) },
  { path: 'unauthorized', redirectTo: 'courses' },

  // 404 fallback
  { path: '**', redirectTo: 'courses' },
];
