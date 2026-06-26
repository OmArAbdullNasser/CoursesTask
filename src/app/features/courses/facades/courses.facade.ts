import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { distinctUntilChanged, map, catchError, finalize } from 'rxjs/operators';

import { CoursesService } from '../services/courses.service';
import { NotificationService } from '../../../core/services/notification.service';
import { LoadingService } from '../../../core/services/loading.service';

import { Course, CreateCourseDto, UpdateCourseDto, CourseQueryParams } from '../models/course.model';
import { CoursesState, initialCoursesState } from '../models/courses-state.model';

@Injectable({
  providedIn: 'root'
})
export class CoursesFacade {
  private readonly coursesService = inject(CoursesService);
  private readonly notifService = inject(NotificationService);
  private readonly loadingService = inject(LoadingService);

  // ─── INTERNAL STATE ──────────────────────────────────────────────────────────
  private readonly state$ = new BehaviorSubject<CoursesState>(initialCoursesState);

  // ─── STATE SELECTORS ─────────────────────────────────────────────────────────
  /** Helper to select a specific slice of state */
  private select<K>(mapFn: (state: CoursesState) => K): Observable<K> {
    return this.state$.asObservable().pipe(
      map(mapFn),
      distinctUntilChanged()
    );
  }

  readonly courses$ = this.select(state => state.courses);
  readonly selectedCourse$ = this.select(state => state.selectedCourse);
  readonly pagination$ = this.select(state => state.pagination);
  readonly loading$ = this.select(state => state.loading);
  readonly saving$ = this.select(state => state.saving);
  readonly error$ = this.select(state => state.error);
  readonly queryParams$ = this.select(state => state.queryParams);

  // Get current raw state value
  private get state(): CoursesState {
    return this.state$.getValue();
  }

  // ─── ACTIONS (STATE MUTATIONS & SIDE EFFECTS) ────────────────────────────────

  loadCourses(params?: CourseQueryParams): void {
    const currentParams = params ?? this.state.queryParams;
    
    // Optimistic update of params and loading state
    this.updateState({ loading: true, queryParams: currentParams, error: null });
    this.loadingService.show();

    this.coursesService.getAll(currentParams).pipe(
      finalize(() => {
        this.updateState({ loading: false });
        this.loadingService.hide();
      })
    ).subscribe({
      next: (result) => {
        this.updateState({
          courses: result.data,
          pagination: result,
          error: null
        });
      },
      error: (err: Error) => {
        this.updateState({ error: err.message, courses: [] });
        this.notifService.error(`Failed to load courses: ${err.message}`);
      }
    });
  }

  loadCourse(id: string | number): void {
    this.updateState({ loading: true, error: null, selectedCourse: null });
    this.loadingService.show();

    this.coursesService.getById(id).pipe(
      finalize(() => {
        this.updateState({ loading: false });
        this.loadingService.hide();
      })
    ).subscribe({
      next: (course) => {
        this.updateState({ selectedCourse: course, error: null });
      },
      error: (err: Error) => {
        this.updateState({ error: err.message });
        this.notifService.error(`Failed to load course: ${err.message}`);
      }
    });
  }

  createCourse(dto: CreateCourseDto): Observable<Course> {
    this.updateState({ saving: true, error: null });
    
    return this.coursesService.create(dto).pipe(
      tap((course) => {
        this.notifService.success(`Course "${course.courseName}" created successfully!`);
        this.updateState({ saving: false, error: null });
        // Optionally reload the list, or the caller can handle navigation which will trigger a reload
      }),
      catchError((err: Error) => {
        this.updateState({ saving: false, error: err.message });
        this.notifService.error(`Failed to create course: ${err.message}`);
        throw err;
      })
    );
  }

  updateCourse(id: string | number, dto: UpdateCourseDto): Observable<Course> {
    this.updateState({ saving: true, error: null });

    return this.coursesService.update(id, dto).pipe(
      tap((course) => {
        this.notifService.success(`Course "${course.courseName}" updated successfully!`);
        this.updateState({ 
          saving: false, 
          error: null,
          selectedCourse: course // Update selected if it was the one being edited
        });
      }),
      catchError((err: Error) => {
        this.updateState({ saving: false, error: err.message });
        this.notifService.error(`Failed to update course: ${err.message}`);
        throw err;
      })
    );
  }

  deleteCourse(id: string | number, courseName?: string): Observable<void> {
    this.updateState({ saving: true, error: null });

    return this.coursesService.delete(id).pipe(
      tap(() => {
        this.updateState({ saving: false, error: null });
        const msg = courseName ? `"${courseName}" deleted successfully.` : 'Course deleted successfully.';
        this.notifService.success(msg);
      }),
      catchError((err: Error) => {
        this.updateState({ saving: false, error: err.message });
        this.notifService.error(`Failed to delete course: ${err.message}`);
        throw err;
      })
    );
  }

  clearSelectedCourse(): void {
    this.updateState({ selectedCourse: null });
  }

  clearError(): void {
    this.updateState({ error: null });
  }

  // ─── UTILS ───────────────────────────────────────────────────────────────────

  private updateState(newState: Partial<CoursesState>): void {
    this.state$.next({
      ...this.state,
      ...newState
    });
  }
}
