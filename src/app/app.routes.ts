import { Routes } from '@angular/router';
import { EmployeeForm } from './employee-form/employee-form';
import { EmployeeList } from './employee-list/employee-list';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { authGuard } from './auth-guard';
import { Attendance } from './attendance/attendance';
import { LeaveManagement} from './leave-management/leave-management';
import { Department } from './department/department';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },

  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },

  { path: 'employees', component: EmployeeList, canActivate: [authGuard] },

  { path: 'add-employee', component: EmployeeForm, canActivate: [authGuard] },

  { path: 'attendance', component: Attendance, canActivate: [authGuard] },

  {path: 'leave-management', component: LeaveManagement, canActivate: [authGuard]},

  {path: 'department', component: Department, canActivate: [authGuard]}

];