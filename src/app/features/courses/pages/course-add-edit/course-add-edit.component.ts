import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { CoursesService }      from '../../services/courses.service';
import { Course, CourseStatus } from '../../models/course.model';
import { NotificationService } from '../../../../core/services/notification.service';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { BreadcrumbItem }      from '../../../../shared/components/breadcrumb/breadcrumb.component';


@Component({
  selector: 'app-course-add-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, PageHeaderComponent],
  templateUrl: './course-add-edit.component.html',
  styleUrls:   ['./course-add-edit.component.scss'],
})
export class CourseAddEditComponent implements OnInit {
  private readonly fb             = inject(FormBuilder);
  private readonly route          = inject(ActivatedRoute);
  private readonly router         = inject(Router);
  private readonly coursesService = inject(CoursesService);
  private readonly notif          = inject(NotificationService);

  isEditMode = false;
  courseId: string | number | null = null;
  loading  = false;
  saving   = false;

  readonly statusOptions = Object.values(CourseStatus);
  readonly categoryOptions = ['Frontend', 'Backend', 'Design', 'DevOps', 'Mobile'];

  form: FormGroup = this.fb.group({
    courseName:     ['', [Validators.required, Validators.minLength(3)]],
    instructorName: ['', [Validators.required]],
    category:       ['Frontend', [Validators.required]],
    duration:       [1, [Validators.required, Validators.min(1)]],
    price:          [0, [Validators.required, Validators.min(0)]],
    status:         [CourseStatus.Draft, [Validators.required]],
  });

  get breadcrumbs(): BreadcrumbItem[] {
    return [
      { label: 'Dashboard', route: '/' },
      { label: 'Courses', route: '/courses' },
      { label: this.isEditMode ? 'Edit Course' : 'New Course' },
    ];
  }

  get title(): string {
    return this.isEditMode ? 'Edit Course' : 'Add New Course';
  }

  get subtitle(): string {
    return this.isEditMode ? 'Update course details' : 'Fill in the form to create a new course';
  }

  // ── Field helpers for template ─────────────────────────────────────────────
  ctrl(name: string) { return this.form.get(name)!; }
  hasError(name: string, error: string): boolean {
    const c = this.ctrl(name);
    return c.touched && c.hasError(error);
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.courseId   = isNaN(+id) ? id : +id;
      this.loadCourse(this.courseId);
    }
  }

  private loadCourse(id: string | number): void {
    this.loading = true;
    this.coursesService.getById(id).subscribe({
      next: (course: Course) => {
        this.form.patchValue({
          courseName:     course.courseName,
          instructorName: course.instructorName,
          category:       course.category,
          duration:       course.duration,
          price:          course.price,
          status:         course.status,
        });
        this.loading = false;
      },
      error: (err: Error) => {
        this.notif.error(err.message);
        this.router.navigate(['/courses']);
      },
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const formValue = this.form.value;
    const dto = {
      ...formValue,
      duration: Number(formValue.duration),
      price: Number(formValue.price)
    };

    const request$ = this.isEditMode && this.courseId
      ? this.coursesService.update(this.courseId, dto)
      : this.coursesService.create(dto);

    request$.subscribe({
      next: () => {
        const msg = this.isEditMode ? 'Course updated successfully!' : 'Course created successfully!';
        this.notif.success(msg);
        this.router.navigate(['/courses']);
      },
      error: (err: Error) => {
        this.notif.error(err.message);
        this.saving = false;
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/courses']);
  }
}
