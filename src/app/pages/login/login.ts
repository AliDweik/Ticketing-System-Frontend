import { Component } from '@angular/core';
import { LoginModel } from '../../core/models/Request.Model';
import { AuthService } from '../../core/services/auth';
import { LoginResponse } from '../../core/models/Repsonse.Model';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginObj: LoginModel = new LoginModel();

  constructor(private authService:AuthService, private router: Router){}
  
  onLogin(){
    this.authService.login(this.loginObj).subscribe((res:LoginResponse)=>{
      alert("Login Success");
      localStorage.setItem('token',res.token);
      localStorage.setItem('userId',res.user.userId); 
      if(res.user.roles[0] == 'Admin'){
        this.router.navigateByUrl('admin');
      }else if(res.user.roles[0] == 'Client'){
        this.router.navigateByUrl('Client');
      }else{
        this.router.navigateByUrl('support');
      }
    },err=>{
      alert("Username Or Password is incorrect")
    });
  }
}
