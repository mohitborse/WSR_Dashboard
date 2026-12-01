import { Injectable } from '@angular/core';
import { SupabaseService } from '../../core/supabase.service';
import { EmployeeLeave, EmployeeLeaveInput } from './leave.model';

@Injectable({ providedIn: 'root' })
export class LeaveService {
  constructor(private readonly supabase: SupabaseService) {}

  async list(startDate: string, endDate: string): Promise<EmployeeLeave[]> {
    const { data, error } = await this.supabase.client
      .from('employee_leaves')
      .select('*')
      .gte('leave_date', startDate)
      .lte('leave_date', endDate)
      .order('leave_date');
    if (error) throw error;
    return (data ?? []) as EmployeeLeave[];
  }

  async createMany(entries: EmployeeLeaveInput[]): Promise<EmployeeLeave[]> {
    const { data, error } = await this.supabase.client
      .from('employee_leaves')
      .insert(entries)
      .select('*');
    if (error) throw error;
    return (data ?? []) as EmployeeLeave[];
  }
}
