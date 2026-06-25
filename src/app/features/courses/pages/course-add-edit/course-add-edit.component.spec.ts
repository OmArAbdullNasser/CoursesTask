import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { of, throwError } from 'rxjs';

import { CourseAddEditComponent } from './course-add-edit.component';
import { CoursesService }        from '../../services/courses.service';
import { NotificationService }   from '../../../../core/services/notification.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseStatus }          from '../../models/course.model';

const MOCK_COURSE = {
  id: 1, courseName: 'Angular Masterclass', instructorName: 'John',
  category: 'Frontend', duration: 8, price: 49.99,
  status: CourseStatus.Active, createdDate: '2024-01-15T10:00:00.000Z',
};

describe('CourseAddEditComponent — Add Mode', () => {
  let component: CourseAddEditComponent;
  let fixture:   ComponentFixture<CourseAddEditComponent>;
  let mockCoursesService: jasmine.SpyObj<CoursesService>;
  let mockNotif:          jasmine.SpyObj<NotificationService>;
  let router: Router;

  beforeEach(async () => {
    mockCoursesService = jasmine.createSpyObj('CoursesService', ['getById', 'create', 'update']);
    mockNotif          = jasmine.createSpyObj('NotificationService', ['success', 'error']);

    await TestBed.configureTestingModule({
      imports: [CourseAddEditComponent, RouterTestingModule, CommonModule, ReactiveFormsModule],
      providers: [
        { provide: CoursesService,      useValue: mockCoursesService },
        { provide: NotificationService, useValue: mockNotif },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => null } } },
        },
      ],
    }).compileComponents();

    fixture   = TestBed.createComponent(CourseAddEditComponent);
    component = fixture.componentInstance;
    router    = TestBed.inject(Router);
    spyOn(router, 'navigate');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be in add mode when no route ID', () => {
    expect(component.isEditMode).toBeFalse();
  });

  it('form should be invalid when required fields are empty', () => {
    component.form.patchValue({ courseName: '', instructorName: '' });
    expect(component.form.valid).toBeFalse();
  });

  it('form should be valid with correct data', () => {
    component.form.patchValue({
      courseName: 'Test Course',
      instructorName: 'Author',
      category: 'Frontend',
      duration: 5,
      price: 29.99,
      status: CourseStatus.Draft,
    });
    expect(component.form.valid).toBeTrue();
  });

  it('onSubmit should call create() in add mode', () => {
    mockCoursesService.create.and.returnValue(of(MOCK_COURSE as any));
    component.form.patchValue({
      courseName: 'Test Course',
      instructorName: 'Author',
      category: 'Frontend',
      duration: 5,
      price: 29.99,
      status: CourseStatus.Draft,
    });
    component.onSubmit();
    expect(mockCoursesService.create).toHaveBeenCalled();
  });

  it('onSubmit should convert duration & price to numbers', () => {
    mockCoursesService.create.and.returnValue(of(MOCK_COURSE as any));
    component.form.patchValue({
      courseName: 'Test',
      instructorName: 'Author',
      category: 'Frontend',
      duration: '10',
      price: '49.99',
      status: CourseStatus.Draft,
    });
    component.onSubmit();
    const dto = mockCoursesService.create.calls.mostRecent().args[0];
    expect(dto.duration).toBe(10);
    expect(dto.price).toBe(49.99);
  });

  it('onSubmit should NOT submit when form is invalid', () => {
    component.form.patchValue({ courseName: '' });
    component.onSubmit();
    expect(mockCoursesService.create).not.toHaveBeenCalled();
  });

  it('onCancel should navigate to /courses', () => {
    component.onCancel();
    expect(router.navigate).toHaveBeenCalledWith(['/courses']);
  });
});

describe('CourseAddEditComponent — Edit Mode', () => {
  let component: CourseAddEditComponent;
  let fixture:   ComponentFixture<CourseAddEditComponent>;
  let mockCoursesService: jasmine.SpyObj<CoursesService>;
  let mockNotif:          jasmine.SpyObj<NotificationService>;
  let router: Router;

  beforeEach(async () => {
    mockCoursesService = jasmine.createSpyObj('CoursesService', ['getById', 'create', 'update']);
    mockNotif          = jasmine.createSpyObj('NotificationService', ['success', 'error']);

    mockCoursesService.getById.and.returnValue(of(MOCK_COURSE as any));

    await TestBed.configureTestingModule({
      imports: [CourseAddEditComponent, RouterTestingModule, CommonModule, ReactiveFormsModule],
      providers: [
        { provide: CoursesService,      useValue: mockCoursesService },
        { provide: NotificationService, useValue: mockNotif },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => '1' } } },
        },
      ],
    }).compileComponents();

    fixture   = TestBed.createComponent(CourseAddEditComponent);
    component = fixture.componentInstance;
    router    = TestBed.inject(Router);
    spyOn(router, 'navigate');
    fixture.detectChanges();
  });

  it('should be in edit mode when route has ID', () => {
    expect(component.isEditMode).toBeTrue();
    expect(component.courseId).toBe(1);
  });

  it('should load course data in edit mode', () => {
    expect(mockCoursesService.getById).toHaveBeenCalledWith(1);
    expect(component.form.value.courseName).toBe('Angular Masterclass');
  });

  it('onSubmit should call update() in edit mode', () => {
    mockCoursesService.update.and.returnValue(of(MOCK_COURSE as any));
    component.onSubmit();
    expect(mockCoursesService.update).toHaveBeenCalled();
    expect(mockCoursesService.create).not.toHaveBeenCalled();
  });
});
