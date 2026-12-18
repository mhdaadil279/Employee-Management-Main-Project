import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-leave-management',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './leave-management.html',
  styleUrl: './leave-management.css'
})
export class LeaveManagement {

  leave = {
    employeeId: '',
    employeeName: '',
    leaveType: 'Casual Leave',
    fromDate: '',
    toDate: '',
    reason: ''
  };

  leaveList: any[] = [];

  applyLeave() {
    if (
      !this.leave.employeeId ||
      !this.leave.employeeName ||
      !this.leave.fromDate ||
      !this.leave.toDate
    ) {
      alert('Please fill all required fields');
      return;
    }

    this.leaveList.push({
      ...this.leave,
      status: 'Pending'
    });

    alert('Leave application submitted successfully!');

    this.leave = {
      employeeId: '',
      employeeName: '',
      leaveType: 'Casual Leave',
      fromDate: '',
      toDate: '',
      reason: ''
    };
  }
}