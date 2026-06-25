import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { PaginationComponent } from './pagination.component';

describe('PaginationComponent', () => {
  let component: PaginationComponent;
  let fixture: ComponentFixture<PaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationComponent, CommonModule],
    }).compileComponents();
    fixture = TestBed.createComponent(PaginationComponent);
    component = fixture.componentInstance;
    component.totalItems = 25;
    component.pageSize = 5;
    component.totalPages = 5;
    component.currentPage = 1;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('startItem should return correct first item index', () => {
    component.currentPage = 2;
    expect(component.startItem).toBe(6);
  });

  it('endItem should return correct last item index', () => {
    component.currentPage = 2;
    expect(component.endItem).toBe(10);
  });

  it('startItem should return 0 when totalItems is 0', () => {
    component.totalItems = 0;
    expect(component.startItem).toBe(0);
  });

  it('pages should return simple array when totalPages <= 7', () => {
    component.totalPages = 5;
    const pages = component.pages;
    expect(pages).toEqual([1, 2, 3, 4, 5]);
  });

  it('pages should include ellipsis for large page counts', () => {
    component.totalPages = 20;
    component.currentPage = 10;
    const pages = component.pages;
    expect(pages).toContain('...');
  });

  it('goTo() should emit pageChange with correct page number', () => {
    let emitted: number | undefined;
    component.pageChange.subscribe(p => (emitted = p));
    component.goTo(3);
    expect(emitted).toBe(3);
  });

  it('goTo() should not emit for "..."', () => {
    let emitted = false;
    component.pageChange.subscribe(() => (emitted = true));
    component.goTo('...');
    expect(emitted).toBeFalse();
  });

  it('goTo() should not emit for out-of-range page', () => {
    let emitted = false;
    component.pageChange.subscribe(() => (emitted = true));
    component.goTo(0);
    expect(emitted).toBeFalse();
    component.goTo(100);
    expect(emitted).toBeFalse();
  });

  it('onPageSizeChange() should emit pageSizeChange', () => {
    let emitted: number | undefined;
    component.pageSizeChange.subscribe(s => (emitted = s));
    const event = { target: { value: '10' } } as unknown as Event;
    component.onPageSizeChange(event);
    expect(emitted).toBe(10);
  });
});
