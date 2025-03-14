import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IUser } from '../Models/iuser';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private _httpClient: HttpClient) {}

  getUserById(userId: number): Observable<IUser> {
    return this._httpClient.get<IUser>(`${environment.baseUrl}/users/${userId}`);
  }

  getAllUsers(): Observable<IUser[]> {
    return this._httpClient.get<IUser[]>(`${environment.baseUrl}/users`);
  }

  addUser(user: IUser): Observable<IUser> {
    return this._httpClient.post<IUser>(`${environment.baseUrl}/users`, user);
  }

  getUserByEmailAndPassword(email: string, password: string): Observable<IUser> {
    return this._httpClient.get<IUser>(`${environment.baseUrl}/users?email=${email}&password=${password}`);
  }
}
