import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmptyStateComponent } from './empty-state.component';
import { By } from '@angular/platform-browser';

describe('EmptyStateComponent', () => {
  let component: EmptyStateComponent;
  let fixture: ComponentFixture<EmptyStateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmptyStateComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(EmptyStateComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should display title and subtitle', () => {
    component.title = 'No courses';
    component.subtitle = 'Try adding one.';
    fixture.detectChanges();
    const el = fixture.nativeElement;
    expect(el.textContent).toContain('No courses');
    expect(el.textContent).toContain('Try adding one.');
  });

  it('should show action button when actionLabel is provided', () => {
    component.actionLabel = 'Add Course';
    fixture.detectChanges();
    const btn = fixture.debugElement.query(By.css('button'));
    expect(btn).toBeTruthy();
    expect(btn.nativeElement.textContent).toContain('Add Course');
  });

  it('should emit actionClick when button is clicked', () => {
    component.actionLabel = 'Add Course';
    fixture.detectChanges();
    let emitted = false;
    component.actionClick.subscribe(() => (emitted = true));
    const btn = fixture.debugElement.query(By.css('button'));
    btn.nativeElement.click();
    expect(emitted).toBeTrue();
  });
});
