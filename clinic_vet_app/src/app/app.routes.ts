import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';
import { OwnerComponent } from './users/owner/owner.component';
import { VeterinarianComponent } from './users/veterinarian/veterinarian.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'owner', component: OwnerComponent },
  { path: 'veterinarian', component: VeterinarianComponent },
  { path: '', redirectTo: '/owner', pathMatch: 'full' },
];
