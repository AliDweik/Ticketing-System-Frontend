export interface LoginResponse{
  token: string,
  user: {
    userName: string,
    userId:string,
    roles: string[]
  }
}

export interface TicketResponse {
  id: string
  title: string
  problemDescription: string
  status: string
  createdAt: string
  lastUpdateAt: string
  closedAt: any
  assignedToId: any
  createdById: string
  productId: string
}

export class Ticket {
  id: string
  title: string
  problemDescription: string
  status: string
  createdAt: string
  lastUpdateAt: string
  closedAt: any
  assignedToId: any
  createdById: string
  productId: string
  constructor(){
    this.id = '';
    this.title = '';
    this.problemDescription = '';
    this.status = '';
    this.createdAt = '';
    this. lastUpdateAt = '';
    this.createdById = '';
    this.productId = '';
  }
}


export interface UserResponse {
  id: string
  fullName: string
  email: string
  mobileNumber: string
  address: string
  userType: number
  dateOfBirth: string
  createdAt: string
}

export class User{
  id: string
  fullName: string
  email: string
  mobileNumber: string
  address: string
  userType: number
  dateOfBirth: string
  createdAt: string
  constructor(){
    this.id = ''
    this.fullName = ''
    this.email = ''
    this.mobileNumber = ''
    this.address = ''
    this.userType = 3
    this.dateOfBirth =''
    this.createdAt = ''
  }
}
