import { Routes } from '@angular/router';
import { SessionDetailComponent } from './features/sessions/pages/session-detail/session-detail.component';
import { SessionsListComponent } from './features/sessions/pages/sessions-list/sessions-list.component';


export const routes: Routes = [
    { path: '', redirectTo: '/sessions', pathMatch: 'full' },
    { path: 'sessions', component: SessionsListComponent },
    { path: 'sessions/:id', component: SessionDetailComponent }
  ];
  