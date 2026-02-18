import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegisterModel, LoginModel } from './model/model';

@Injectable({
  providedIn: 'root'
})
export class DetailsService {

  private apiUrl = 'http://localhost:3000/user'; 

  constructor(private http: HttpClient) { }

  addUser(user: RegisterModel): Observable<RegisterModel> {
    return this.http.post<RegisterModel>(this.apiUrl, user);
  }

  
  getUsers(): Observable<RegisterModel[]> {
    return this.http.get<RegisterModel[]>(this.apiUrl);
  }

   login(user: LoginModel): Observable<RegisterModel[]> {
    return this.http.get<RegisterModel[]>(`${this.apiUrl}?email=${user.email}&password=${user.password}`);
  }
}
