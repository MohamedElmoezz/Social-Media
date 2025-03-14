import { Component, OnInit } from '@angular/core';
import { ApiPostService } from '../../../Service/api-post-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { IPost } from '../../../Models/ipost';
import { IUser } from '../../../Models/iuser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-post',
  templateUrl: './add-post.component.html',
  styleUrl: './add-post.component.css'
})
export class AddPostComponent implements OnInit {

  addPostForm:FormGroup;

  post: IPost = {
    // id: Math.floor(Math.random()).toFixed().toString(),
    // body: '',
    // postImg: '',
    // isLiked: false,
    // createdOn: new Date(),
    // userId: 0
  } as IPost;

  constructor(private _postService:ApiPostService, private _router:Router) {
    this.addPostForm = new FormGroup({
      body: new FormControl(''),
      postImg: new FormControl('')
    })
  }
  ngOnInit(): void {
    const userJson = localStorage.getItem('loggedUser');
    if (userJson) {
      this.post.userId = JSON.parse(userJson).id;
    }
  }


  addpost(){
      this.post.body = this.addPostForm.value.body;
      this.post.postImg = this.addPostForm.value.postImg;
      this.post.isLiked = false;
      this.post.createdOn = new Date();

      this._postService.AddPost(this.post).subscribe(post => {
        alert("post added successfully");
        this._router.navigate(['/Post']);
      });
  }
  
}
 