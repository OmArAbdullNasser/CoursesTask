import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastComponent } from './toast.component';
import { NotificationService } from '../../../core/services/notification.service';

describe('ToastComponent', () => {
  let component: ToastComponent;
  let fixture: ComponentFixture<ToastComponent>;
  let notifService: NotificationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastComponent],
      providers: [NotificationService],
    }).compileComponents();
    fixture = TestBed.createComponent(ToastComponent);
    component = fixture.componentInstance;
    notifService = TestBed.inject(NotificationService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call dismiss on the service', () => {
    spyOn(notifService, 'dismiss');
    component.dismiss('test-id');
    expect(notifService.dismiss).toHaveBeenCalledWith('test-id');
  });

  it('should track toasts by id', () => {
    const toast = { id: 'abc', message: 'Hello', type: 'info' as const };
    expect(component.trackById(0, toast)).toBe('abc');
  });
});
