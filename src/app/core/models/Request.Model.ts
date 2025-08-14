export class LoginModel{
    fullName: string;
    password: string;
    constructor(){
        this.fullName = '';
        this.password = '';
    }
}

export class RegisterModel{
  fullName: string
  email: string
  mobileNumber: string
  address: string
  userType: number
  dateOfBirth: string
  password: string
  createdAt: string
  constructor(){
    this.fullName = ''
    this.password = '';
    this.email = ''
    this.mobileNumber = ''
    this.address = ''
    this.userType = 3
    this.dateOfBirth =''
    this.createdAt = ''
  }
}

export class TicketRequest{
    title: string
    problemDescription: string
    createdById: string
    productId: string
    constructor(){
        this.title = '';
        this.problemDescription = '';
        this.createdById = '';
        this.productId = '';
    }
}
