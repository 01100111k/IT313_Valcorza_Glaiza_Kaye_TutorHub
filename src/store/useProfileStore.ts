import { create } from 'zustand';

import {
  persist,
  createJSONStorage,
} from 'zustand/middleware';

import AsyncStorage from '@react-native-async-storage/async-storage';

type ProfileState = {
  photos: Record<string, string>;

  setPhoto: (
    userId: string,
    uri: string
  ) => void;

  removePhoto: (userId: string) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      photos: {},

      setPhoto: (userId, uri) =>
        set((state) => ({
          photos: {
            ...state.photos,
            [userId]: uri,
          },
        })),

      removePhoto: (userId) =>
        set((state) => {
          const photos = { ...state.photos };

          delete photos[userId];

          return { photos };
        }),
    }),

    {
      name: 'tutorhub:profile:v1',

      version: 1,

      storage: createJSONStorage(
        () => AsyncStorage
      ),

      partialize: (state) => ({
        photos: state.photos,
      }),
    }
  )
);