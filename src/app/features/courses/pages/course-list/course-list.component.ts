import { Component, OnInit, OnDestroy, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { CoursesFacade } from '../../facades/courses.facade';
import { Course, CourseStatus, CourseQueryParams } from '../../models/course.model';
import { ConfirmModalService } from '../../../../shared/components/confirm-modal/confirm-modal.service';

import { PageHeaderComponent }  from '../../../../shared/components/page-header/page-header.component';
import { DataTableComponent, TableColumn, SortState, RowAction } from '../../../../shared/components/data-table/data-table.component';
import { PaginationComponent }  from '../../../../shared/components/pagination/pagination.component';
import { EmptyStateComponent }  from '../../../../shared/components/empty-state/empty-state.component';
import { HasRoleDirective }     from '../../../../shared/directives/has-role.directive';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule,
    PageHeaderComponent, DataTableComponent,
    PaginationComponent, EmptyStateComponent, HasRoleDirective
  ],
  templateUrl: './course-list.component.html',
  styleUrls:   ['./course-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CourseListComponent implements OnInit, OnDestroy {
  readonly facade = inject(CoursesFacade);
  private readonly modal  = inject(ConfirmModalService);
  private readonly router = inject(Router);

  // ── State ──────────────────────────────────────────────────────────────────
  showAdvancedFilters = false;
  
  private readonly fb = inject(FormBuilder);
  filterForm: FormGroup = this.fb.group({
    q: [''],
    courseName: [''],
    instructorName: [''],
    category: [''],
    status: [''],
    duration: [''],
    price: [''],
    courseId: [''],
    sortOrder: ['']
  });

  get activeFiltersCount(): number {
    const { q, ...specificFilters } = this.filterForm.value;
    return Object.values(specificFilters).filter(v => v !== null && v !== '').length;
  }

  toggleAdvancedFilters(): void {
    this.showAdvancedFilters = !this.showAdvancedFilters;
  }

  // Local queryParams logic
  queryParams: CourseQueryParams = {
    page:  1,
    limit: 5,
    q:     '',
    status: '',
  };

  // ── Table columns ──────────────────────────────────────────────────────────
  readonly columns: TableColumn[] = [
    { key: 'id',             label: '#'              },
    { key: 'courseName',     label: 'Course Name',   sortable: true },
    { key: 'instructorName', label: 'Instructor'     },
    { key: 'category',       label: 'Category'       },
    { key: 'duration',       label: 'Duration (h)',  sortable: true },
    { key: 'price',          label: 'Price',         sortable: true, type: 'currency' },
    { key: 'status',         label: 'Status',        type: 'badge'  },
    { key: 'createdDate',    label: 'Created',       sortable: true, type: 'date'    },
  ];

  // ── Action buttons (rendered INSIDE each table row) ────────────────────────
  readonly rowActions: RowAction[] = [
    { label: 'Edit',   icon: 'edit',   action: 'edit',   class: 'secondary' },
    { label: 'Delete', icon: 'delete', action: 'delete', class: 'danger'    },
  ];

  get currentSort(): SortState {
    return { field: this.queryParams.sort ?? '', order: this.queryParams.order ?? 'asc' };
  }

  readonly statuses = Object.values(CourseStatus);

  // ── Lifecycle ──────────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.loadCourses();
  }

  ngOnDestroy(): void { /* required by OnDestroy contract */ }

  // ── Data ───────────────────────────────────────────────────────────────────
  loadCourses(): void {
    this.facade.loadCourses(this.queryParams);
  }

  applyFilters(): void {
    const filters = this.filterForm.getRawValue();
    const { sortOrder, ...otherFilters } = filters;
    
    let sort = this.queryParams.sort;
    let order = this.queryParams.order;

    if (sortOrder === 'recent') {
      sort = 'createdDate';
      order = 'desc';
    } else if (sortOrder === '' && sort === 'createdDate' && order === 'desc') {
      sort = undefined;
      order = undefined;
    }

    this.queryParams = { 
      ...this.queryParams, 
      ...otherFilters,
      sort,
      order,
      page: 1 
    };
    this.loadCourses();
  }

  clearFilters(): void {
    this.filterForm.reset({
      q: '',
      courseName: '',
      instructorName: '',
      category: '',
      status: '',
      duration: '',
      price: '',
      courseId: '',
      sortOrder: ''
    });
    this.applyFilters();
  }

  // ── Events ─────────────────────────────────────────────────────────────────
  onSort(sort: SortState): void {
    this.queryParams = { ...this.queryParams, sort: sort.field as keyof Course, order: sort.order, page: 1 };
    
    if (sort.field === 'createdDate' && sort.order === 'desc') {
      this.filterForm.patchValue({ sortOrder: 'recent' }, { emitEvent: false });
    } else {
      this.filterForm.patchValue({ sortOrder: '' }, { emitEvent: false });
    }

    this.loadCourses();
  }

  onPageChange(page: number): void {
    this.queryParams = { ...this.queryParams, page };
    this.loadCourses();
  }

  onPageSizeChange(limit: number): void {
    this.queryParams = { ...this.queryParams, limit, page: 1 };
    this.loadCourses();
  }

  onRowClick(course: Course): void {
    this.router.navigate(['/courses', course.id]);
  }

  onActionClick(event: { action: string; row: Course }): void {
    if (event.action === 'edit')   this.editCourse(event.row);
    if (event.action === 'delete') this.deleteCourse(event.row);
  }

  onAddCourse(): void {
    this.router.navigate(['/courses/new']);
  }

  private editCourse(course: Course): void {
    this.router.navigate(['/courses', course.id, 'edit']);
  }

  private async deleteCourse(course: Course): Promise<void> {
    const confirmed = await this.modal.open({
      title:        'Delete Course',
      message:      `Are you sure you want to delete "${course.courseName}"? This cannot be undone.`,
      confirmLabel: 'Yes, Delete',
      cancelLabel:  'Cancel',
      danger:       true,
    });

    if (!confirmed) return;

    this.facade.deleteCourse(course.id, course.courseName).subscribe({
      next: () => {
        this.loadCourses();
      }
    });
  }
}
