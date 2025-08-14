import { Component } from '@angular/core';
import { LoginModel } from '../../core/models/Request.Model';
import { AuthService } from '../../core/services/auth';
import { RegisterModel } from '../../core/models/Request.Model';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerObj:RegisterModel = new RegisterModel();

  constructor(private authService:AuthService, private router:Router){}
  
  onRegister(){
    this.authService.register(this.registerObj).subscribe({
      next: (response) =>{
        alert("Register Success");
        this.router.navigateByUrl('login');
      },
      error: (error)=>{
        alert("Something went wrong")
      }
    });
  }
}
