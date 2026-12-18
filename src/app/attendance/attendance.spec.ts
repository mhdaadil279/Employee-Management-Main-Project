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
    date: '',
    status: 'Present'
  };

  attendanceList: any[] = [];

  markAttendance() {
    this.attendanceList.push({ ...this.attendance });

    alert('Attendance Marked Successfully!');

    this.attendance = {
      employeeId: '',
      employeeName: '',
      date: '',
      status: 'Present'
    };
  }
}