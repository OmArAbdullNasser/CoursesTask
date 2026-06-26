import { Course, CourseQueryParams, PaginatedResult } from './course.model';

export interface CoursesState {
  courses: Course[];
  selectedCourse: Course | null;
  pagination: PaginatedResult<Course>;
  queryParams: CourseQueryParams;
  loading: boolean;
  saving: boolean;
  error: string | null;
}

export const initialCoursesState: CoursesState = {
  courses: [],
  selectedCourse: null,
  pagination: { data: [], total: 0, page: 1, limit: 5, totalPages: 1 },
  queryParams: { page: 1, limit: 5, q: '', status: '' },
  loading: false,
  saving: false,
  error: null,
};
