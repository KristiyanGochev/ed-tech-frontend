import { Routes } from '@angular/router';
import { AssessmentPage } from './pages/assessment-page/assessment-page';
import { ReportsPage } from './pages/reports-page/reports-page';

export const routes: Routes = [
  {
    path: '',
    component: AssessmentPage
  },
  {
    path: 'reports',
    component: ReportsPage
  },
  {
    path: '**',
    redirectTo: ''
  }
];
