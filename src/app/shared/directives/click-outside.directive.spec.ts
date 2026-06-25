import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClickOutsideDirective } from './click-outside.directive';

@Component({
  template: `
    <div class="outside">Outside Element</div>
    <div class="inside" (appClickOutside)="onClickedOutside()">Inside Element</div>
  `,
  imports: [ClickOutsideDirective],
  standalone: true
})
class TestComponent {
  clickedOutsideCount = 0;
  onClickedOutside() {
    this.clickedOutsideCount++;
  }
}

describe('ClickOutsideDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestComponent]
    });
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create an instance', () => {
    expect(component).toBeTruthy();
  });

  it('should emit when clicking outside the element', () => {
    const outsideElement = fixture.nativeElement.querySelector('.outside');
    outsideElement.click();
    expect(component.clickedOutsideCount).toBe(1);
  });

  it('should NOT emit when clicking inside the element', () => {
    const insideElement = fixture.nativeElement.querySelector('.inside');
    insideElement.click();
    expect(component.clickedOutsideCount).toBe(0);
  });
});
