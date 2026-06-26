import { Component, OnInit, inject, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { CoursesFacade } from '../../facades/courses.facade';
import { Course }               from '../../models/course.model';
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
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CourseDetailsComponent implements OnInit, OnDestroy {
  private readonly route          = inject(ActivatedRoute);
  private readonly router         = inject(Router);
  readonly facade                 = inject(CoursesFacade);
  private readonly modal          = inject(ConfirmModalService);

  getBreadcrumbs(courseName: string | undefined): BreadcrumbItem[] {
    return [
      { label: 'Dashboard', route: '/' },
      { label: 'Courses',   route: '/courses' },
      { label: courseName ?? 'Details' },
    ];
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.facade.loadCourse(isNaN(+id) ? id : +id);
    } else {
      this.router.navigate(['/courses']);
    }
  }

  ngOnDestroy(): void {
    this.facade.clearSelectedCourse();
  }

  onEdit(course: Course): void {
    this.router.navigate(['/courses', course.id, 'edit']);
  }

  async onDelete(course: Course): Promise<void> {
    const confirmed = await this.modal.open({
      title:        'Delete Course',
      message:      `Are you sure you want to delete "${course.courseName}"? This action cannot be undone.`,
      confirmLabel: 'Yes, Delete',
      danger:       true,
    });

    if (!confirmed) return;

    this.facade.deleteCourse(course.id).subscribe({
      next: () => {
        this.router.navigate(['/courses']);
      }
    });
  }
}
