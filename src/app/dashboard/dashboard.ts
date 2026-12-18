import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

 stats = [
  { title: 'Total Employees', value: 120, icon: '👥', color: 'blue' },
  { title: 'Present Today', value: 98, icon: '✅', color: 'green' },
  { title: 'Absent Today', value: 10, icon: '❌', color: 'red' },
  { title: 'On Leave', value: 12, icon: '🏖️', color: 'orange' },
  { title: 'Departments', value: 8, icon: '🏢', color: 'purple' },
  { title: 'New Employees', value: 5, icon: '🆕', color: 'blue' }
];

  activities = [
    { name: 'John Smith', action: 'Joined the company', time: '09:30 AM' },
    { name: 'Sarah Wilson', action: 'Marked attendance', time: '10:00 AM' },
    { name: 'David Brown', action: 'Applied for leave', time: '11:15 AM' },
    { name: 'Emily Davis', action: 'Updated profile', time: '12:30 PM' }
  ];

}