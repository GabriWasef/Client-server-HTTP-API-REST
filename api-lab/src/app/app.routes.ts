import { Routes } from '@angular/router';
import { Gatti } from './gatti/gatti';
import { Nasa } from './nasa/nasa';
import { Citazioni } from './citazioni/citazioni';

export const routes: Routes = [
  { path: '', redirectTo: 'gatti', pathMatch: 'full' },
  { path: 'gatti', component: Gatti },
  { path: 'nasa', component: Nasa },
  { path: 'citazioni', component: Citazioni },
  { path: '**', redirectTo: 'gatti' },
];
