import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AttendanceService } from '../attendance-service';
import { RouterLink } from '@angular/router';
import { Attendance } from '../models/attendance';
import { DatePipe } from '@angular/common';
import { TimePipe } from '../../../shared/pipes/time-pipe';
import { PageTitleService } from '../../../core/services/PageTitleService';

@Component({
  imports: [ RouterLink, DatePipe, TimePipe],
  selector: 'app-attendance-list',
  styleUrl: './attendance-list.css',
  templateUrl: './attendance-list.html',
})
export class AttendanceList implements OnInit {

  attendances: Attendance[]=[];
  
  constructor( private attendanceService: AttendanceService, private cdr: ChangeDetectorRef, private pageTitleService: PageTitleService){}

  ngOnInit(): void {

    this.pageTitleService.setPageTitle("Attendance Management", "Monitor and manage employee attendance records.");


    this.getAttendances();
  }

  getAttendances(){
   this.attendanceService.getAttendances().subscribe({
    next:(data)=>{
      this.attendances = data;
      this.cdr.detectChanges();
      console.log("Attendance List:", data);
    }, 
    error:(error)=>{
      console.error("error fetching attendances.", error);
    }});
  }
}
