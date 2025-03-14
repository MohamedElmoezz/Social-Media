import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../Service/auth.service';
import { Router } from '@angular/router';
import { UserService } from '../../Service/user.service';
import { IUser } from '../../Models/iuser';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  userLoginForm: FormGroup;
  
  users:IUser[] = [];

  isloggedIn: boolean = false;

  constructor(private _authService: AuthService, private _router: Router, private _userService: UserService) {
    this.userLoginForm = new FormGroup({
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    });
  }
  ngOnInit(): void {
    this._userService.getAllUsers().subscribe(users => {
      this.users = users;
      console.log(this.users);
    });

  }




  // login() {
  //   this._authService.login(this.userLoginForm.value.email, this.userLoginForm.value.password);

  //   if (this._authService.getUserLoggedIn()) {
  //     this._router.navigate(['/post']);
  //   }
     
  // }

  login(){

  for (let i = 0; i < this.users.length; i++) {
      
      if(this.users[i].email.toLocaleLowerCase() === this.userLoginForm.value.email.toLocaleLowerCase() && this.users[i].password == this.userLoginForm.value.password){
       
        this._router.navigate(['Post']);
        localStorage.setItem('loggedUser',JSON.stringify(this.users[i]));
        this._authService.authSubjectObs.next(true);
        break;
      }
    
  }

}





}


