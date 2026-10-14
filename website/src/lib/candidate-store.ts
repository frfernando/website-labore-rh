import { INITIAL_CANDIDATES } from './seed-data';
import type { Candidate, CandidateStatus } from './types';

const STORAGE_KEY = 'labore_candidates_v1';

export function getCandidates(): Candidate[] {
  if (typeof window === 'undefined') {
    return INITIAL_CANDIDATES;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CANDIDATES));
      return INITIAL_CANDIDATES;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CANDIDATES));
      return INITIAL_CANDIDATES;
    }
    return parsed;
  } catch (e) {
    console.error('Erro ao ler localStorage de candidatos:', e);
    return INITIAL_CANDIDATES;
  }
}

export function saveCandidates(candidates: Candidate[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates));
    window.dispatchEvent(new CustomEvent('labore_candidates_updated', { detail: candidates }));
  } catch (e) {
    console.error('Erro ao salvar candidatos:', e);
  }
}

export function addCandidate(candidate: Omit<Candidate, 'id' | 'createdAt' | 'status'> & { status?: CandidateStatus }): Candidate {
  const current = getCandidates();
  const newCandidate: Candidate = {
    ...candidate,
    id: 'cand-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
    createdAt: new Date().toISOString(),
    status: candidate.status || 'novo',
  };

  const updated = [newCandidate, ...current];
  saveCandidates(updated);
  return newCandidate;
}

export function updateCandidateStatus(id: string, status: CandidateStatus, notes?: string): Candidate | null {
  const current = getCandidates();
  const index = current.findIndex((c) => c.id === id);
  if (index === -1) return null;

  current[index] = {
    ...current[index],
    status,
    notes: notes !== undefined ? notes : current[index].notes,
  };

  saveCandidates(current);
  return current[index];
}

export function deleteCandidate(id: string): boolean {
  const current = getCandidates();
  const filtered = current.filter((c) => c.id !== id);
  if (filtered.length === current.length) return false;
  saveCandidates(filtered);
  return true;
}

export function resetToSeedData(): Candidate[] {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CANDIDATES));
    window.dispatchEvent(new CustomEvent('labore_candidates_updated', { detail: INITIAL_CANDIDATES }));
  }
  return INITIAL_CANDIDATES;
}
