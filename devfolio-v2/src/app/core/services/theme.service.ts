import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private _dark = new BehaviorSubject<boolean>(
    localStorage.getItem('devfolio_theme') === 'dark'
  );
  isDark$ = this._dark.asObservable();
  get isDark(): boolean { return this._dark.getValue(); }

  constructor() { this.applyTheme(this.isDark); }

  toggle(): void {
    const next = !this.isDark;
    this._dark.next(next);
    localStorage.setItem('devfolio_theme', next ? 'dark' : 'light');
    this.applyTheme(next);
  }

  private applyTheme(dark: boolean): void {
    document.body.setAttribute('data-theme', dark ? 'dark' : 'light');
  }
}
