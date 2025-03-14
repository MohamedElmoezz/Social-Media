import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IPost } from '../../../Models/ipost';
import { ApiPostService } from '../../../Service/api-post-service';

@Component({
  selector: 'app-edit-post',
  templateUrl: './edit-post.component.html',
  styleUrl: './edit-post.component.css'
})
export class EditPostComponent implements OnInit {

editPostForm: FormGroup;
postId!: string;
post: IPost = {} as IPost;

constructor(private route: ActivatedRoute, private _postService : ApiPostService ,private _router: Router) {
  this.editPostForm = new FormGroup({
    body: new FormControl('', Validators.required),
    postImg: new FormControl('')
  });

}
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.postId = params.get('id')!;
      });

    this._postService.GetPostById(this.postId).subscribe(post => {
      this.post = post;
      this.getPostData();
    });

    // this.editPostForm.setValue({
    //   body: this.post.body,
    //   postImg: this.post.postImg
    // });
   
  }


  getPostData(){
    this.editPostForm.get('body')?.setValue(this.post.body);
    this.editPostForm.get('postImg')?.setValue(this.post.postImg);  
  }

editPost() {
  this.post.id = this.postId;
  this.post.body = this.editPostForm.value.body;
  this.post.postImg = this.editPostForm.value.postImg;
  this._postService.EditPost(this.post).subscribe(post => {
    this._router.navigate(['/Post']);
  });
}



}
