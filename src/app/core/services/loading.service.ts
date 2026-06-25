import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private _requestCount = 0;
  private _loading$     = new BehaviorSubject<boolean>(false);

  /** Observable that components subscribe to */
  readonly loading$: Observable<boolean> = this._loading$.asObservable();

  show(): void {
    this._requestCount++;
    if (this._requestCount === 1) {
      this._loading$.next(true);
    }
  }

  hide(): void {
    this._requestCount = Math.max(0, this._requestCount - 1);
    if (this._requestCount === 0) {
      this._loading$.next(false);
    }
  }
}
