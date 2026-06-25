import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { PageHeaderComponent } from './page-header.component';
import { By } from '@angular/platform-browser';

describe('PageHeaderComponent', () => {
  let component: PageHeaderComponent;
  let fixture: ComponentFixture<PageHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageHeaderComponent, RouterTestingModule],
    }).compileComponents();
    fixture = TestBed.createComponent(PageHeaderComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should display title text', () => {
    component.title = 'Courses';
    fixture.detectChanges();
    const el = fixture.debugElement.query(By.css('.page-header__title'));
    expect(el.nativeElement.textContent).toContain('Courses');
  });

  it('should display subtitle when provided', () => {
    component.title = 'Courses';
    component.subtitle = 'Manage your catalog';
    fixture.detectChanges();
    const el = fixture.debugElement.query(By.css('.page-header__subtitle'));
    expect(el.nativeElement.textContent).toContain('Manage your catalog');
  });
});
