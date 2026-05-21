import { StyleSheet, Text, View } from 'react-native';
import { colors, globalStyles } from '@/styles/global';
import ScheduleItem from './scheduleItem';
import { useScheduleStore, ScheduleItem as ScheduleType } from '@/store/useScheduleStore';

export default function LatestSchedule() {

    const schedules = useScheduleStore((state) => state.schedules);
    return (
        <View style={{ marginTop: 20 }}>
            <Text style={styles.title}>TODAY</Text>

            {schedules.length > 0 ? (
                schedules.slice(0, 8).map((item: ScheduleType) => (
                    <ScheduleItem
                     key={item.id}
                     id={item.id}
                     name={item.name}
                     location={item.location}
                     time={item.time}
                     color={item.color}
                    />
                ))
            ) : (
                <Text style={styles.emptyText}>Nothing scheduled yet! Go to the Schedule tab to add one.</Text>
            )
            }
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        color: colors.textSecondary,
        marginBottom: 10,
        fontWeight: '600',
        fontSize: 20,
        letterSpacing: 0.5,
    },
    emptyText: {
        color: colors.textSecondary,
        fontStyle: 'italic',
        padding: 20,
        textAlign: 'center',
    },
})