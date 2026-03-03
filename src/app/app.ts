import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// import all three child components
import { UserCard } from './components/user-card/user-card';
import { UserBio } from './components/user-bio/user-bio';
import { UserStatus } from './components/user-status/user-status';

// root component that holds the dashboard
// imports standalone components so angular knows about them
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    UserCard,
    UserStatus,
    UserBio
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {}
