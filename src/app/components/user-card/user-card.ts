import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

// user card component - displays basic user info
// subscribes to the user service to get data
@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-card.html',
  styleUrl: './user-card.scss',
})
export class UserCard {

  // holds the user data from service
  user!: User;

  // inject user service and subscribe to get user data
  constructor(private userService: UserService){
    this.userService.user$.subscribe(u => this.user = u);
  }

}
