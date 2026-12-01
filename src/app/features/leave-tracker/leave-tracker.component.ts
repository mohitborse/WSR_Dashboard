import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Developer } from '../../core/models';
import { DevelopersService } from '../../core/services/developers.service';
import { workingDaysInMonth, workingDaysInRange, toIsoDate } from './leave-date.utils';
import { EmployeeLeave, LeaveType } from './leave.model';
import { LeaveService } from './leave.service';

interface LeaveDraft {
  developerId: string;
  startDate: string;
  endDate: string;
  leaveType: LeaveType;
  reason: string;
}

function emptyDraft(): LeaveDraft {
  const today = toIsoDate(new Date());
  return {
    developerId: '',
    startDate: today,
    endDate: today,
    leaveType: 'Planned',
    reason: '',
  };
}

@Component({
  selector: 'app-leave-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './leave-tracker.component.html',
})
export class LeaveTrackerComponent implements OnInit {
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly errorMsg = signal<string | null>(null);
  readonly successMsg = signal<string | null>(null);
  readonly developers = signal<Developer[]>([]);
  readonly leaves = signal<EmployeeLeave[]>([]);
  readonly currentMonth = signal(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  readonly draft = signal<LeaveDraft>(emptyDraft());

  readonly monthLabel = computed(() =>
    this.currentMonth().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  );
  readonly workingDays = computed(() => workingDaysInMonth(this.currentMonth()));
  readonly leaveByDeveloperAndDate = computed(() => {
    const lookup = new Map<string, EmployeeLeave>();
    for (const leave of this.leaves()) {
      lookup.set(`${leave.developer_id}:${leave.leave_date}`, leave);
    }
    return lookup;
  });

  constructor(
    private readonly developersService: DevelopersService,
    private readonly leaveService: LeaveService
  ) {}

  async ngOnInit(): Promise<void> {
    this.loading.set(true);
    try {
      const developers = await this.developersService.getDevelopers({ activeOnly: true });
      this.developers.set(developers);
      if (developers.length) this.updateDraft('developerId', developers[0].id);
      await this.loadLeaves();
    } catch (error: unknown) {
      this.errorMsg.set(this.errorMessage(error, 'Failed to load the leave tracker.'));
    } finally {
      this.loading.set(false);
    }
  }

  updateDraft<K extends keyof LeaveDraft>(key: K, value: LeaveDraft[K]): void {
    this.draft.update((draft) => ({ ...draft, [key]: value }));
  }

  leaveFor(developerId: string, date: Date): EmployeeLeave | undefined {
    return this.leaveByDeveloperAndDate().get(`${developerId}:${toIsoDate(date)}`);
  }

  isToday(date: Date): boolean {
    return toIsoDate(date) === toIsoDate(new Date());
  }

  moveMonth(offset: number): void {
    const current = this.currentMonth();
    this.currentMonth.set(new Date(current.getFullYear(), current.getMonth() + offset, 1));
    void this.loadLeaves();
  }

  goToCurrentMonth(): void {
    const today = new Date();
    this.currentMonth.set(new Date(today.getFullYear(), today.getMonth(), 1));
    void this.loadLeaves();
  }

  async save(): Promise<void> {
    const draft = this.draft();
    this.errorMsg.set(null);
    this.successMsg.set(null);

    if (!draft.developerId || !draft.startDate || !draft.endDate) {
      this.errorMsg.set('Employee, start date, and end date are required.');
      return;
    }
    if (draft.endDate < draft.startDate) {
      this.errorMsg.set('End date must be on or after the start date.');
      return;
    }

    const leaveDates = workingDaysInRange(draft.startDate, draft.endDate);
    if (!leaveDates.length) {
      this.errorMsg.set('The selected range contains only Saturday and Sunday.');
      return;
    }
    if (leaveDates.length > 260) {
      this.errorMsg.set('A leave request cannot exceed 260 working days.');
      return;
    }

    this.saving.set(true);
    try {
      await this.leaveService.createMany(
        leaveDates.map((leaveDate) => ({
          developer_id: draft.developerId,
          leave_date: leaveDate,
          leave_type: draft.leaveType,
          reason: draft.reason.trim() || null,
        }))
      );
      const developerName = this.developers().find((developer) => developer.id === draft.developerId)?.name;
      this.successMsg.set(
        `${leaveDates.length} working ${leaveDates.length === 1 ? 'day' : 'days'} saved for ${developerName ?? 'employee'}.`
      );
      this.currentMonth.set(new Date(Number(draft.startDate.slice(0, 4)), Number(draft.startDate.slice(5, 7)) - 1, 1));
      this.draft.set({ ...emptyDraft(), developerId: draft.developerId });
      await this.loadLeaves();
    } catch (error: unknown) {
      this.errorMsg.set(
        this.errorMessage(error, 'Failed to save leave. The employee may already have leave on one of these dates.')
      );
    } finally {
      this.saving.set(false);
    }
  }

  private async loadLeaves(): Promise<void> {
    const month = this.currentMonth();
    const firstDate = toIsoDate(new Date(month.getFullYear(), month.getMonth(), 1));
    const lastDate = toIsoDate(new Date(month.getFullYear(), month.getMonth() + 1, 0));
    try {
      this.errorMsg.set(null);
      this.leaves.set(await this.leaveService.list(firstDate, lastDate));
    } catch (error: unknown) {
      this.errorMsg.set(this.errorMessage(error, 'Failed to load leave records.'));
    }
  }

  private errorMessage(error: unknown, fallback: string): string {
    return error instanceof Error && error.message ? error.message : fallback;
  }
}
