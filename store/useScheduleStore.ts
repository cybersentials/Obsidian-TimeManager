import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ScheduleItem = {
    id: string;
    name: string;
    location: string;
    time: string;
    color: string;
    day: string;
};

interface ScheduleState {
    schedules: ScheduleItem[];
    selectedDay: string;
    setSelectedDay: (day: string) => void;
    addSchedule: (item: ScheduleItem) => void;
    deleteSchedule: (id: string) => void;
}


export const useScheduleStore = create<ScheduleState>()(
    persist(
        (set) => ({
            schedules: [],
            selectedDay: new Date().toLocaleDateString('en-BB', { weekday: 'long'}),
            setSelectedDay: (day: string) => set({ selectedDay: day}),
            addSchedule: (newItem) => set((state) => ({
                schedules: [...state.schedules, newItem]
            })),
            deleteSchedule: (id) => set((state) => ({
                schedules: state.schedules.filter((item) => item.id !== id)
            })),
        }),
        {
            name: 'schedule-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);