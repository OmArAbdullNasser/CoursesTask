import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { BreadcrumbComponent } from './breadcrumb.component';
import { By } from '@angular/platform-browser';

describe('BreadcrumbComponent', () => {
  let component: BreadcrumbComponent;
  let fixture: ComponentFixture<BreadcrumbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbComponent, RouterTestingModule],
    }).compileComponents();
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should render breadcrumb items', () => {
    component.items = [
      { label: 'Home', route: '/' },
      { label: 'Courses', route: '/courses' },
      { label: 'Details' },
    ];
    fixture.detectChanges();
    const items = fixture.debugElement.queryAll(By.css('.breadcrumb__item'));
    expect(items.length).toBe(3);
  });

  it('should render links for items with route, plain text for last item', () => {
    component.items = [
      { label: 'Home', route: '/' },
      { label: 'Details' },
    ];
    fixture.detectChanges();
    const links = fixture.debugElement.queryAll(By.css('a'));
    expect(links.length).toBeGreaterThanOrEqual(1);
    expect(links[0].nativeElement.textContent).toContain('Home');
  });
});
