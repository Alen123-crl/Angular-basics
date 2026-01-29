import { Routes } from '@angular/router';
import { Landingpage } from './pages/landingpage/landingpage';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Pnfpage } from './pages/pnfpage/pnfpage';

export const routes: Routes = [
    {
        path:'',component:Landingpage
    },
    {
        path:'login',component:Login
    },
    {
        path:'register',component:Register
    },
    {
        path:'dashboard',component:Dashboard
    },
    {
        path:'**',component:Pnfpage
    }
];
