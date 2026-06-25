import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { CoursesService }       from '../../services/courses.service';
import { Course }               from '../../models/course.model';
import { NotificationService }  from '../../../../core/services/notification.service';
import { ConfirmModalService }  from '../../../../shared/components/confirm-modal/confirm-modal.service';
import { PageHeaderComponent }  from '../../../../shared/components/page-header/page-header.component';
import { BreadcrumbItem }       from '../../../../shared/components/breadcrumb/breadcrumb.component';
import { HasRoleDirective }     from '../../../../shared/directives/has-role.directive';


@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterModule, PageHeaderComponent, HasRoleDirective],
  templateUrl: './course-details.component.html',
  styleUrls:   ['./course-details.component.scss'],
})
export class CourseDetailsComponent implements OnInit {
  private readonly route          = inject(ActivatedRoute);
  private readonly router         = inject(Router);
  private readonly coursesService = inject(CoursesService);
  private readonly notif          = inject(NotificationService);
  private readonly modal          = inject(ConfirmModalService);

  course:  Course | null = null;
  loading  = true;
  deleting = false;

  get breadcrumbs(): BreadcrumbItem[] {
    return [
      { label: 'Dashboard', route: '/' },
      { label: 'Courses',   route: '/courses' },
      { label: this.course?.courseName ?? 'Details' },
    ];
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadCourse(isNaN(+id) ? id : +id);
    } else {
      this.router.navigate(['/courses']);
    }
  }

  private loadCourse(id: string | number): void {
    this.loading = true;
    this.coursesService.getById(id).subscribe({
      next: (course: Course) => {
        this.course  = course;
        this.loading = false;
      },
      error: (err: Error) => {
        this.notif.error(err.message);
        this.router.navigate(['/courses']);
      },
    });
  }

  onEdit(): void {
    if (this.course) this.router.navigate(['/courses', this.course.id, 'edit']);
  }

  async onDelete(): Promise<void> {
    if (!this.course) return;

    const confirmed = await this.modal.open({
      title:        'Delete Course',
      message:      `Are you sure you want to delete "${this.course.courseName}"? This action cannot be undone.`,
      confirmLabel: 'Yes, Delete',
      danger:       true,
    });

    if (!confirmed) return;

    this.deleting = true;
    this.coursesService.delete(this.course.id).subscribe({
      next: () => {
        this.notif.success(`"${this.course!.courseName}" was deleted.`);
        this.router.navigate(['/courses']);
      },
      error: (err: Error) => {
        this.notif.error(err.message);
        this.deleting = false;
      },
    });
  }
}
