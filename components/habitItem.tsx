import { StyleSheet, Text, View, TouchableOpacity, Modal, Pressable } from 'react-native';
import { colors } from '@/styles/global';
import { useState } from 'react';
import { useHabitStore } from '@/store/useHabitStore';

type Props = {
    id: string;
    name: string;
    icon: string;
    color: string;
    completedDates: string[];
};

export default function HabitItem({ id, name, icon, color, completedDates }: Props) {
    const { toggleHabitToday, deleteHabit } = useHabitStore();
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const last7Days = Array.from({ length: 7 }).map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return d.toISOString().split('T')[0];
    });

    const streak = completedDates.length;

    return (
        <View>
            <Pressable
             onPress={() => toggleHabitToday(id)}
             onLongPress={() => setShowDeleteModal(true)}
             delayLongPress={500}
             style={({ pressed }) => [styles.container, pressed && { opacity: 0.7 }]}
            >
                <View style={[styles.iconBox, { backgroundColor: colors.surface }]}>
                    <Text style={styles.iconText}>{icon}</Text>
                </View>

                <View style={styles.info}>
                    <View style={styles.titleRow}>
                        <Text style={styles.name}>{name}</Text>
                        <Text style={styles.streakText}>{streak}d streak</Text>
                    </View>

                    <View style={styles.progressTrack}>
                        <View style={[styles.progressBar, {backgroundColor: color, width: '100%' }]}/>
                    </View>

                    <View style={styles.dotsRow}>
                        {last7Days.map((date, i) => {
                            const isDone = completedDates.includes(date);
                            return(
                                <View
                                 key={i}
                                 style={[styles.dot, { backgroundColor: isDone ? color : colors.border + '50'}]}
                                />
                            )
                        })}
                    </View>
                </View>
            </Pressable>

            <Modal visible={showDeleteModal} transparent animationType='fade'>
                <View style={styles.modalOverlay}>
                    <View style={styles.alertBox}>
                        <Text style={styles.alertTitle}>Delete Habit</Text>
                        <Text style={styles.alertMessage}>Are you sure you want to stop tracking "{name}"? All progress will be lost.</Text>

                        <View style={styles.alertButtons}>
                            <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowDeleteModal(false)}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                             style={styles.deleteBtn}
                             onPress={() => {
                                deleteHabit(id);
                                setShowDeleteModal(false);
                             }}
                            >
                                <Text style={styles.deleteText}>Delete</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: colors.border + '30' },
    topRow: { flexDirection: 'row', alignItems: 'center' },
    iconBox: { width: 50, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    iconText: { fontSize: 24 },
    info: { flex: 1 },
    titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 },
    name: { color: colors.text, fontSize: 18, fontWeight: 'bold' },
    streakText: { color: colors.textSecondary, fontSize: 12 },
    progressTrack: { height: 4, backgroundColor: colors.border + '50', borderRadius: 2, marginBottom: 12 },
    progressBar: { height: '100%', borderRadius: 2 },
    dotsRow: { flexDirection: 'row', gap: 8 },
    dot: { width: 12, height: 12, borderRadius: 6 },
    
    
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center', padding: 20 },
    alertBox: { width: '100%', backgroundColor: colors.surface, borderRadius: 20, padding: 25, borderWidth: 1, borderColor: colors.border },
    alertTitle: { color: colors.text, fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
    alertMessage: { color: colors.textSecondary, fontSize: 16, lineHeight: 22, marginBottom: 25 },
    alertButtons: { flexDirection: 'row', gap: 12 },
    cancelBtn: { flex: 1, padding: 15, backgroundColor: colors.accent, borderRadius: 12, alignItems: 'center' },
    deleteBtn: { flex: 1, padding: 15, backgroundColor: colors.alert, borderRadius: 12, alignItems: 'center' },
    cancelText: { color: colors.text, fontWeight: '600' },
    deleteText: { color: '#fff', fontWeight: 'bold' },
});