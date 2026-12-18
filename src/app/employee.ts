import { Injectable, signal } from '@angular/core';

export interface Employee {
  employeeId: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  salary: number | null;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employeeList = signal<Employee[]>([]);

  employees = this.employeeList.asReadonly();

  addEmployee(employee: Employee) {
    this.employeeList.update(list => [...list, employee]);
  }

  deleteEmployee(employeeId: string) {
    this.employeeList.update(list =>
      list.filter(employee => employee.employeeId !== employeeId)
    );
  }
}