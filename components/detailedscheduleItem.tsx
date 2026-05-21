import { StyleSheet, Text, View, Pressable, Alert, Modal, TouchableOpacity } from 'react-native';
import { colors } from '@/styles/global';
import { Ionicons } from '@expo/vector-icons';
import { useScheduleStore } from '@/store/useScheduleStore';
import { useState } from 'react';


type Props = {
    id: string;
    name: string;
    time: string;
    location: string;
    color: string;
};

export default function DetailedScheduleItem({ id, name, time, location, color }: Props) {
    const deleteSchedule = useScheduleStore((state) => state.deleteSchedule);

    const [isModalVisible, setIsModalVisible] = useState(false);

    const handleDelete = () => {
        setIsModalVisible(true);
    };

    const confirmDelete = () => {
        deleteSchedule(id);
        setIsModalVisible(false);
    };


    return (
        <View style={styles.card}>
            <View style={[ styles.accentBar, { backgroundColor: color }]}/>
            <View style={styles.mainContent}>
                <View style={styles.textContent}>
                    <Text style={styles.name}>{name}</Text>
                    <Text style={styles.details}>{time} · {location}</Text>
                </View>
            </View>

            <Pressable onPress={handleDelete} style={styles.deleteButton}>
                {({ pressed }) => (
                    <Ionicons
                     name='trash-outline'
                     size={25}
                     color={pressed ? colors.alert : colors.textDim}
                    />
                )}
                
            </Pressable>

            <Modal visible={isModalVisible} transparent={true} animationType='fade'>
                <View style={styles.modalOverlay}>
                    <View style={styles.alertBox}>
                        <Text style={styles.alertTitle}>Delete Item</Text>
                        <Text style={styles.alertMessage}>Are you sure you want to remove this?</Text>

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
                                <Text style={styles.deleteText}>Delete</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
        
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: 20,
        flexDirection: 'row',
        marginBottom: 19,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.borderLight,
    },
    accentBar: {
        width: 6,
        height: '100%',
    },
    mainContent: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        paddingLeft: 18,
    },
    textContent: {
        color: colors.text,
        flex: 1,
        marginRight: 10,

    },
    name: {
        color: colors.text,
        fontSize: 20,
        fontWeight: 'bold',
    },
    details: {
        color: colors.textSecondary,
        fontSize: 16,
        marginTop: 6,
    },
    deleteButton: {
        padding: 10,
        marginTop: 25,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.8)',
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
        borderColor: colors.borderLight,
    },
    alertTitle: {
        color: colors.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    alertMessage: {
        color: colors.textSecondary,
        fontSize: 16,
        lineHeight: 22,
        marginBottom: 25,
    },
    alertButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    cancelBtn: {
        flex: 1,
        padding: 15,
        backgroundColor: colors.accent,
        borderRadius: 12,
        alignItems: 'center',
    },
    deleteBtn: {
        flex: 1,
        padding: 15,
        backgroundColor: colors.alert,
        borderRadius: 12,
        alignItems: 'center',
    },
    cancelText: {
        color: colors.text,
        fontWeight: '600',
    },
    deleteText: {
        color: colors.text,
        fontWeight: '600',
    },
})


