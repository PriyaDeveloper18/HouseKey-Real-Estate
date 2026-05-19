import { Routes } from '@angular/router';
import path from 'node:path';
import { AppComponent } from './app.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { ContactComponent } from './contact/contact.component';
import { HomeComponent } from './home/home.component';
import { FavouriteComponent } from './favourite/favourite.component';
import { ProfileComponent } from './profile/profile.component';
import { PropertiesComponent } from './properties/properties.component';
import { EditsComponent } from './edits/edits.component';
import { SubmitpropertyComponent } from './submitproperty/submitproperty.component';
import { AddressComponent } from './address/address.component';
import { SignupComponent } from './signup/signup.component';
import { RegisterComponent } from './register/register.component';
import { MainpropertyComponent } from './mainproperty/mainproperty.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'aboutus', component: AboutusComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'favourite', component: FavouriteComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'properties', component: PropertiesComponent },
  { path: 'subproperty', component: SubmitpropertyComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'mainproperty', component: MainpropertyComponent },
  { path: 'address', component: AddressComponent },
  { path: 'edit/:id', component: EditsComponent },
];
