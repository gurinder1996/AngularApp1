import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// interface for status state object
export interface UserStatusState {
  isOnline: boolean;
}

// separate service just for status management
// keeps it independent from the main user service
@Injectable({ providedIn: 'root' })
export class UserStatusService {
  // start as online by default
  private statusSubject = new BehaviorSubject<UserStatusState>({ isOnline: true });
  // observable that components can subscribe to
  isOnline$ = this.statusSubject.asObservable();

  // flip the status between online and offline
  toggleStatus() {
    const current = this.statusSubject.value;
    const next = { isOnline: !current.isOnline };
    this.statusSubject.next(next);
  }
}
