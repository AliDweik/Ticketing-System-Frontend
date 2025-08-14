import { Injectable } from '@angular/core';
import { enviroments } from '../../enviroments';
import { Constant } from '../constant/Constant';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserResponse } from '../models/Repsonse.Model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http:HttpClient){}

  getSupports():Observable <UserResponse[]>{
    return this.http.get<UserResponse[]>(enviroments.API_URL+Constant.API_END_POINT.GET_SUPPORTS)
  }

  getClients():Observable <UserResponse[]>{
    return this.http.get<UserResponse[]>(enviroments.API_URL+Constant.API_END_POINT.GET_CLIENTS)
  }
}
