import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { colors } from '@/styles/global';
import { useState, useMemo } from 'react';
import { useScheduleStore } from '@/store/useScheduleStore';

export default function WeeklyCalendar() {

    const setSelectedDay = useScheduleStore((state) => state.setSelectedDay);

    const weekDays = useMemo(() => {
        const now = new Date();
        const startOfWeek = new Date(now);
        const day = now.getDay();
        const diff = now.getDate() - day + (day === 0 ? -6 : 1);
        startOfWeek.setDate(diff);

        return Array.from({ length: 7 }).map((_, i) => {
            const d = new Date(startOfWeek);
            d.setDate(startOfWeek.getDate() + i);
            return {
                id: i,
                displayLabel: d.toLocaleDateString('en-BB', { weekday: 'narrow'}),
                fullDayName: d.toLocaleDateString('en-BB', { weekday: 'long'}),
                dateNumber: d.getDate(),
                isToday: d.toDateString() === now.toDateString(),
            };
        });
    }, []);

const todayIndex = weekDays.findIndex(d => d.isToday);
const [selectedId, setSelectedId] = useState(todayIndex !== -1 ? todayIndex: 0);

const handleDayPress = (id: number, dayName: string) => {
    setSelectedId(id);
    setSelectedDay(dayName);
};

return (
    <View style={styles.container}>
        {weekDays.map((item) => {
            const isActive = item.id === selectedId;

            return (
                <TouchableOpacity
                 key={item.id}
                 style={styles.dayBox}
                 onPress={() => handleDayPress(item.id, item.fullDayName)}
                >
                    <Text style={[styles.dayLabel, isActive && styles.activeLabel]}>
                        {item.displayLabel}
                    </Text>

                <View style={[styles.circle, isActive && styles.activeCircle]}>
                    <Text style={[styles.dateText, isActive && styles.activeDateText]}>
                        {item.dateNumber}
                    </Text>
                </View>

                {item.isToday && !isActive && <View style={styles.todayIndicator} />}
                </TouchableOpacity>
            );
        })}
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginVertical: 20,
    },
    dayBox: {
        alignItems: 'center',
        width: 40,
    },
    dayLabel: {
        color: colors.textSecondary,
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    circle: {
        width: 38,
        height: 38,
        borderRadius: 19,
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeCircle: {
        backgroundColor: colors.primary,
    },
    dateText: {
        color: colors.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    activeDateText: {
        color: colors.background
    },
    activeLabel: {
        color: colors.text
    },
    todayIndicator: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.primary,
        marginTop: 4,
    },
})