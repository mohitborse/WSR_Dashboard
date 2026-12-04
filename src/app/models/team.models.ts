export type Group = 'Dev' | 'QA' | 'Other' | 'Web Dev' | 'Scrum Master';

export interface Member {
  id: string;
  name: string;
  resource: string;
  group: Group;
  title?: string;
}

export interface Lead {
  id: string;
  name: string;
  role: string;
}

export interface Team {
  id: string;
  name: string;
  leads: Lead[];
  members: Member[];
}

export interface TeamRow {
  id: string;
  name: string;
  total: number;
  dev: number;
  qa: number;
  other: number;
  leads: number;
}

export interface ResourceSummary {
  name: string;
  count: number;
  pct: number;
}

export interface TeamSummary {
  teams: number;
  headcount: number;
  unique: number;
  dev: number;
  qa: number;
  other: number;
  byResource: ResourceSummary[];
  insights: string[];
  rows: TeamRow[];
  // New KPI counts
  nitorDev: number;
  vendor: number;
  nitorQA: number;
}