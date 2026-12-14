import { Component } from '@angular/core';

import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { EmployeeService } from '../employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm {

  constructor(private employeeService: EmployeeService) {}

  // Template-driven form
  employee = {
    employeeId: '',
    fullName: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    joiningDate: '',
    salary: null as number | null
  };

  // Reactive form with validation
  employeeReactiveForm = new FormGroup({
    fullName: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    department: new FormControl('', [
      Validators.required
    ])
  });

  // Save employee details
  onSubmit() {
    console.log('Add Emoployee Button Clicked');
    this.employeeService.addEmployee({
      ...this.employee,
      salary: Number(this.employee.salary)
    });

    alert('Employee Added Successfully!');

    this.employee = {
      employeeId: '',
      fullName: '',
      email: '',
      phone: '',
      department: '',
      designation: '',
      joiningDate: '',
      salary: null
    };
  }

  // Reactive form validation
  onReactiveSubmit() {
    if (this.employeeReactiveForm.valid) {
      alert('Reactive Form Submitted Successfully!');
      this.employeeReactiveForm.reset();
    } else {
      this.employeeReactiveForm.markAllAsTouched();
    }
  }
}