import { Component } from '@angular/core';
import {  FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../Service/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

userRegisterForm: FormGroup;

constructor(private _userService: UserService,private _router: Router) {

  this.userRegisterForm = new FormGroup({
    id: new FormControl(''),
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    userImg: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl('')
  });
}

register(){
  this._userService.addUser(this.userRegisterForm.value).subscribe(user => {
    this._router.navigate(['/Login']);
  });
}

get name() {
  return this.userRegisterForm.get('name');
}








}
