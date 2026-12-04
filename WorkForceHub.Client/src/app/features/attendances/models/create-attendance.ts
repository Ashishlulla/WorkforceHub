import { AttendanceStatus } from "./attendance-status";

export interface CreateAttendance {

    employeeId: number;
    attendanceDate: string;
    
    loginTime: string;
    logoutTime: string | null;
    
    status: AttendanceStatus;
}
