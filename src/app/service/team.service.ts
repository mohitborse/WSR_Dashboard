import { Injectable, computed, signal } from '@angular/core';
import {
    Team,
    Member,
    Lead,
    TeamSummary,
    Group,
    ResourceSummary,
    TeamRow
} from '../models/team.models';
import { INITIAL_TEAMS } from '../data/team-data';

@Injectable({ providedIn: 'root' })
export class TeamService {
    readonly teams = signal<Team[]>(
        structuredClone(INITIAL_TEAMS)
    );

    readonly resourceTypes = computed(() => {
        const resources = this.teams()
            .flatMap(team => team.members)
            .map(member => member.resource);

        return [...new Set([
            'Nitor',
            'Gordian',
            'UST',
            'Vendor',
            'InApp',
            'Marlabs',
            'Gordian - Canada',
            'Unspecified',
            ...resources
        ])].sort();
    });

    readonly summary = computed<TeamSummary>(() => {

        const teams = this.teams();

        const members = teams.flatMap(team => team.members);

        const leads = teams.flatMap(team => team.leads);

        // ================================================
        // 1. TEAM COUNTS
        // ================================================

        const totalTeams = teams.length;

        const totalMemberships = members.length;

        const dev = members.filter(
            member => member.group === 'Dev'
        ).length;

        const qa = members.filter(
            member => member.group === 'QA'
        ).length;

        const other = members.filter(
            member => member.group === 'Other'
        ).length;

        // ================================================
        // 2. UNIQUE PEOPLE
        // ================================================

        const normalizeName = (name: string): string => {

            let normalized = name
                .toLowerCase()
                .replace(/\([^)]*\)/g, '')
                .replace(/[.,]/g, ' ')
                .trim()
                .replace(/\s+/g, ' ');

            // Handle "Last, First" format
            if (name.includes(',')) {

                const parts = name.split(',');

                if (parts.length === 2) {
                    normalized = `${parts[1]} ${parts[0]}`
                        .toLowerCase()
                        .trim()
                        .replace(/\s+/g, ' ');
                }
            }

            return normalized;
        };

        const uniquePeople = new Set<string>();

        members.forEach(member => {
            uniquePeople.add(normalizeName(member.name));
        });

        leads.forEach(lead => {
            uniquePeople.add(normalizeName(lead.name));
        });

        // ================================================
        // 3. RESOURCE DISTRIBUTION
        // ================================================

        const resourceMap = new Map<string, number>();

        members.forEach(member => {

            const resource =
                member.resource?.trim() || 'Unspecified';

            resourceMap.set(
                resource,
                (resourceMap.get(resource) || 0) + 1
            );

        });

        const byResource: ResourceSummary[] =
            Array.from(resourceMap.entries())
                .map(([name, count]) => ({

                    name,

                    count,

                    pct: totalMemberships
                        ? Math.round((count / totalMemberships) * 100)
                        : 0

                }))
                .sort((a, b) => b.count - a.count);

        // ================================================
        // 4. PER TEAM SUMMARY
        // ================================================

        const rows: TeamRow[] = teams.map(team => {

            const teamDev = team.members.filter(
                member => member.group === 'Dev'
            ).length;

            const teamQa = team.members.filter(
                member => member.group === 'QA'
            ).length;

            const teamOther = team.members.filter(
                member => member.group === 'Other'
            ).length;

            return {

                id: team.id,

                name: team.name,

                total: team.members.length,

                dev: teamDev,

                qa: teamQa,

                other: teamOther,

                leads: team.leads.length

            };

        });

        // ================================================
        // 5. KEY INSIGHTS
        // ================================================

        const sortedTeams = [...rows].sort(
            (a, b) => b.total - a.total
        );

        const largestTeam = sortedTeams[0];

        const nitorCount = resourceMap.get('Nitor') || 0;

        const gordianCount =
            (resourceMap.get('Gordian') || 0) +
            (resourceMap.get('Gordian - Canada') || 0);

        const vendorCount = resourceMap.get('Vendor') || 0;

        const unspecifiedCount =
            resourceMap.get('Unspecified') || 0;

        const percentage = (count: number): number =>
            totalMemberships
                ? Math.round((count / totalMemberships) * 100)
                : 0;

        const insights: string[] = [

            `Total ${totalTeams} engineering teams`,

            `Total ${totalMemberships} team memberships`,

            `Unique people: ${uniquePeople.size}`,

            `Development: ${dev} (${percentage(dev)}%)`,

            `Quality Assurance: ${qa} (${percentage(qa)}%)`,

            `Other: ${other} (${percentage(other)}%)`,

            `Nitor resources: ${nitorCount}`,

            `Gordian resources: ${gordianCount}`,

            `Vendor resources: ${vendorCount}`,

            `Unspecified resources: ${unspecifiedCount}`,

            `Leadership assignments: ${leads.length}`,

            largestTeam
                ? `Largest team: ${largestTeam.name} (${largestTeam.total} members)`
                : 'No teams available'

        ];

        // ============================================
        // NITOR DEVELOPMENT COUNT
        // ============================================

        const nitorDev = members.filter(member =>
            member.group === 'Dev' &&
            member.resource?.trim().toLowerCase() === 'nitor'
        ).length;


        // ============================================
        // VENDOR COUNT
        // InApp + Vendor + UST + Blank/Unspecified
        // ============================================

        const vendorResources = [
            'inapp',
            'vendor',
            'ust',
            'unspecified',
            ''
        ];

        const vendor = members.filter(member =>
            vendorResources.includes(
                member.resource?.trim().toLowerCase() ?? ''
            )
        ).length;


        // ============================================
        // NITOR QA COUNT
        // ============================================

        const nitorQA = members.filter(member =>
            member.group === 'QA' &&
            member.resource?.trim().toLowerCase() === 'nitor'
        ).length;

        // ================================================
        // 6. FINAL SUMMARY
        // ================================================

        return {

            teams: totalTeams,

            headcount: totalMemberships,

            unique: uniquePeople.size,

            dev,

            qa,

            other,

            byResource,

            insights,

            rows,
            
            // New KPI values
            nitorDev,
            vendor,
            nitorQA

        };

    });

    // ================================================
    // ADD TEAM
    // ================================================

    addTeam(name: string): void {

        const teamName = name.trim();

        if (!teamName) return;

        const exists = this.teams().some(
            team => team.name.toLowerCase() === teamName.toLowerCase()
        );

        if (exists) return;

        this.teams.update(teams => [

            ...teams,

            {
                id: crypto.randomUUID(),
                name: teamName,
                leads: [],
                members: []
            }

        ]);

    }

    // ================================================
    // REMOVE TEAM
    // ================================================

    removeTeam(teamId: string): void {

        this.teams.update(teams =>
            teams.filter(team => team.id !== teamId)
        );

    }

    // ================================================
    // ADD MEMBER / LEAD
    // ================================================

    addMember(
        teamId: string,
        name: string,
        role: string,
        resource: string,
        title = ''
    ): void {

        const memberName = name.trim();

        if (!memberName) return;

        const leadRoles = [
            'Product Manager',
            'Product Owner',
            'Tech Lead',
            'QA Lead',
            'Manager'
        ];

        this.teams.update(teams =>
            teams.map(team => {

                if (team.id !== teamId) return team;

                if (leadRoles.includes(role)) {

                    const lead: Lead = {
                        id: crypto.randomUUID(),
                        name: memberName,
                        role
                    };

                    return {
                        ...team,
                        leads: [...team.leads, lead]
                    };

                }

                if (!['Dev', 'QA', 'Other'].includes(role)) {
                    return team;
                }

                const member: Member = {

                    id: crypto.randomUUID(),

                    name: memberName,

                    resource: resource.trim() || 'Unspecified',

                    group: role as Member['group'],

                    title

                };

                return {
                    ...team,
                    members: [...team.members, member]
                };

            })
        );

    }

    // ================================================
    // REMOVE MEMBER
    // ================================================

    removeMember(teamId: string, memberId: string): void {

        this.teams.update(teams =>
            teams.map(team =>

                team.id === teamId

                    ? {
                        ...team,
                        members: team.members.filter(
                            member => member.id !== memberId
                        )
                    }

                    : team

            )
        );

    }

    // ================================================
    // REMOVE LEAD
    // ================================================

    removeLead(teamId: string, leadId: string): void {

        this.teams.update(teams =>
            teams.map(team =>

                team.id === teamId

                    ? {
                        ...team,
                        leads: team.leads.filter(
                            lead => lead.id !== leadId
                        )
                    }

                    : team

            )
        );

    }

    // ================================================
    // RESET
    // ================================================

    reset(): void {

        this.teams.set(
            structuredClone(INITIAL_TEAMS)
        );

    }


}