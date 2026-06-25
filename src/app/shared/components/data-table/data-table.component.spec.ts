import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { By } from '@angular/platform-browser';

import { DataTableComponent, TableColumn } from './data-table.component';

const MOCK_COLUMNS: TableColumn[] = [
  { key: 'id',         label: '#'           },
  { key: 'courseName', label: 'Name',   sortable: true },
  { key: 'price',      label: 'Price',  sortable: true, type: 'currency' },
  { key: 'status',     label: 'Status', type: 'badge'  },
];

const MOCK_DATA = [
  { id: 1, courseName: 'Angular Masterclass', price: 49.99, status: 'Active'   },
  { id: 2, courseName: 'RxJS Deep Dive',      price: 39.99, status: 'Draft'    },
  { id: 3, courseName: 'Node.js API',         price: 44.99, status: 'Archived' },
];

describe('DataTableComponent', () => {
  let component: DataTableComponent;
  let fixture:   ComponentFixture<DataTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTableComponent, CommonModule],
    }).compileComponents();

    fixture   = TestBed.createComponent(DataTableComponent);
    component = fixture.componentInstance;
    component.columns = MOCK_COLUMNS;
    component.data    = MOCK_DATA;
    component.loading = false;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render correct number of data rows', () => {
    const rows = fixture.debugElement.queryAll(By.css('tbody tr.table__row'));
    expect(rows.length).toBe(3);
  });

  it('should render correct column headers', () => {
    const headers = fixture.debugElement.queryAll(By.css('thead th'));
    expect(headers.length).toBe(4);
    expect(headers[1].nativeElement.textContent).toContain('Name');
  });

  it('should emit sortChange with asc order when a sortable header is clicked', () => {
    let emitted: any;
    component.sortChange.subscribe(e => (emitted = e));
    const nameHeader = fixture.debugElement.queryAll(By.css('thead th'))[1];
    nameHeader.nativeElement.click();
    expect(emitted).toEqual({ field: 'courseName', order: 'asc' });
  });

  it('should emit sortChange with desc order when same header clicked twice', () => {
    let emitted: any;
    component.sortChange.subscribe(e => (emitted = e));
    component.currentSort = { field: 'courseName', order: 'asc' };
    const nameHeader = fixture.debugElement.queryAll(By.css('thead th'))[1];
    nameHeader.nativeElement.click();
    expect(emitted).toEqual({ field: 'courseName', order: 'desc' });
  });

  it('should NOT emit sortChange when a non-sortable header is clicked', () => {
    let emitted: any;
    component.sortChange.subscribe(e => (emitted = e));
    const idHeader = fixture.debugElement.queryAll(By.css('thead th'))[0];
    idHeader.nativeElement.click();
    expect(emitted).toBeUndefined();
  });

  it('should show empty row message when data is empty', () => {
    component.data = [];
    fixture.detectChanges();
    const emptyRow = fixture.debugElement.query(By.css('.table__empty'));
    expect(emptyRow).toBeTruthy();
    expect(emptyRow.nativeElement.textContent).toContain('No records found');
  });

  it('should show skeleton rows when loading is true', () => {
    component.loading = true;
    fixture.detectChanges();
    const skeletonRows = fixture.debugElement.queryAll(By.css('tbody tr.skeleton-row'));
    expect(skeletonRows.length).toBe(5);
  });

  it('should emit rowClick with the correct item when a row is clicked', () => {
    let clickedItem: any;
    component.rowClick.subscribe(item => (clickedItem = item));
    const firstRow = fixture.debugElement.query(By.css('tbody tr.table__row'));
    firstRow.nativeElement.click();
    expect(clickedItem.courseName).toBe('Angular Masterclass');
  });
});
