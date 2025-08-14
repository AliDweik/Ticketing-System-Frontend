import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { UsersAdmin } from './admin pages/users/users';
import { TicketsAdmin } from './admin pages/tickets/tickets';
import { DashboardAdmin } from './admin pages/dashboard/dashboard';
import { LayoutAdmin } from './admin pages/layout/layout';
import { LayoutClient } from './client pages/layout/layout';
import { ProductsClient } from './client pages/products/products';
import { TicketsClient } from './client pages/tickets/tickets';
import { CreateTicketClient } from './client pages/create-ticket/create-ticket';
import { LayoutSupport } from './support pages/layout/layout';
import { TicketsSupports } from './support pages/tickets/tickets';

export const routes: Routes = [
    {
        path:'',
        redirectTo: 'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component: Login
    },
    {
        path:'register',
        component:Register
    },
    {
        path:'admin',
        component:LayoutAdmin,
        children:[
            {
                path:'dashboard-admin',
                component:DashboardAdmin
            },
            {
                path:'tickets-admin',
                component:TicketsAdmin
            },
            {
                path:'users-admin',
                component:UsersAdmin
            }
        ]
    },
    {
        path:'client',
        component:LayoutClient,
        children:[
            {
                path:'products-client',
                component:ProductsClient
            },
            {
                path:'tickets-client',
                component:TicketsClient
            },
            {
                path:'create-ticket-client',
                component:CreateTicketClient
            }
        ]
    },
    {
        path:'support',
        component:LayoutSupport,
        children:[
            {
                path:'tickets-support',
                component:TicketsSupports
            }
        ]
    }
];
