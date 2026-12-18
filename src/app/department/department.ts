import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-department',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './department.html',
  styleUrl: './department.css'
})
export class Department {
  departmentName = '';
  departmentList: string[] = [];

  addDepartment() {
    if (!this.departmentName.trim()) {
      alert('Enter department name');
      return;
    }

    this.departmentList.push(this.departmentName);
    this.departmentName = '';
  }

  deleteDepartment(index: number) {
    this.departmentList.splice(index, 1);
  }
}