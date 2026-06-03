import { Routes } from '@angular/router';
import { Suma } from './suma/suma';
import { FactorialComponent } from './factorial.component/factorial.component';

export const routes: Routes = [
    { path: '', redirectTo: 'suma', pathMatch: 'full' },
  { path: 'suma', component: Suma },
  { path: 'factorial', component: FactorialComponent }
];
