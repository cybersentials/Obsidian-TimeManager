import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, Platform } from 'react-native';
import { colors, globalStyles } from '@/styles/global';
import { useTaskStore } from '@/store/useTaskStore';
import DateTimePicker from '@react-native-community/datetimepicker'; 

export default function AddTask({ onClose }: {onClose: () => void }) {
    const [text, setText] = useState('');

    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);

    const addTask = useTaskStore((state) => state.addTask);

    const onChangeDate = (event: any, selectedDate?: Date) => {
        setShowPicker(Platform.OS === 'ios');
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    const handleSave = () => {
        if (!text.trim()) {
            Alert.alert('Empty Task', 'Please enter a mission description.');
            return;
        }

        const dateString = date.toISOString().split('T')[0];

        addTask({
            id: Date.now().toString(),
            text,
            completed: false,
            dueDate: dateString,
        });

        onClose();
    };

    return (
        <View style={[globalStyles.container, styles.modalContainer]}>
            <View style={styles.header}>
                <Text style={globalStyles.title}>New Task</Text>
                <TouchableOpacity onPress={onClose}>
                    <Text style={{color: colors.accent, fontWeight: '600' }}>Cancel</Text>
                </TouchableOpacity>
            </View>

                <TextInput
                 style={styles.input}
                 placeholder="What's the mission?"
                 placeholderTextColor={colors.textDim}
                 value={text}
                 onChangeText={setText}
                 autoFocus
                />

                <Text style={styles.sectionLabel}>DUE DATE</Text>

                <TouchableOpacity
                 style={styles.dateSelector}
                 onPress={() => setShowPicker(true)}
                >
                    <Text style={styles.dateText}>📅 {date.toDateString()}</Text>
                    <Text style={styles.changeLabel}>Change</Text>
                </TouchableOpacity>

                {showPicker && (
                    <DateTimePicker
                     value={date}
                     mode='date'
                     display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                     onChange={onChangeDate}
                     minimumDate={new Date()}
                    />
                )}

                <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                    <Text style={styles.saveBtnText}>Create Task</Text>
                </TouchableOpacity>
        </View>
    );
}


const styles = StyleSheet.create({
    modalContainer: {
        paddingHorizontal: 20,
        paddingTop: 40,
    },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
    input: { backgroundColor: colors.surface, color: colors.text, padding: 20, borderRadius: 16, fontSize: 18, marginBottom: 30 },
    sectionLabel: { color: colors.textSecondary, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 15 },
    
    dateSelector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: 18,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: 40,
    },
    dateText: {
        color: colors.text,
        fontSize: 16,
        fontWeight: '500',
    },
    changeLabel: {
        color: colors.accent,
        fontWeight: 'bold',
        fontSize: 12,
        textTransform: 'uppercase',
    },

    saveBtn: { backgroundColor: colors.primary, padding: 18, borderRadius: 16, alignItems: 'center' },
    saveBtnText: { color: colors.background, fontWeight: 'bold', fontSize: 16 }
});