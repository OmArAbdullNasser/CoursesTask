import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

import {
  Course,
  CreateCourseDto,
  UpdateCourseDto,
  CourseQueryParams,
  PaginatedResult,
} from '../models/course.model';

/** JSON Server v1 paginated response envelope */
interface JsonServerV1Response<T> {
  data:  T[];
  first: number;
  prev:  number | null;
  next:  number | null;
  last:  number;
  pages: number;
  items: number;
}

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private readonly http   = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/courses';

  // ─── READ ALL (search / filter / sort / paginate) ────────────────────────────
  getAll(params?: CourseQueryParams): Observable<PaginatedResult<Course>> {
    // Fetch all records and perform filtering/sorting/pagination client-side.
    // This circumvents json-server v1 limitations and allows powerful 'mixed search'
    // across all object properties simultaneously.
    return this.http.get<Course[]>(this.apiUrl).pipe(
      map((courses) => {
        let filtered = [...courses];

        if (params) {
          // 1. Exact Status Filter
          if (params.status) {
            filtered = filtered.filter(c => c.status === params.status);
          }

          // 2. Specific Field Filters (AND condition)
          if (params.courseName?.trim()) {
            const query = params.courseName.trim().toLowerCase();
            filtered = filtered.filter(c => c.courseName.toLowerCase().includes(query));
          }
          if (params.instructorName?.trim()) {
            const query = params.instructorName.trim().toLowerCase();
            filtered = filtered.filter(c => c.instructorName.toLowerCase().includes(query));
          }
          if (params.category?.trim()) {
            const query = params.category.trim().toLowerCase();
            console.log('[CoursesService] Filtering by category query:', query);
            filtered = filtered.filter(c => {
              const matches = c.category?.toLowerCase().includes(query);
              console.log(`[CoursesService] Course ${c.id} category "${c.category}" matches?`, matches);
              return matches;
            });
          }
          if (params.duration) {
            filtered = filtered.filter(c => c.duration === Number(params.duration));
          }
          if (params.price) {
            filtered = filtered.filter(c => c.price === Number(params.price));
          }
          if (params.courseId?.trim()) {
            const query = params.courseId.trim().toLowerCase();
            filtered = filtered.filter(c => String(c.id).toLowerCase().includes(query));
          }

          // Legacy global search fallback (just in case)
          if (params.q?.trim()) {
            const query = params.q.trim().toLowerCase();
            filtered = filtered.filter(c => {
              return (
                c.courseName.toLowerCase().includes(query) ||
                c.instructorName.toLowerCase().includes(query) ||
                c.category.toLowerCase().includes(query) ||
                String(c.duration).toLowerCase().includes(query) ||
                String(c.price).toLowerCase().includes(query) ||
                c.status.toLowerCase().includes(query) ||
                String(c.id).toLowerCase().includes(query)
              );
            });
          }

          // 3. Sorting
          if (params.sort) {
            const order = params.order === 'desc' ? -1 : 1;
            filtered.sort((a, b) => {
              const valA = a[params.sort as keyof Course];
              const valB = b[params.sort as keyof Course];
              if (valA < valB) return -1 * order;
              if (valA > valB) return 1 * order;
              return 0;
            });
          }
        }

        const total = filtered.length;
        let data = filtered;
        let page = Number(params?.page ?? 1);
        let limit = Number(params?.limit ?? (total || 1));
        let totalPages = 1;

        // 4. Pagination
        if (params?.page != null && params?.limit != null) {
          totalPages = Math.ceil(total / limit) || 1;
          const startIndex = (page - 1) * limit;
          data = filtered.slice(startIndex, startIndex + limit);
        }

        return {
          data,
          total,
          page,
          limit,
          totalPages
        } as PaginatedResult<Course>;
      }),
      catchError(this.handleError)
    );
  }

  // ─── READ ONE ───────────────────────────────────────────────────────────────
  getById(id: string | number): Observable<Course> {
    return this.http
      .get<Course>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // ─── CREATE ─────────────────────────────────────────────────────────────────
  create(dto: CreateCourseDto): Observable<Course> {
    // We do not send ID from the frontend; we let the backend database generate it.
    // We explicitly define the order of properties here.
    const body: Omit<Course, 'id'> = {
      courseName: dto.courseName,
      instructorName: dto.instructorName,
      category: dto.category,
      duration: dto.duration,
      price: dto.price,
      status: dto.status,
      createdDate: new Date().toISOString(),
    };

    return this.http
      .post<Course>(this.apiUrl, body)
      .pipe(catchError(this.handleError));
  }

  // ─── UPDATE (partial) ───────────────────────────────────────────────────────
  update(id: string | number, dto: UpdateCourseDto): Observable<Course> {
    return this.http
      .patch<Course>(`${this.apiUrl}/${id}`, dto)
      .pipe(catchError(this.handleError));
  }

  // ─── DELETE ─────────────────────────────────────────────────────────────────
  delete(id: string | number): Observable<void> {
    return this.http
      .delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // ─── ERROR HANDLER ──────────────────────────────────────────────────────────
  private handleError(error: HttpErrorResponse): Observable<never> {
    let message: string;

    if (error.error instanceof ErrorEvent) {
      message = `Network error: ${error.error.message}`;
    } else {
      switch (error.status) {
        case 0:   message = 'Cannot connect to the server. Is json-server running?'; break;
        case 404: message = 'Resource not found (404).'; break;
        case 500: message = 'Internal server error (500).'; break;
        default:  message = `Server error ${error.status}: ${error.statusText}`;
      }
    }

    console.error('[CoursesService]', message, error);
    return throwError(() => new Error(message));
  }
}
