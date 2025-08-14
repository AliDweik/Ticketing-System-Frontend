import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginModel, RegisterModel } from '../models/Request.Model';
import { enviroments } from '../../enviroments';
import { Constant } from '../constant/Constant';
import { LoginResponse } from '../models/Repsonse.Model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http:HttpClient){}

  login(obj:LoginModel):Observable <LoginResponse>{
    return this.http.post<LoginResponse>(enviroments.API_URL+Constant.API_END_POINT.LOGIN, obj)
  }

  register(obj:RegisterModel):Observable <any>{
    return this.http.post(enviroments.API_URL+Constant.API_END_POINT.REGISTER, obj)
  }
}
