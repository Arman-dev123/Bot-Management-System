// import { Routes } from '@angular/router';
// import { authGuard } from './guards/auth.guard';
// import { guestGuard } from './guards/guest.guard';

// export const routes: Routes = [
//   {
//     path: '',
//     redirectTo: '/dashboard',
//     pathMatch: 'full'
//   },
//   {
//     path: 'login',
//     loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent),
//     canActivate: [guestGuard]
//   },
//   {
//     path: 'register',
//     loadComponent: () => import('./pages/auth/register/register.component').then(m => m.RegisterComponent),
//     canActivate: [guestGuard]
//   },
//   {
//     path: 'dashboard',
//     loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
//     canActivate: [authGuard]
//   },
//   {
//     path: 'bots/create',
//     loadComponent: () => import('./pages/bots/create-bot/create-bot.component').then(m => m.CreateBotComponent),
//     canActivate: [authGuard]
//   },
  
//   {
//     path: 'chat/:botId',
//     loadComponent: () => import('./pages/chat/chat.component').then(m => m.ChatComponent),
//     canActivate: [authGuard]
//   },
//   {
//     path: '**',
//     redirectTo: '/dashboard'
//   }
// ];



import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';

export const routes: Routes = [
{
path:'',
redirectTo:'/dashboard',
pathMatch:'full'
},

{
path:'login',
loadComponent:()=>import('./pages/auth/login/login.component')
.then(m=>m.LoginComponent),
canActivate:[guestGuard]
},

{
path:'register',
loadComponent:()=>import('./pages/auth/register/register.component')
.then(m=>m.RegisterComponent),
canActivate:[guestGuard]
},

{
path:'dashboard',
loadComponent:()=>import('./pages/dashboard/dashboard.component')
.then(m=>m.DashboardComponent),
canActivate:[authGuard]
},

{
path:'bots/create',
loadComponent:()=>import('./pages/bots/create-bot/create-bot.component')
.then(m=>m.CreateBotComponent),
canActivate:[authGuard]
},

{
path:'bots/edit/:id',
loadComponent:()=>import('./pages/bots/edit-bot/edit-bot.component')
.then(m=>m.EditBotComponent),
canActivate:[authGuard]
},

{
path:'bots/view/:id',
loadComponent:()=>import('./pages/bots/bot-detail/bot-detail.component')
.then(m=>m.BotDetailComponent),
canActivate:[authGuard]
},

{
path:'chat/:botId',
loadComponent:()=>import('./pages/chat/chat.component')
.then(m=>m.ChatComponent),
canActivate:[authGuard]
},

{
path:'**',
redirectTo:'/dashboard'
}

];