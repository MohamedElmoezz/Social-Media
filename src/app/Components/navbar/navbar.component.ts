import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { AuthService } from '../../Service/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  isLoggedIn: boolean = false;

  constructor(private _authService: AuthService, private _router:Router) {}

  ngOnInit(): void {
      this._authService.getAuthSubjectObs().subscribe(status => {
        this.isLoggedIn = status
    });
  }

  logout() {
    this._authService.logout();
    this._router.navigate(['/Login']);
  }
}
