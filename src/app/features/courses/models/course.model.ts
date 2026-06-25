// ─── ENUMS ────────────────────────────────────────────────────────────────────
export enum CourseStatus {
  Active   = 'Active',
  Draft    = 'Draft',
  Archived = 'Archived',
}

// ─── CORE ENTITY ──────────────────────────────────────────────────────────────
export interface Course {
  id:             string | number; // JSON Server v1 returns string IDs
  courseName:     string;
  instructorName: string;
  category:       string;
  duration:       number;   // in hours
  price:          number;
  status:         CourseStatus;
  createdDate:    string;   // ISO 8601
}

// ─── DATA TRANSFER OBJECTS ────────────────────────────────────────────────────
/** Shape of the request body when creating a new course */
export type CreateCourseDto = Omit<Course, 'id' | 'createdDate'>;

/** Shape of the request body when partially updating a course */
export type UpdateCourseDto = Partial<CreateCourseDto>;

// ─── QUERY / PAGINATION ───────────────────────────────────────────────────────
export interface CourseQueryParams {
  page?:   number;
  limit?:  number;
  sort?:   keyof Course;
  order?:  'asc' | 'desc';
  q?:      string;            // Global text search (legacy, but keep if needed)
  status?: CourseStatus | ''; 
  courseName?: string;
  instructorName?: string;
  category?: string;
  duration?: number | '';
  price?: number | '';
  courseId?: string;
}

export interface PaginatedResult<T> {
  data:       T[];
  total:      number;
  page:       number;
  limit:      number;
  totalPages: number;
}
