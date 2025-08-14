import { Component } from '@angular/core';
import { User } from '../../core/models/Repsonse.Model';
import { UserService } from '../../core/services/user';
import { MatTableModule} from "@angular/material/table";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users-admin',
  imports: [MatTableModule, FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class UsersAdmin {

  clients:User[]= [];
  supports:User[]= [];
  displayedColumns: string[] = ['Id', 'Full Name', 'Email', 'Mobile Number', 'Address', 'User Type', 'Date Of Birth','Created At'];

  constructor(private userService:UserService){}
  
  getClients(){
    this.userService.getClients().subscribe({
      next:(clients:User[]) =>{
        this.clients = clients;
      }
    });
  }

  getSupports(){
    this.userService.getSupports().subscribe({
      next:(supports:User[]) =>{
        this.supports = supports;
      }
    });
  }

}
