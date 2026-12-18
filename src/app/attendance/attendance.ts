import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css'
})
export class Attendance {

  attendance = {
    employeeId: '',
    employeeName: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present'
  };

  attendanceList: {
    employeeId: string;
    employeeName: string;
    date: string;
    status: string;
  }[] = [];

  markAttendance() {

    this.attendanceList.push({
      ...this.attendance
    });

    alert('Attendance marked successfully!');

    this.attendance = {
      employeeId: '',
      employeeName: '',
      date: new Date().toISOString().split('T')[0],
      status: 'Present'
    };
  }
}