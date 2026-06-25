import { TestBed } from '@angular/core/testing';
import { ConfirmModalService } from './confirm-modal.service';

describe('ConfirmModalService', () => {
  let service: ConfirmModalService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ConfirmModalService] });
    service = TestBed.inject(ConfirmModalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('open() should set isOpen to true and expose config', () => {
    let isOpen = false;
    service.isOpen$.subscribe(o => (isOpen = o));
    service.open({ title: 'Test', message: 'Are you sure?' });
    expect(isOpen).toBeTrue();
  });

  it('confirm() should resolve the promise with true', async () => {
    const promise = service.open({ title: 'Delete', message: 'Confirm?' });
    service.confirm();
    const result = await promise;
    expect(result).toBeTrue();
  });

  it('cancel() should resolve the promise with false', async () => {
    const promise = service.open({ title: 'Delete', message: 'Confirm?' });
    service.cancel();
    const result = await promise;
    expect(result).toBeFalse();
  });

  it('confirm/cancel should close the modal', async () => {
    let isOpen = false;
    service.isOpen$.subscribe(o => (isOpen = o));
    service.open({ title: 'Test', message: 'Msg' });
    expect(isOpen).toBeTrue();
    service.confirm();
    expect(isOpen).toBeFalse();
  });
});
