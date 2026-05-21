import { StyleSheet, Text, View, Pressable } from 'react-native';
import { colors } from '@/styles/global';
import { Ionicons } from '@expo/vector-icons';
import { getTaskMetadata } from '../utils/dateHelpers';

type Props = {
    id: string;
    text: string;
    completed: boolean;
    dueDate: string;
    onToggle: () => void;
    onLongPress: () => void;
};

export default function TaskItem({ id, text, completed, dueDate, onToggle, onLongPress }: Props) {
    const { label, color } = getTaskMetadata(dueDate);
        return (
        <Pressable 
            style={styles.container} 
            onPress={onToggle} 
            onLongPress={onLongPress}
            delayLongPress={500}
        >
            <View style={styles.leftSection}>
                
                <View style={[
                    styles.checkbox, 
                    completed && { backgroundColor: colors.success, borderColor: colors.success }
                ]}>
                    {completed && <Ionicons name="checkmark" size={16} color={colors.background} />}
                </View>

                <Text style={[styles.taskText, completed && styles.completedText]}>
                    {text}
                </Text>
            </View>

            <View style={[styles.badge, { backgroundColor: color + '20' }]}>
                <Text style={[styles.badgeText, { color: color }]}>{label}</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: colors.border,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    taskText: {
        color: colors.text,
        fontSize: 17,
        fontWeight: '500',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: colors.textDim,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
});