import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';

import { CoursesService }             from './courses.service';
import { Course, CourseStatus, CourseQueryParams } from '../models/course.model';

const MOCK_COURSES: Course[] = [
  {
    id: 1, courseName: 'Angular 19 Masterclass', instructorName: 'John Doe',
    category: 'Frontend', duration: 8, price: 49.99,
    status: CourseStatus.Active, createdDate: '2024-01-15T10:00:00.000Z',
  },
  {
    id: 2, courseName: 'RxJS Deep Dive', instructorName: 'Jane Smith',
    category: 'Frontend', duration: 6, price: 39.99,
    status: CourseStatus.Draft, createdDate: '2024-02-01T10:00:00.000Z',
  },
  {
    id: 3, courseName: 'Node.js API', instructorName: 'Maria Garcia',
    category: 'Backend', duration: 7, price: 44.99,
    status: CourseStatus.Active, createdDate: '2024-01-20T10:00:00.000Z',
  },
];

describe('CoursesService', () => {
  let service: CoursesService;
  let httpMock: HttpTestingController;
  const BASE_URL = 'http://localhost:3000/courses';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CoursesService],
    });
    service  = TestBed.inject(CoursesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  // ── getAll (client-side filtering) ─────────────────────────────────────────
  describe('getAll()', () => {
    it('should fetch all courses with GET /courses', () => {
      service.getAll().subscribe(result => {
        expect(result.data.length).toBe(3);
        expect(result.total).toBe(3);
      });
      const req = httpMock.expectOne(BASE_URL);
      expect(req.request.method).toBe('GET');
      req.flush(MOCK_COURSES);
    });

    it('should filter by status client-side', () => {
      service.getAll({ status: CourseStatus.Active }).subscribe(result => {
        expect(result.data.length).toBe(2);
        expect(result.data.every(c => c.status === 'Active')).toBeTrue();
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should filter by courseName (partial match)', () => {
      service.getAll({ courseName: 'angular' }).subscribe(result => {
        expect(result.data.length).toBe(1);
        expect(result.data[0].courseName).toBe('Angular 19 Masterclass');
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should filter by instructorName (partial match)', () => {
      service.getAll({ instructorName: 'jane' }).subscribe(result => {
        expect(result.data.length).toBe(1);
        expect(result.data[0].instructorName).toBe('Jane Smith');
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should filter by category', () => {
      service.getAll({ category: 'Backend' }).subscribe(result => {
        expect(result.data.length).toBe(1);
        expect(result.data[0].category).toBe('Backend');
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should filter by duration (exact match)', () => {
      service.getAll({ duration: 8 }).subscribe(result => {
        expect(result.data.length).toBe(1);
        expect(result.data[0].duration).toBe(8);
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should filter by price (exact match)', () => {
      service.getAll({ price: 44.99 }).subscribe(result => {
        expect(result.data.length).toBe(1);
        expect(result.data[0].price).toBe(44.99);
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should sort by field ascending', () => {
      service.getAll({ sort: 'price', order: 'asc' }).subscribe(result => {
        expect(result.data[0].price).toBe(39.99);
        expect(result.data[2].price).toBe(49.99);
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should sort by field descending', () => {
      service.getAll({ sort: 'price', order: 'desc' }).subscribe(result => {
        expect(result.data[0].price).toBe(49.99);
        expect(result.data[2].price).toBe(39.99);
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should paginate correctly (page 1, limit 2)', () => {
      service.getAll({ page: 1, limit: 2 }).subscribe(result => {
        expect(result.data.length).toBe(2);
        expect(result.page).toBe(1);
        expect(result.limit).toBe(2);
        expect(result.totalPages).toBe(2);
        expect(result.total).toBe(3);
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should return page 2 data correctly', () => {
      service.getAll({ page: 2, limit: 2 }).subscribe(result => {
        expect(result.data.length).toBe(1);
        expect(result.data[0].id).toBe(3);
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });

    it('should return empty result when no courses match filter', () => {
      service.getAll({ courseName: 'nonexistent' }).subscribe(result => {
        expect(result.data.length).toBe(0);
        expect(result.total).toBe(0);
      });
      httpMock.expectOne(BASE_URL).flush(MOCK_COURSES);
    });
  });

  // ── getById ───────────────────────────────────────────────────────────────
  describe('getById()', () => {
    it('should call GET /courses/:id with the correct ID', () => {
      service.getById(1).subscribe(course => {
        expect(course.id).toBe(1);
        expect(course.courseName).toBe('Angular 19 Masterclass');
      });
      const req = httpMock.expectOne(`${BASE_URL}/1`);
      expect(req.request.method).toBe('GET');
      req.flush(MOCK_COURSES[0]);
    });

    it('should return an error observable on 404', () => {
      service.getById(999).subscribe({
        error: (err: Error) => {
          expect(err.message).toContain('404');
        },
      });
      const req = httpMock.expectOne(`${BASE_URL}/999`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    });
  });

  // ── create ────────────────────────────────────────────────────────────────
  describe('create()', () => {
    it('should call POST /courses with ordered payload and createdDate', () => {
      const dto = {
        courseName: 'New Course', instructorName: 'Author',
        category: 'Frontend', duration: 4, price: 29.99,
        status: CourseStatus.Draft,
      };

      service.create(dto).subscribe();
      const req = httpMock.expectOne(BASE_URL);
      expect(req.request.method).toBe('POST');
      expect(req.request.body.createdDate).toBeTruthy();
      expect(req.request.body.courseName).toBe('New Course');
      // Verify no ID is sent from the frontend
      expect(req.request.body.id).toBeUndefined();
      req.flush({ id: 10, ...req.request.body });
    });
  });

  // ── update ────────────────────────────────────────────────────────────────
  describe('update()', () => {
    it('should call PATCH /courses/:id', () => {
      service.update(1, { courseName: 'Updated Name' }).subscribe();
      const req = httpMock.expectOne(`${BASE_URL}/1`);
      expect(req.request.method).toBe('PATCH');
      expect(req.request.body.courseName).toBe('Updated Name');
      req.flush({ ...MOCK_COURSES[0], courseName: 'Updated Name' });
    });
  });

  // ── delete ────────────────────────────────────────────────────────────────
  describe('delete()', () => {
    it('should call DELETE /courses/:id', () => {
      service.delete(1).subscribe();
      const req = httpMock.expectOne(`${BASE_URL}/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });
});
