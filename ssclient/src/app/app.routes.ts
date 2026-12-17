import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Adverts } from './pages/adverts/adverts';
import { Register } from './pages/register/register';
import { UserAdverts } from './pages/user/user-adverts/user-adverts';
import { UserProfile } from './pages/user/user-profile/user-profile';
import { UserMeetingsOffers } from './pages/user/user-offers/user-meetings-offers';


export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'adverts',
    component: Adverts,
  },
  {
    path: 'user-adverts',
    component: UserAdverts,
  },
  {
    path: 'user-profile',
    component: UserProfile,
  },
  {
    path: 'user-meetings-offers',
    component: UserMeetingsOffers,
  },
  {
    path: 'register',
    component: Register,
  },
];
