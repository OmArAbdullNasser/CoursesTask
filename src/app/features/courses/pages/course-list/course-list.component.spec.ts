import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { of, throwError } from 'rxjs';

import { CourseListComponent }    from './course-list.component';
import { CoursesService }         from '../../services/courses.service';
import { NotificationService }    from '../../../../core/services/notification.service';
import { ConfirmModalService }    from '../../../../shared/components/confirm-modal/confirm-modal.service';
import { Course, CourseStatus, PaginatedResult } from '../../models/course.model';

const MOCK_RESULT: PaginatedResult<Course> = {
  data: [
    {
      id: 1, courseName: 'Angular Masterclass', instructorName: 'John',
      category: 'Frontend', duration: 8, price: 49.99,
      status: CourseStatus.Active, createdDate: '2024-01-15T10:00:00.000Z',
    },
    {
      id: 2, courseName: 'RxJS Deep Dive', instructorName: 'Jane',
      category: 'Backend', duration: 6, price: 39.99,
      status: CourseStatus.Draft, createdDate: '2024-02-01T10:00:00.000Z',
    },
  ],
  total: 2, page: 1, limit: 5, totalPages: 1,
};

describe('CourseListComponent', () => {
  let component: CourseListComponent;
  let fixture:   ComponentFixture<CourseListComponent>;
  let mockCoursesService: jasmine.SpyObj<CoursesService>;
  let mockNotif:          jasmine.SpyObj<NotificationService>;
  let mockModal:          jasmine.SpyObj<ConfirmModalService>;

  beforeEach(async () => {
    mockCoursesService = jasmine.createSpyObj('CoursesService', ['getAll', 'delete']);
    mockNotif          = jasmine.createSpyObj('NotificationService', ['success', 'error']);
    mockModal          = jasmine.createSpyObj('ConfirmModalService', ['open']);

    mockCoursesService.getAll.and.returnValue(of(MOCK_RESULT));

    await TestBed.configureTestingModule({
      imports: [CourseListComponent, RouterTestingModule, CommonModule, ReactiveFormsModule],
      providers: [
        { provide: CoursesService,      useValue: mockCoursesService },
        { provide: NotificationService, useValue: mockNotif },
        { provide: ConfirmModalService, useValue: mockModal },
      ],
    }).compileComponents();

    fixture   = TestBed.createComponent(CourseListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load courses on init', () => {
    expect(mockCoursesService.getAll).toHaveBeenCalledOnceWith(component.queryParams);
    expect(component.courses.length).toBe(2);
    expect(component.courses[0].courseName).toBe('Angular Masterclass');
  });

  it('should set loading = false after data loads', () => {
    expect(component.loading).toBeFalse();
  });

  it('should apply text filters via applyFilters()', () => {
    mockCoursesService.getAll.calls.reset();
    component.filterForm.patchValue({ courseName: 'Angular' });
    component.applyFilters();
    expect(mockCoursesService.getAll).toHaveBeenCalled();
  });

  it('should apply category dropdown filter', () => {
    mockCoursesService.getAll.calls.reset();
    component.filterForm.patchValue({ category: 'Frontend' });
    component.applyFilters();
    expect(mockCoursesService.getAll).toHaveBeenCalled();
    const args = mockCoursesService.getAll.calls.mostRecent().args[0];
    expect(args?.category).toBe('Frontend');
  });

  it('should apply status dropdown filter', () => {
    mockCoursesService.getAll.calls.reset();
    component.filterForm.patchValue({ status: 'Active' });
    component.applyFilters();
    const args = mockCoursesService.getAll.calls.mostRecent().args[0];
    expect(args?.status).toBe(CourseStatus.Active);
  });

  it('should reset all filters on clearFilters()', () => {
    component.filterForm.patchValue({ courseName: 'test', category: 'Frontend', status: 'Active' });
    component.clearFilters();
    expect(component.filterForm.value.courseName).toBe('');
    expect(component.filterForm.value.category).toBe('');
    expect(component.filterForm.value.status).toBe('');
  });

  it('should handle delete flow via onActionClick', async () => {
    mockModal.open.and.returnValue(Promise.resolve(true));
    mockCoursesService.delete.and.returnValue(of(undefined));
    const course = MOCK_RESULT.data[0];
    component.onActionClick({ action: 'delete', row: course });
    // Modal open should have been called
    await fixture.whenStable();
    expect(mockModal.open).toHaveBeenCalled();
  });
});
