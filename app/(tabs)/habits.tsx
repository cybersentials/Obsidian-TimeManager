import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { colors, globalStyles } from '@/styles/global';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHabitStore } from '@/store/useHabitStore';
import HabitItem from '@/components/habitItem';
import AddHabit from '@/components/addHabit'; 

export default function HabitsScreen() {
    
    const habits = useHabitStore((state) => state.habits);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const totalCheckins = habits.reduce((acc, habit) => acc + habit.completedDates.length, 0);

    return (
        <SafeAreaView style={globalStyles.container} edges={['top']}>
            
            <View style={styles.header}>
                <View>
                    <Text style={globalStyles.title}>Habits</Text>
                    <Text style={styles.subtitle}>{totalCheckins} total check-ins</Text>
                </View>
                <TouchableOpacity 
                    style={styles.addButton} 
                    onPress={() => setIsModalVisible(true)}
                >
                    <Ionicons name="add" size={28} color={colors.text} />
                </TouchableOpacity>
            </View>

            <ScrollView 
                showsVerticalScrollIndicator={false} 
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
            >
                <Text style={styles.sectionTitle}>DAILY MISSION</Text>

                {habits.length > 0 ? (
                    habits.map((habit) => (
                        <HabitItem 
                            key={habit.id} 
                            id={habit.id}
                            name={habit.name}
                            icon={habit.icon}
                            color={habit.color}
                            completedDates={habit.completedDates}
                        />
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <Ionicons name="flame-outline" size={50} color={colors.border} />
                        <Text style={styles.emptyText}>No habits tracked yet.</Text>
                        <Text style={styles.emptySub}>Start building your streak today!</Text>
                    </View>
                )}
            </ScrollView>

            <Modal 
                visible={isModalVisible} 
                animationType="slide" 
                presentationStyle="pageSheet"
                onRequestClose={() => setIsModalVisible(false)}
            >
                <AddHabit onClose={() => setIsModalVisible(false)} />
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        marginBottom: 20,
    },
    subtitle: {
        color: colors.textSecondary,
        fontSize: 16,
        marginTop: 2,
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
    sectionTitle: {
        color: colors.textSecondary,
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginTop: 10,
        marginBottom: 10,
    },
    emptyState: {
        marginTop: 80,
        alignItems: 'center',
    },
    emptyText: {
        color: colors.textSecondary,
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 15,
    },
    emptySub: {
        color: colors.textDim,
        fontSize: 14,
        marginTop: 5,
    }
});