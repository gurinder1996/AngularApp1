import {Injectable} from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user';

// service to manage user data across components
// uses BehaviorSubject so components always get the latest value
@Injectable({
    providedIn: 'root'
})
export class UserService {
    // hardcoded user data for now, could come from api later
    private userData: User = {
        name: 'Gurinder Saini',
        age: 29,
        bio: 'Software development student at triOS College. Interested in web development and building cool apps.',
        isOnline: false,
        profilePicture: 'assets/profile.jpg',
        email: 'gurinder.saini@trios.com',
        role: 'Student'
    };

// behaviorsubject holds the current user state
// components subscribe to user$ to get updates
private userSubject = new BehaviorSubject<User>(this.userData);
user$ = this.userSubject.asObservable();

// toggle online and offline status
toggleStatus() {
    this.userData.isOnline = !this.userData.isOnline;
    // spread operator creates a new object so angular detects the change
    this.userSubject.next({...this.userData});
}

// update the bio text
updateBio(newBio: string){
    this.userData.bio = newBio;
    this.userSubject.next({...this.userData});
}

}
