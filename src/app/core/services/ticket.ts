import { Component, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TicketResponse } from '../models/Repsonse.Model';
import { enviroments } from '../../enviroments';
import { Constant } from '../constant/Constant';
import { Observable } from 'rxjs';
import { TicketRequest } from '../models/Request.Model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  constructor(private http:HttpClient){}

  getTickets():Observable <TicketResponse[]>{
    return this.http.get<TicketResponse[]>(enviroments.API_URL+Constant.API_END_POINT.GET_TICKETS)
  }

  createTicket(obj:TicketRequest):Observable<any>{
    return this.http.post(enviroments.API_URL+Constant.API_END_POINT.CREATE_TICKET,obj);
  }
}
