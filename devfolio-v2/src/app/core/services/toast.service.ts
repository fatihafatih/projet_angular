import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast { id: number; message: string; type: 'success' | 'error' | 'info'; }

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toasts = new BehaviorSubject<Toast[]>([]);
  toasts$ = this._toasts.asObservable();

  private show(message: string, type: Toast['type']): void {
    const id = Date.now();
    this._toasts.next([...this._toasts.getValue(), { id, message, type }]);
    setTimeout(() => this.remove(id), 3500);
  }

  success(msg: string): void { this.show(msg, 'success'); }
  error(msg: string): void { this.show(msg, 'error'); }
  info(msg: string): void { this.show(msg, 'info'); }

  remove(id: number): void {
    this._toasts.next(this._toasts.getValue().filter(t => t.id !== id));
  }
}
