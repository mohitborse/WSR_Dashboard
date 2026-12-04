import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamService } from '../../service/team.service';
import { Team, Group } from '../../models/team.models';

@Component({
    selector: 'app-team-dashboard',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './team-dashboard.component.html',
    styleUrl: './team-dashboard.component.scss'
})
export class TeamDashboardComponent {
    svc = inject(TeamService);

    query = signal('');
    collapsed = signal<Set<string>>(new Set());
    viewMode = signal<'hierarchy' | 'cards'>('cards');



    groups: Group[] = ['Dev', 'QA', 'Web Dev', 'Scrum Master', 'Other'];

    leadRoles = [
        'Product Manager',
        'Product Owner',
        'Tech Lead',
        'QA Lead',
        'Manager'
    ];

    newTeamName = '';

    drafts: Record<string, {
        name: string;
        role: string;
        resource: string;
        title: string;
    }> = {};

    draft(teamId: string) {
        return this.drafts[teamId] ??= {
            name: '',
            role: 'Dev',
            resource: 'Nitor',
            title: ''
        };
    }

    visible(team: Team): boolean {
        const q = this.query().trim().toLowerCase();
        if (!q) return true;

        return [
            team.name,
            ...team.leads.map(l => l.name),
            ...team.members.map(m => m.name)
        ].some(n => n.toLowerCase().includes(q));
    }

    hit(value: string): boolean {
        const q = this.query().trim().toLowerCase();
        return !!q && value.toLowerCase().includes(q);
    }

    toggle(id: string): void {
        this.collapsed.update(current => {
            const next = new Set(current);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    }

    setAll(collapse: boolean): void {
        this.collapsed.set(
            collapse
                ? new Set(this.svc.teams().map(t => t.id))
                : new Set()
        );
    }

    inGroup(team: Team, group: Group) {
        return team.members.filter(m => m.group === group);
    }

    groupLabel(group: Group): string {
        const labels: Record<Group, string> = {
            Dev: 'Development',
            QA: 'Quality Assurance',
            'Web Dev': 'Web Development',
            'Scrum Master': 'Scrum Master',
            Other: 'Other / Unassigned'
        };

        return labels[group];
    }

    resClass(resource: string): string {
        const value = resource.toLowerCase();
        return ['nitor', 'gordian', 'ust', 'vendor', 'inapp']
            .includes(value) ? value : 'unknown';
    }

    add(teamId: string): void {
        const d = this.draft(teamId);
        if (!d.name.trim()) return;

        this.svc.addMember(
            teamId, d.name, d.role, d.resource, d.title
        );

        this.drafts[teamId] = {
            name: '',
            role: 'Dev',
            resource: 'Nitor',
            title: ''
        };
    }

    addTeam(): void {
        this.svc.addTeam(this.newTeamName);
        this.newTeamName = '';
    }

    confirmRemoveTeam(team: Team): void {
        if (confirm(`Remove ${team.name} and all its entries?`)) {
            this.svc.removeTeam(team.id);
        }
    }

    confirmReset(): void {
        if (confirm('Reset all changes to the original data?')) {
            this.svc.reset();
            this.collapsed.set(new Set());
            this.query.set('');
        }
    }

    totalLeads(): number {
        return this.svc.teams().reduce(
            (total, team) => total + team.leads.length,
            0
        );
    }

    setView(mode: 'hierarchy' | 'cards'): void {
        this.viewMode.set(mode);
    }

    getTeamCount(team: Team, group: Group): number {
        return team.members.filter(
            member => member.group === group
        ).length;
    }

    getTeamResources(team: Team): {
        name: string;
        count: number;
    }[] {
        const resourceMap = new Map<string, number>();

        team.members.forEach(member => {
            const resource = member.resource?.trim() || 'Unspecified';

            resourceMap.set(
                resource,
                (resourceMap.get(resource) ?? 0) + 1
            );
        });

        return [...resourceMap.entries()]
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);
    }

}