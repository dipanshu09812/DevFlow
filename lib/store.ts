import { seedState } from './mock-data';
import { WorkspaceState } from './types';

const STORAGE_KEY = 'devflow-workspace-v1';

export function loadWorkspace(): WorkspaceState {
  if (typeof window === 'undefined') return seedState;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? { ...seedState, ...JSON.parse(saved) } : seedState;
  } catch {
    return seedState;
  }
}

export function saveWorkspace(state: WorkspaceState) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetWorkspace() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
}
