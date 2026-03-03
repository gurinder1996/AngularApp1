// user interface to define the shape of our user data
// used by the service and components
export interface User{
    name: string;
    age: number;
    bio: string;
    isOnline: boolean;
    profilePicture: string;
    email: string;
    role: 'Student' | 'Instructor' | 'Admin';
}
