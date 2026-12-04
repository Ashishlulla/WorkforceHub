import { AttendanceStatus } from "./attendance-status";

export interface UpdateAttendance {

    attendanceId: number;
    employeeId: number;
    
    attendanceDate: string;

    loginTime: string;
    logoutTime: string | null;

    status: AttendanceStatus;
}
