import { Injectable } from '@angular/core';
import { UserService } from './user.service';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

   authSubjectObs: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(this.getUserLoggedIn());

  constructor(private _userService: UserService) {
    
    if(localStorage.getItem('loggedUser')){
      this.authSubjectObs.next(true);
    }
  }

  // login(email: string, password: string) {
  //   this._userService.getUserByEmailAndPassword(email, password).subscribe(user => {
  //     if (user) {
  //       localStorage.setItem('isLoggedIn', JSON.stringify(user));
  //       this.authSubjectObs.next(true);
  //     } 
  //   });
  // }

  logout() {
    localStorage.removeItem('loggedUser');
    this.authSubjectObs.next(false);
  }

  getUserLoggedIn(): boolean {
    return localStorage.getItem('loggedUser') ? true : false;
  }

  getAuthSubjectObs(): Observable<boolean> {
    return this.authSubjectObs.asObservable();
  }

}
