import { Component } from '@angular/core';
import { Ticket } from '../../core/models/Repsonse.Model';
import { TicketRequest } from '../../core/models/Request.Model';
import { TicketService } from '../../core/services/ticket';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Validators } from '@angular/forms';

@Component({
  selector: 'app-create-ticket-client',
  imports: [FormsModule,CommonModule, ReactiveFormsModule],
  templateUrl: './create-ticket.html',
  styleUrl: './create-ticket.css'
})
export class CreateTicketClient {

  ticketForm: FormGroup;

  constructor(private ticketService:TicketService, private router: Router, private fb:FormBuilder){
    this.ticketForm = this.fb.group({
      title: ['', Validators.required],
      problemDescription: ['', Validators.required],
      productId: ['', Validators.required]
    });
  }
  
  createTicket(){
    if (this.ticketForm.invalid) {
      // Mark all fields as touched to show validation messages
      this.ticketForm.markAllAsTouched();
      return;
    }

    const req:TicketRequest = {
      title: this.ticketForm.value.title,
      problemDescription: this.ticketForm.value.problemDescription,
      productId: this.ticketForm.value.productId,
      createdById: localStorage.getItem('userId') || ''
    };
 
    this.ticketService.createTicket(req).subscribe({
      next: (response) => {
        alert('Ticket created successfully');
        this.router.navigateByUrl('tickets');
      },
      error: (err) => {
        alert('Error creating ticket');
        // Handle error (e.g., show error message)
      }
    });
  }
}
