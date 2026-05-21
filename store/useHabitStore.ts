import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Habit = {
    id: string;
    name: string;
    icon: string;
    color: string;
    completedDates: string[];
}

interface HabitState {
     habits: Habit[];
     addHabit: (habit: Habit) => void;
     toggleHabitToday: (id: string) => void;
     deleteHabit: (id: string) => void;
}

export const useHabitStore = create<HabitState>()(
    persist(
        (set) => ({
            habits: [],
            addHabit: (newHabit) => set((state) => ({
                habits: [newHabit, ...state.habits]
            })),
            toggleHabitToday: (id) => set((state) => ({
                habits: state.habits.map(h => {
                    if (h.id !== id) return h;
                    const today = new Date().toISOString().split('T')[0];
                    const isCompleted = h.completedDates.includes(today);
                    return {
                        ...h,
                        completedDates: isCompleted
                         ? h.completedDates.filter(d => d !== today)
                         : [...h.completedDates, today]
                    }
                })
            })),
            deleteHabit: (id) => set((state) => ({
                habits: state.habits.filter(h => h.id !== id)
            })),
        }),
        { name: 'habit-storage', storage: createJSONStorage(() => AsyncStorage) }
    )
);