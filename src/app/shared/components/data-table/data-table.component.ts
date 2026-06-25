import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HasRoleDirective } from '../../directives/has-role.directive';

export interface TableColumn {
  key:       string;
  label:     string;
  sortable?: boolean;
  type?:     'text' | 'currency' | 'badge' | 'date' | 'actions' | 'custom';
}

export interface SortState {
  field: string;
  order: 'asc' | 'desc';
}

export interface RowAction {
  label:   string;
  icon?:   string;         // 'edit' | 'delete'
  class?:  string;         // CSS class suffix e.g. 'secondary' | 'danger'
  action:  string;         // identifier emitted in actionClick
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, HasRoleDirective],
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss'],
})
export class DataTableComponent {
  @Input() columns:     TableColumn[] = [];
  @Input() data:        any[]         = [];
  @Input() loading:     boolean       = false;
  @Input() currentSort: SortState     = { field: '', order: 'asc' };
  @Input() rowActions:  RowAction[]   = [];  // NEW: action buttons per row

  @Output() sortChange   = new EventEmitter<SortState>();
  @Output() rowClick     = new EventEmitter<any>();
  @Output() actionClick  = new EventEmitter<{ action: string; row: any }>(); // NEW

  onSort(col: TableColumn): void {
    if (!col.sortable) return;
    const order: 'asc' | 'desc' =
      this.currentSort.field === col.key && this.currentSort.order === 'asc'
        ? 'desc' : 'asc';
    this.sortChange.emit({ field: col.key, order });
  }

  onRowClick(item: any): void {
    this.rowClick.emit(item);
  }

  onAction(action: string, row: any, event: MouseEvent): void {
    event.stopPropagation();
    this.actionClick.emit({ action, row });
  }

  getValue(item: any, key: string): any {
    return key.split('.').reduce((obj, k) => obj?.[k], item);
  }

  getSortIcon(col: TableColumn): string {
    if (!col.sortable) return '';
    if (this.currentSort.field !== col.key) return 'sort-none';
    return this.currentSort.order === 'asc' ? 'sort-asc' : 'sort-desc';
  }

  // Skeletons array for loading state
  readonly skeletonRows = [1, 2, 3, 4, 5];
}
