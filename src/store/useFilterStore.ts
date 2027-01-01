import { create } from 'zustand';

import { FilterCategory } from '@/utils/filterSessions';

type FilterState = {
  query: string;
  category: FilterCategory;
  setQuery: (query: string) => void;
  setCategory: (category: FilterCategory) => void;
  clear: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  query: '',

  category: 'All',

  setQuery: (query) => set({ query }),

  setCategory: (category) => set({ category }),

  clear: () =>
    set({
      query: '',
      category: 'All',
    }),
}));