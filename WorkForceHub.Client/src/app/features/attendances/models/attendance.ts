import { AttendanceStatus } from "./attendance-status";

export interface Attendance {
    attendanceId: number;
    employeeId: number;
    attendanceDate: string;
    loginTime: string;
    logoutTime: string | null;
    status: AttendanceStatus;
    createdAt: string;
    updatedAt: string | null;

}
