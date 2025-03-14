import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../Service/auth.service';

export const pathGuardGuard: CanActivateFn = (route, state) => {
  const _authService = inject(AuthService);
  const _router = inject(Router);

  if(_authService.authSubjectObs.value === true){
    return true;
  }
  else{
    _router.navigate(['/Login']);
    return false;

  }

};
