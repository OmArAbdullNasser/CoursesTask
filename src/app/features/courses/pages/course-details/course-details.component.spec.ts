import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { CommonModule } from '@angular/common';
import { of, throwError } from 'rxjs';

import { CourseDetailsComponent } from './course-details.component';
import { CoursesService }        from '../../services/courses.service';
import { NotificationService }   from '../../../../core/services/notification.service';
import { ConfirmModalService }   from '../../../../shared/components/confirm-modal/confirm-modal.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Course, CourseStatus }  from '../../models/course.model';

const MOCK_COURSE: Course = {
  id: 1, courseName: 'Angular Masterclass', instructorName: 'John',
  category: 'Frontend', duration: 8, price: 49.99,
  status: CourseStatus.Active, createdDate: '2024-01-15T10:00:00.000Z',
};

describe('CourseDetailsComponent', () => {
  let component: CourseDetailsComponent;
  let fixture:   ComponentFixture<CourseDetailsComponent>;
  let mockCoursesService: jasmine.SpyObj<CoursesService>;
  let mockNotif:          jasmine.SpyObj<NotificationService>;
  let mockModal:          jasmine.SpyObj<ConfirmModalService>;
  let router: Router;

  beforeEach(async () => {
    mockCoursesService = jasmine.createSpyObj('CoursesService', ['getById', 'delete']);
    mockNotif          = jasmine.createSpyObj('NotificationService', ['success', 'error']);
    mockModal          = jasmine.createSpyObj('ConfirmModalService', ['open']);

    mockCoursesService.getById.and.returnValue(of(MOCK_COURSE));

    await TestBed.configureTestingModule({
      imports: [CourseDetailsComponent, RouterTestingModule, CommonModule],
      providers: [
        { provide: CoursesService,      useValue: mockCoursesService },
        { provide: NotificationService, useValue: mockNotif },
        { provide: ConfirmModalService, useValue: mockModal },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => '1' } } },
        },
      ],
    }).compileComponents();

    fixture   = TestBed.createComponent(CourseDetailsComponent);
    component = fixture.componentInstance;
    router    = TestBed.inject(Router);
    spyOn(router, 'navigate');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load course by ID from route params on init', () => {
    expect(mockCoursesService.getById).toHaveBeenCalledWith(1);
  });

  it('should set course data after loading', () => {
    expect(component.course).toEqual(MOCK_COURSE);
    expect(component.loading).toBeFalse();
  });

  it('should navigate to edit page on onEdit()', () => {
    component.onEdit();
    expect(router.navigate).toHaveBeenCalledWith(['/courses', 1, 'edit']);
  });

  it('should open confirm modal on onDelete()', async () => {
    mockModal.open.and.returnValue(Promise.resolve(false));
    await component.onDelete();
    expect(mockModal.open).toHaveBeenCalled();
  });

  it('should call service.delete and navigate on confirm', async () => {
    mockModal.open.and.returnValue(Promise.resolve(true));
    mockCoursesService.delete.and.returnValue(of(undefined));
    await component.onDelete();
    expect(mockCoursesService.delete).toHaveBeenCalledWith(1);
    expect(mockNotif.success).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/courses']);
  });

  it('should NOT delete when modal is cancelled', async () => {
    mockModal.open.and.returnValue(Promise.resolve(false));
    await component.onDelete();
    expect(mockCoursesService.delete).not.toHaveBeenCalled();
  });
});
