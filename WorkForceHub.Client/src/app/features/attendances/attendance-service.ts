import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Attendance } from './models/attendance';
import { AttendanceDetails } from './models/attendance-details';
import { UpdateAttendance } from './models/update-attendance';
import { CreateAttendance } from './models/create-attendance';

@Injectable({
  providedIn: 'root',
})

export class AttendanceService {

  private http = inject(HttpClient);

  private apiUrl: string = 'https://localhost:7249/api/Attendance';

  getAttendances(): Observable<Attendance[]>{
    return this.http.get<Attendance[]>(this.apiUrl);
  }

  getAttendanceById(id: number): Observable<Attendance>{
    return this.http.get<Attendance>(`${this.apiUrl}/${id}`);
  }

  getAttendanceDetailsById(id: number): Observable<AttendanceDetails>{
    return this.http.get<AttendanceDetails>(`${this.apiUrl}/details/${id}`);
  }

  getAttendanceForUpdate(id: number): Observable<UpdateAttendance>{
    return this.http.get<UpdateAttendance>(`${this.apiUrl}/edit/${id}`);
  }

  createAttendance(attendance: CreateAttendance): Observable<Attendance>{
    return this.http.post<Attendance>(this.apiUrl, attendance);
  }
  
  updateAttendance(id: number, attendance: UpdateAttendance): Observable<UpdateAttendance>{
    return this.http.put<UpdateAttendance>(`${this.apiUrl}/edit/${id}`, attendance);
  }

  deleteAttendance(id:number): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

}
