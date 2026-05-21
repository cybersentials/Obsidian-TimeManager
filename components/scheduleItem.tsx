import { StyleSheet, Text, View, Pressable, Modal, TouchableOpacity } from 'react-native';
import { colors } from '@/styles/global';
import { useScheduleStore } from '@/store/useScheduleStore'
import { useState } from 'react';

type ScheduleItemProps = {
    id: string;
    name: string;
    location: string;
    time: string;
    color: string;
};

export default function ScheduleItem({
    id,
    name,
    location,
    time,
    color,
}: ScheduleItemProps) {
    const deleteSchedule = useScheduleStore((state) => state.deleteSchedule);
    const [isModalVisible, setIsModalVisible] = useState(false);

    return (
        <View>
            <Pressable 
                onLongPress={() => setIsModalVisible(true)} 
                delayLongPress={500}
            >
                {({ pressed }) => (
                    <View style={[styles.container, pressed && { opacity: 0.7 }]}>
                        <View style={styles.row}>
                            <View style={styles.leftContent}>
                                
                                <View style={[styles.dot, { backgroundColor: color }]}/>
                                <View>
                                    <Text style={styles.name}>{name}</Text>
                                    <Text style={styles.location}>{location}</Text>
                                </View>
                            </View>
                            
                            <Text style={styles.time}>{time}</Text>
                        </View>
                    </View>
                )}
            </Pressable>

            <Modal visible={isModalVisible} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.alertBox}>
                        <Text style={styles.alertTitle}>Remove Task</Text>
                        <Text style={styles.alertMessage}>
                            Do you want to remove "{name}" from your schedule?
                        </Text>

                        <View style={styles.alertButtons}>
                            <TouchableOpacity 
                                style={styles.cancelBtn} 
                                onPress={() => setIsModalVisible(false)}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity 
                                style={styles.deleteBtn} 
                                onPress={() => {
                                    deleteSchedule(id);
                                    setIsModalVisible(false);
                                }}
                            >
                                <Text style={styles.deleteText}>Remove</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        padding: 16,
        marginBottom: 15,
        backgroundColor: colors.surface,
        borderWidth: 0.5,
        borderColor: colors.border,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 12,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    name: {
        fontSize: 19,
        fontWeight: 'bold',
        color: colors.text,
    },
    location: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
        marginTop: 2,
    },
    time: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        textAlign: 'right',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.85)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    alertBox: {
        width: '100%',
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 25,
        borderWidth: 1,
        borderColor: colors.border,
    },
    alertTitle: { color: colors.text, fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
    alertMessage: { color: colors.textSecondary, fontSize: 16, lineHeight: 22, marginBottom: 25 },
    alertButtons: { flexDirection: 'row', gap: 12 },
    cancelBtn: { flex: 1, padding: 15, backgroundColor: colors.accent, borderRadius: 12, alignItems: 'center' },
    deleteBtn: { flex: 1, padding: 15, backgroundColor: colors.alert, borderRadius: 12, alignItems: 'center' },
    cancelText: { color: colors.text, fontWeight: '600' },
    deleteText: { color: '#fff', fontWeight: 'bold' },
});