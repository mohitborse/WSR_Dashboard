export type LeaveType = 'Planned' | 'Unplanned';

export interface EmployeeLeave {
  id: string;
  developer_id: string;
  leave_date: string;
  leave_type: LeaveType;
  reason: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface EmployeeLeaveInput {
  developer_id: string;
  leave_date: string;
  leave_type: LeaveType;
  reason: string | null;
}
