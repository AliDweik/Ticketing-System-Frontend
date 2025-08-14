import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../../core/services/ticket';
import { Router } from '@angular/router';
import { Ticket, TicketResponse } from '../../core/models/Repsonse.Model';
import { MatTableModule} from "@angular/material/table";

@Component({
  selector: 'app-tickets-client',
  imports: [FormsModule,MatTableModule],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css'
})
export class TicketsSupports {
  
  tickets:Ticket[]= [];
  displayedColumns: string[] = ['Title', 'Status', 'Created By', 'Assigned To', 'Created At', 'Last Update At', 'Closed At'];
    
  constructor(private ticketService:TicketService, private router: Router){}
  
  getTickets(){
    this.ticketService.getTickets().subscribe({
      next:(tickets:Ticket[]) =>{
        this.tickets = tickets;
      }
    });
  }
    
    /*
    ((res:TicketResponse)=>{
      this.ticket = {
        id: res.id,
        title: res.title,
        assignedToId: res.assignedToId,
        problemDescription:res.problemDescription,
        closedAt:res.closedAt,
        lastUpdateAt:res.lastUpdateAt,
        createdAt:res.createdAt,
        status:res.status,
        createdById:res.createdById,
        productId:res.productId
      }
      //this.router.navigateByUrl('tickets');
    },err=>{
      alert("Username Or Password is incorrect")
    });
  }*/
}
