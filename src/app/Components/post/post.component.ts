import { Component, OnInit } from '@angular/core';
import { ApiPostService } from '../../Service/api-post-service';
import { IPost } from '../../Models/ipost';
import { UserService } from '../../Service/user.service';
import { IUser } from '../../Models/iuser';
import { forkJoin, map, Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent implements OnInit {

posts:(IPost[] & { user?: IUser }) = {} as IPost[];

  constructor(private _apiPostService: ApiPostService,
     private _userService: UserService, private _postService:ApiPostService, private _router:Router) {}

ngOnInit(): void {

  this._apiPostService.GetPostUser().subscribe(posts => {
    this.posts = posts;
  });
  
}

removePost(postId: string) {  
  this.posts = this.posts.filter(post => post.id !== postId);
}





  // ngOnInit() {
  //   this._apiPostService.GetAllPosts().subscribe(posts => {
  //     this.posts = posts.map(post => ({ ...post, user:  {} as IUser }));
  //     this.loadUsers();
  //   });
  // }

  // loadUsers() {
  //   this.posts.forEach(post => {
  //     this._userService.getUserById(post.userId).subscribe(user => {
  //       post.user = user;
  //     });
  //   });
  // }













}
