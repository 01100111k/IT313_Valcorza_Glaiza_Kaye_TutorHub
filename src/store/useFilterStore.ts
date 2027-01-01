import { create } from 'zustand';

import {
  persist,
  createJSONStorage,
} from 'zustand/middleware';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { FilterCategory } from '@/utils/filterSessions';

type FilterState = {
  query: string;
  category: FilterCategory;
  setQuery: (query: string) => void;
  setCategory: (category: FilterCategory) => void;
  clear: () => void;
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      query: '',

      category: 'All',

      setQuery: (query) =>
        set({ query }),

      setCategory: (category) =>
        set({ category }),

      clear: () =>
        set({
          query: '',
          category: 'All',
        }),
    }),

    {
      name: 'tutorhub:filter:v1',

      version: 1,

      storage: createJSONStorage(
        () => AsyncStorage
      ),

      partialize: (state) => ({
        query: state.query,
        category: state.category,
      }),
    }
  )
);