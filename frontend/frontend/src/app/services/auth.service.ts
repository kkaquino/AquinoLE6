import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface LoginPostData {
  id_token: string;
  id: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isLoggedIn: boolean = false;
  public redirectUrl: string = '/posts';

  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http.post<LoginPostData>("https://localhost:7081/api/Login/login", {
      username: username,
      password: password
    });
  }
}