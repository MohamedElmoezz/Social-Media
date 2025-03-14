import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, map, Observable } from 'rxjs';
import { IPost } from '../Models/ipost';
import { environment } from '../../environments/environment.development';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root'
})
export class ApiPostService {

  constructor(private _httpclient:HttpClient, private _userService:UserService) { }


  GetAllPosts():Observable<IPost[]>{

    return this._httpclient.get<IPost[]>(`${environment.baseUrl}/posts`)
  }


  GetPostById(id:string):Observable<IPost>{

    return this._httpclient.get<IPost>(`${environment.baseUrl}/posts/${id}`)

  }

  GetPostUser():Observable<IPost[]>{
    
    return forkJoin({
      posts: this.GetAllPosts(),
      users: this._userService.getAllUsers()
    }).pipe(
      map(({ posts, users }) => {
        const userMap = new Map(users.map(user => [user.id.toString(), user]));
        return posts.map(post => ({
          ...post,
          user: userMap.get(post.userId.toString()) 
        }));
      })
    );
  }

  AddPost(post:IPost):Observable<IPost>{
    return this._httpclient.post<IPost>(`${environment.baseUrl}/posts`,post)
  }

  EditPost(post:IPost):Observable<IPost>{
    return this._httpclient.put<IPost>(`${environment.baseUrl}/posts/${post.id}`,post)
  }

  DeletePost(id:string):Observable<IPost>{
    return this._httpclient.delete<IPost>(`${environment.baseUrl}/posts/${id}`)
  }
}
