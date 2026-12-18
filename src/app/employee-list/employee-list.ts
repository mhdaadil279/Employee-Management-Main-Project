import { Component } from '@angular/core';
import { EmployeeService } from '../employee';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {
  constructor(public employeeService: EmployeeService) {}

  deleteEmployee(employeeId: string) {
    if (confirm('Delete this employee?')) {
      this.employeeService.deleteEmployee(employeeId);
    }
  }
}