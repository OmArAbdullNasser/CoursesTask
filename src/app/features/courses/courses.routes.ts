import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

/**
 * COURSES_ROUTES — lazy-loaded child routes for the courses feature.
 * Note: 'new' MUST come before ':id' to prevent Angular matching
 * the literal string "new" as a dynamic ID parameter.
 */
export const COURSES_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('../../layout/main-layout/main-layout.component').then(
        m => m.MainLayoutComponent
      ),
    children: [
      // /courses → course list
      {
        path: '',
        loadComponent: () =>
          import('./pages/course-list/course-list.component').then(
            m => m.CourseListComponent
          ),
      },
      // /courses/new → add course (MUST be before :id)
      {
        path: 'new',
        loadComponent: () =>
          import('./pages/course-add-edit/course-add-edit.component').then(
            m => m.CourseAddEditComponent
          ),
      },
      // /courses/:id/edit → edit course (MUST be before :id)
      {
        path: ':id/edit',
        loadComponent: () =>
          import('./pages/course-add-edit/course-add-edit.component').then(
            m => m.CourseAddEditComponent
          ),
      },
      // /courses/:id → course details (catch-all dynamic segment — MUST be last)
      {
        path: ':id',
        loadComponent: () =>
          import('./pages/course-details/course-details.component').then(
            m => m.CourseDetailsComponent
          ),
      },
    ],
  },
];
