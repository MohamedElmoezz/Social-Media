import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './Components/login/login.component';
import { RegisterComponent } from './Components/register/register.component';
import { PostComponent } from './Components/post/post.component';
import { pathGuardGuard } from './Guards/path-guard.guard';
import { AddPostComponent } from './Components/post/add-post/add-post.component';
import { EditPostComponent } from './Components/post/edit-post/edit-post.component';



const routes: Routes = [
  {path:"", redirectTo:"Login", pathMatch:"full"},
  {path:"Post", component:PostComponent, canActivate: [pathGuardGuard]},
  {path:"Post/edit/:id", component:EditPostComponent, canActivate: [pathGuardGuard]},
  {path:"AddPost", component:AddPostComponent, canActivate: [pathGuardGuard]},
  {path:"Login", component:LoginComponent},
  {path:"Register", component:RegisterComponent}
];




@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
