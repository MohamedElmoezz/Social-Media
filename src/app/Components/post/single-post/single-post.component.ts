import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IPost } from '../../../Models/ipost';
import { IUser } from '../../../Models/iuser';
import { ApiPostService } from '../../../Service/api-post-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-single-post',
  templateUrl: 'single-post.component.html',
  styleUrl: './single-post.component.css'
})
export class SinglePostComponent {

  @Input() post: (IPost & { user?: IUser }) = {} as IPost;
  @Output() deletedPost = new EventEmitter<string>();

  constructor(private _postService: ApiPostService, private _router: Router) { }


  onDeletePost(id: string) {
    if (confirm("Are you sure you want to delete this post?")) {
      this._postService.DeletePost(id).subscribe(() => {
        this.deletedPost.emit(id.toString());
      });
    }
  }

  // deletePost(id:string) {
  //   this._postService.DeletePost(id).subscribe(() => {
  //     this._router.navigate(['/Posts']);});
  // }

}



