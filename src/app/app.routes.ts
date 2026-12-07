import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { ConferenceList } from './features/conference/conference-list/conference-list';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},

    {path:'conferences', loadComponent: () => import('./features/conference/conference-list/conference-list').then(m => m.ConferenceList)},

   // {path: 'notfound', loadComponent: () => import('./core/not-found/not-found').then(m => m.NotFound)},

];
