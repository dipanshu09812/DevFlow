export type ProjectStatus = 'Active' | 'Planning' | 'On Hold' | 'Completed' | 'Archived';
export type TaskStatus = 'Todo' | 'In Progress' | 'In Review' | 'Done';
export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';
export type IssueStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed';

export type Member = {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Developer' | 'Viewer';
  color: string;
  online?: boolean;
};

export type Project = {
  id: string;
  name: string;
  key: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  team: string[];
  repo: string;
  color: string;
  tasks: number;
  completedTasks: number;
  openIssues: number;
};

export type Task = {
  id: string;
  title: string;
  description?: string;
  projectId: string;
  status: TaskStatus;
  priority: Priority;
  assignee: string;
  dueDate: string;
  labels: string[];
};

export type Issue = {
  id: string;
  number: number;
  title: string;
  projectId: string;
  status: IssueStatus;
  priority: Priority;
  assignee: string;
  labels: string[];
  updated: string;
};

export type Activity = {
  id: string;
  actor: string;
  initials: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'commit' | 'task' | 'issue' | 'member' | 'repo' | 'project';
  color: string;
};

export type Repository = {
  id: string;
  name: string;
  fullName: string;
  branch: string;
  language: string;
  stars: number;
  openPrs: number;
  updated: string;
  color: string;
};

export type WorkspaceState = {
  projects: Project[];
  tasks: Task[];
  issues: Issue[];
  members: Member[];
  activities: Activity[];
  repositories: Repository[];
  notifications: number;
};
