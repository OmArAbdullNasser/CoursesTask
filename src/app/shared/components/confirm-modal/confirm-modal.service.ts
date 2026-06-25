import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { take, map } from 'rxjs/operators';

export interface ConfirmModalConfig {
  title:         string;
  message:       string;
  confirmLabel?: string;
  cancelLabel?:  string;
  danger?:       boolean;
}

interface ModalState {
  isOpen:  boolean;
  config:  ConfirmModalConfig | null;
  resolve: ((value: boolean) => void) | null;
}

@Injectable({ providedIn: 'root' })
export class ConfirmModalService {
  private _state$ = new BehaviorSubject<ModalState>({
    isOpen:  false,
    config:  null,
    resolve: null,
  });

  readonly state$: Observable<ModalState> = this._state$.asObservable();
  readonly isOpen$  = this._state$.pipe(map(s => s.isOpen));
  readonly config$  = this._state$.pipe(map(s => s.config));

  /**
   * Opens the confirmation modal and returns a Promise<boolean>.
   * true  = user confirmed
   * false = user cancelled
   */
  open(config: ConfirmModalConfig): Promise<boolean> {
    return new Promise<boolean>(resolve => {
      this._state$.next({ isOpen: true, config, resolve });
    });
  }

  confirm(): void {
    const { resolve } = this._state$.value;
    resolve?.(true);
    this._close();
  }

  cancel(): void {
    const { resolve } = this._state$.value;
    resolve?.(false);
    this._close();
  }

  private _close(): void {
    this._state$.next({ isOpen: false, config: null, resolve: null });
  }
}
