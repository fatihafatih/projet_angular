import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly CREDENTIALS = { username: 'admin', password: '1234' };
  private _isLoggedIn = new BehaviorSubject<boolean>(
    localStorage.getItem('devfolio_auth') === 'true'
  );

  isLoggedIn$ = this._isLoggedIn.asObservable();
  get isLoggedIn(): boolean { return this._isLoggedIn.getValue(); }

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    if (username === this.CREDENTIALS.username && password === this.CREDENTIALS.password) {
      this._isLoggedIn.next(true);
      localStorage.setItem('devfolio_auth', 'true');
      return true;
    }
    return false;
  }

  logout(): void {
    this._isLoggedIn.next(false);
    localStorage.removeItem('devfolio_auth');
    this.router.navigate(['/login']);
  }
}
