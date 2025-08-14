import {  HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
//import { RoleService } from './role/role';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  //const roleService = inject(RoleService);
  //const roles = roleService.getRoles();

  const token = localStorage.getItem('token');
   
  if(token){
    var clonedReq;
    
      clonedReq = req.clone({
        setHeaders: {
          Authorization:'Bearer '+token
        }
      });
    
    return next(clonedReq);
  }
  return next(req);
};
