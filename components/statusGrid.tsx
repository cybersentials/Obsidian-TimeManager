import { StyleSheet, View } from 'react-native';
import StatusCard from './statusCard';
import { useScheduleStore } from '@/store/useScheduleStore'
import { useTaskStore } from '@/store/useTaskStore';
import { useHabitStore } from '@/store/useHabitStore';

export default function StatusGrid() {
    const schedules = useScheduleStore((state) => state.schedules);
    const tasks = useTaskStore((state) => state.tasks);
    const habits = useHabitStore((state) => state.habits);

    const calculateStreak = () => {
        if (habits.length === 0) return 0;

        const allDates = habits.flatMap(h => h.completedDates);
        const uniqueDates = [...new Set(allDates)];

        let streak = 0;
        const checkDate = new Date();

        while (true) {
            const dateStr = checkDate.toISOString().split('T')[0];
            if (uniqueDates.includes(dateStr)) {
                streak++;
                checkDate.setDate(checkDate.getDate() - 1);
            } else {
                if (streak === 0) {
                    checkDate.setDate(checkDate.getDate() - 1);
                    const yesterdayStr = checkDate.toISOString().split('T')[0];
                    if (uniqueDates.includes(yesterdayStr)) {
                        checkDate.setDate(checkDate.getDate());
                        continue;
                    }
                }
                break;
            }
        }
        return streak;
    };

    const currentStreak = calculateStreak();
    const remainingTasks = tasks.filter(t => !t.completed).length;
    
    return (
        <View style={styles.grid}>
            <StatusCard 
             label='events today' 
             value={schedules.length.toString()} 
             valueColor='#a78bfa'
             />
            <StatusCard 
             label='due soon' 
             value={tasks.length.toString()}
             valueColor='#f87171'
             />
            <StatusCard 
             label='day streak' 
             value={currentStreak.toString()}
             valueColor='#34d399'
             />
            <StatusCard 
            label='activities' 
             value={habits.length.toString()}
             valueColor='#fbbf24'
             />
        </View>
    );
}

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent:'center',
        rowGap: 12,
        columnGap: 12,
        padding: 2,
        marginTop: 20,
    },
});
