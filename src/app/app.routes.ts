import { Routes } from '@angular/router';
import { HomeComponent } from '../components/home/home.component';
import { RteComponent } from '../components/rich-text-editor/rte.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'rich-text-editor', component: RteComponent },
  { path: '**', redirectTo: '' }
];