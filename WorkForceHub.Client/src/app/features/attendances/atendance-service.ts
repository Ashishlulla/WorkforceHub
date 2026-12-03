import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Attendance } from './models/attendance';
import { AttendanceDetails } from './models/attendance-details';

@Injectable({
  providedIn: 'root',
})
export class AtendanceService {

  private http = inject(HttpClient);

  private apiUrl: string = 'https://localhost:7249/api/Attendance';

  getAttendaces(): Observable<Attendance[]>{
    return this.http.get<Attendance[]>(this.apiUrl);
  }

  getAttendanceById(id: number): Observable<Attendance>{
    return this.http.get<Attendance>(`${this.apiUrl}/${id}`);
  }

  getAttendanceDetailsById(id: number): Observable<AttendanceDetails>{
    return this.http.get<AttendanceDetails>(`${this.apiUrl}/details/${id}`);
  }

  
}
