import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

// bio component - lets user view and edit their bio
// uses FormsModule for two way binding on the textarea
@Component({
  selector: 'app-user-bio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-bio.html',
  styleUrls: ['./user-bio.scss'],
})
export class UserBio {

  // tracks if we are in edit mode or not
  editing = false;
  // holds the new bio text while editing
  newBio: string = '';

  constructor(private userService: UserService) {}

  // getter for the observable so we can use async pipe in template
  get user$() {
    return this.userService.user$;
  }

  // switch to edit mode and load current bio
  startEdit(user: User) {
    this.editing = true;
    this.newBio = user.bio;
  }

  // cancel editing and reset bio back
  cancelEdit(user: User) {
    this.editing = false;
    this.newBio = user.bio;
  }

  // save the bio through the service
  saveBio() {
    const trimmed = this.newBio.trim();
    this.userService.updateBio(trimmed);
    this.editing = false;
  }
}
