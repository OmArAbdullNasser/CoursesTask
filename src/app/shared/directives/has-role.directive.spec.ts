import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HasRoleDirective } from './has-role.directive';
import { AuthService } from '../../core/services/auth.service';

@Component({
  template: `
    <div *appHasRole="'admin'" class="admin-content">Admin Only</div>
  `,
  imports: [HasRoleDirective],
  standalone: true
})
class TestComponent {}

describe('HasRoleDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let mockAuthService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    mockAuthService = jasmine.createSpyObj('AuthService', ['getCurrentUser']);

    TestBed.configureTestingModule({
      imports: [TestComponent],
      providers: [
        { provide: AuthService, useValue: mockAuthService }
      ]
    });
  });

  it('should create an instance', () => {
    mockAuthService.getCurrentUser.and.returnValue({ id: 1, name: 'Admin', email: 'admin@test.com', role: 'admin', token: 'token' });
    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show element when user has the required role', () => {
    mockAuthService.getCurrentUser.and.returnValue({ id: 1, name: 'Admin', email: 'admin@test.com', role: 'admin', token: 'token' });
    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    
    const element = fixture.nativeElement.querySelector('.admin-content');
    expect(element).toBeTruthy();
    expect(element.textContent).toContain('Admin Only');
  });

  it('should hide element when user lacks the required role', () => {
    mockAuthService.getCurrentUser.and.returnValue({ id: 2, name: 'User', email: 'user@test.com', role: 'user', token: 'token' });
    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    
    const element = fixture.nativeElement.querySelector('.admin-content');
    expect(element).toBeNull();
  });

  it('should handle missing user gracefully (hide element)', () => {
    mockAuthService.getCurrentUser.and.returnValue(null as any);
    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    
    const element = fixture.nativeElement.querySelector('.admin-content');
    expect(element).toBeNull();
  });
});
