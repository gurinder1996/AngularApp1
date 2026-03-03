import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserStatusService } from '../../services/user-status.service';

// status component - shows online or offline
// uses the separate status service with observables
@Component({
  selector: 'app-user-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-status.html',
  styleUrls: ['./user-status.scss'],
})
export class UserStatus {
  // inject the status service
  constructor(private userStatusService: UserStatusService) {}

  // getter to access the observable
  // avoids "used before initialization" error that we ran into
  get isOnline$() {
    return this.userStatusService.isOnline$;
  }

  // called when user clicks the toggle button
  toggle() {
    this.userStatusService.toggleStatus();
  }
}
