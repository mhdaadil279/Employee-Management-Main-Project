import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Sidebar } from './slidebar/slidebar';
import { EmployeeForm } from './employee-form/employee-form';
import { EmployeeList} from './employee-list/employee-list';

@Component({
  imports: [RouterOutlet, Header, Sidebar, EmployeeForm,EmployeeList],
  selector: 'app-root', 
  styleUrl: './app.css',
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('Employee-management');
}