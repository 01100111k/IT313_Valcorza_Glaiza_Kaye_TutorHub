import { Category, TutorSession } from '../types/tutoring';

export type FilterCategory = Category | 'All';

export function filterSessions(
  sessions: TutorSession[],
  query: string,
  category: FilterCategory
): TutorSession[] {
  const search = query.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesSearch =
      session.subject.toLowerCase().includes(search) ||
      session.tutor.toLowerCase().includes(search);

    const matchesCategory =
      category === 'All' ||
      session.category === category;

    return matchesSearch && matchesCategory;
  });
}