import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { colors, globalStyles } from '@/styles/global';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import DetailedScheduleItem from '@/components/detailedscheduleItem';
import AddSchedule from '@/components/addSchedule';
import DateComponent from '@/components/dateComponent'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScheduleStore } from '@/store/useScheduleStore';
import TimeComponent from '@/components/timeComponent';
import WeeklyCalendar from '@/components/weeklyCalendar';

export default function ScheduleScreen() {
    const [isModalVisible, setIsModalVisible] = useState(false);

    const schedules = useScheduleStore((state) => state.schedules);
    const selectedDay = useScheduleStore((state) => state.selectedDay);

    const filteredSchedules = schedules.filter(item => item.day === selectedDay);
    return(
        <SafeAreaView style={globalStyles.container} edges={['top']}>
            <View style={styles.header}>
                <View>
                    <Text style={globalStyles.title}>Schedule</Text>
                    <DateComponent />
                </View>
            <TouchableOpacity
             style={styles.addButton}
             onPress={() => setIsModalVisible(true)}
            >
                <Ionicons name="add" size={28} color={colors.text} />
            </TouchableOpacity>
            </View>
            <WeeklyCalendar />
            <ScrollView
             showsVerticalScrollIndicator={false}
             contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 100 }}
            >
                <Text style={styles.dayLabel}>random ass day</Text>

                {filteredSchedules.map((item) => (
                    <DetailedScheduleItem
                     key={item.id}
                     id={item.id}
                     name={item.name}
                     time={item.time}
                     location={item.location}
                     color={item.color}
                    />
                ))}

                {schedules.length === 0 && (
                    <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 40 }}>
                        No schedules added yet 📝. Tap ➕ to start!
                    </Text>
                )}
            </ScrollView>
            <Modal
             visible={isModalVisible}
             animationType="slide"
             presentationStyle="pageSheet"
             onRequestClose={() => setIsModalVisible(false)}
            >
                <AddSchedule onClose={() => setIsModalVisible(false)} />
            </Modal>
        </SafeAreaView>
        
    )
}


const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    addButton: {
        backgroundColor: colors.surface,
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    dayLabel: {
        color: colors.textSecondary,
        fontWeight: 'bold',
        fontSize: 20,
        letterSpacing: 1,
        marginBottom: 15,
    },

})