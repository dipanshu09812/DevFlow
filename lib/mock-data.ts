import { WorkspaceState } from './types';

export const seedState: WorkspaceState = {
  notifications: 4,
  projects: [
    { id: 'p1', name: 'Atlas Platform', key: 'ATL', description: 'Core developer platform and workspace experience.', status: 'Active', progress: 72, dueDate: 'Dec 18, 2026', team: ['DV', 'AM', 'SK', 'JL'], repo: 'devflow/atlas-platform', color: '#8b5cf6', tasks: 24, completedTasks: 17, openIssues: 4 },
    { id: 'p2', name: 'Mobile experience', key: 'MOB', description: 'A focused mobile companion for on-call workflows.', status: 'Active', progress: 48, dueDate: 'Jan 09, 2027', team: ['SK', 'JL', 'RM'], repo: 'devflow/mobile', color: '#06b6d4', tasks: 18, completedTasks: 9, openIssues: 7 },
    { id: 'p3', name: 'Design system', key: 'DS', description: 'Shared components, tokens, and accessibility foundations.', status: 'Planning', progress: 24, dueDate: 'Feb 02, 2027', team: ['DV', 'AM'], repo: 'devflow/design-system', color: '#f59e0b', tasks: 12, completedTasks: 3, openIssues: 2 },
    { id: 'p4', name: 'Observability refresh', key: 'OBS', description: 'A clearer signal layer for shipping and incidents.', status: 'On Hold', progress: 61, dueDate: 'Mar 14, 2027', team: ['RM', 'JL'], repo: 'devflow/observability', color: '#f43f5e', tasks: 15, completedTasks: 8, openIssues: 3 },
  ],
  tasks: [
    { id: 't1', title: 'Polish repository activity card', description: 'Bring the commit stream in line with the new visual language.', projectId: 'p1', status: 'In Progress', priority: 'High', assignee: 'DV', dueDate: 'Today', labels: ['UI', 'Dashboard'] },
    { id: 't2', title: 'Add command palette shortcuts', description: 'Expose the most-used project actions from the keyboard.', projectId: 'p1', status: 'Todo', priority: 'Medium', assignee: 'AM', dueDate: 'Dec 05', labels: ['Feature'] },
    { id: 't3', title: 'Audit empty states', projectId: 'p3', status: 'Todo', priority: 'Low', assignee: 'SK', dueDate: 'Dec 08', labels: ['Design system'] },
    { id: 't4', title: 'Map mobile incident flow', projectId: 'p2', status: 'In Review', priority: 'Critical', assignee: 'JL', dueDate: 'Today', labels: ['Mobile', 'Research'] },
    { id: 't5', title: 'Refactor workspace permissions', projectId: 'p1', status: 'Done', priority: 'High', assignee: 'DV', dueDate: 'Dec 01', labels: ['Security'] },
    { id: 't6', title: 'Document webhook retries', projectId: 'p4', status: 'Done', priority: 'Medium', assignee: 'RM', dueDate: 'Nov 28', labels: ['Docs'] },
    { id: 't7', title: 'Tune project health scoring', projectId: 'p1', status: 'In Progress', priority: 'High', assignee: 'AM', dueDate: 'Dec 06', labels: ['AI', 'Analytics'] },
    { id: 't8', title: 'Create OAuth callback states', projectId: 'p2', status: 'Todo', priority: 'Critical', assignee: 'JL', dueDate: 'Dec 09', labels: ['Security'] },
  ],
  issues: [
    { id: 'i1', number: 142, title: 'Webhook retries can duplicate activity events', projectId: 'p4', status: 'Open', priority: 'High', assignee: 'RM', labels: ['bug', 'backend'], updated: '18 min ago' },
    { id: 'i2', number: 138, title: 'Keyboard focus is lost after filtering tasks', projectId: 'p1', status: 'In Progress', priority: 'Medium', assignee: 'DV', labels: ['accessibility', 'frontend'], updated: '2h ago' },
    { id: 'i3', number: 131, title: 'Mobile repo import does not show default branch', projectId: 'p2', status: 'Open', priority: 'Critical', assignee: 'JL', labels: ['bug', 'github'], updated: '4h ago' },
    { id: 'i4', number: 127, title: 'Define empty state content tokens', projectId: 'p3', status: 'Resolved', priority: 'Low', assignee: 'SK', labels: ['design-system'], updated: 'Yesterday' },
    { id: 'i5', number: 121, title: 'Add audit trail to role changes', projectId: 'p1', status: 'Closed', priority: 'High', assignee: 'AM', labels: ['security'], updated: 'Nov 29' },
  ],
  members: [
    { id: 'm1', name: 'Dipanshu Varshney', initials: 'DV', email: 'dipanshu@devflow.so', role: 'Owner', color: '#8b5cf6', online: true },
    { id: 'm2', name: 'Aarav Mehta', initials: 'AM', email: 'aarav@devflow.so', role: 'Admin', color: '#06b6d4', online: true },
    { id: 'm3', name: 'Sofia Kim', initials: 'SK', email: 'sofia@devflow.so', role: 'Developer', color: '#f59e0b', online: false },
    { id: 'm4', name: 'Jordan Lee', initials: 'JL', email: 'jordan@devflow.so', role: 'Developer', color: '#f43f5e', online: true },
    { id: 'm5', name: 'Rohan Malik', initials: 'RM', email: 'rohan@devflow.so', role: 'Viewer', color: '#22c55e', online: false },
  ],
  activities: [
    { id: 'a1', actor: 'Dipanshu', initials: 'DV', action: 'merged pull request', target: '#184 Add activity stream', timestamp: '12 minutes ago', type: 'commit', color: '#8b5cf6' },
    { id: 'a2', actor: 'Aarav', initials: 'AM', action: 'moved task to In Progress', target: 'Tune project health scoring', timestamp: '38 minutes ago', type: 'task', color: '#06b6d4' },
    { id: 'a3', actor: 'Jordan', initials: 'JL', action: 'opened issue', target: '#131 Mobile repo import...', timestamp: '4 hours ago', type: 'issue', color: '#f43f5e' },
    { id: 'a4', actor: 'Sofia', initials: 'SK', action: 'joined the workspace', target: 'Developer', timestamp: 'Yesterday', type: 'member', color: '#f59e0b' },
    { id: 'a5', actor: 'Rohan', initials: 'RM', action: 'connected repository', target: 'devflow/observability', timestamp: 'Yesterday', type: 'repo', color: '#22c55e' },
    { id: 'a6', actor: 'Dipanshu', initials: 'DV', action: 'created project', target: 'Atlas Platform', timestamp: 'Nov 28', type: 'project', color: '#8b5cf6' },
  ],
  repositories: [
    { id: 'r1', name: 'atlas-platform', fullName: 'devflow/atlas-platform', branch: 'main', language: 'TypeScript', stars: 128, openPrs: 7, updated: '12 minutes ago', color: '#8b5cf6' },
    { id: 'r2', name: 'mobile', fullName: 'devflow/mobile', branch: 'main', language: 'Swift', stars: 46, openPrs: 3, updated: '4 hours ago', color: '#06b6d4' },
    { id: 'r3', name: 'design-system', fullName: 'devflow/design-system', branch: 'next', language: 'TypeScript', stars: 81, openPrs: 2, updated: 'Yesterday', color: '#f59e0b' },
  ],
};
