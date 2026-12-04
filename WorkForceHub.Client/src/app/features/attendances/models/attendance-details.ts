import { AttendanceStatus } from "./attendance-status";

export interface AttendanceDetails {

    attendanceId: number;
    employeeId: number;
    
    employeeCode: string;
    employeeName: string;
    
    attendanceDate: string;
    
    loginTime: string;
    logoutTime: string | null;
    
    status: AttendanceStatus;

    createdAt: string;
    updatedAt: string | null;
}

