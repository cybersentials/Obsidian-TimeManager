import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { colors, globalStyles } from '@/styles/global';
import { useHabitStore } from '@/store/useHabitStore';

const EMOJIS = ['🏃‍♂️', '💧', '📚', '🧘', '🍎', '💻', '💤', '🎸', '💊', '🎨'];
const HABIT_COLORS = ['#5D9CEC', '#48CFAD', '#AC92EC', '#D4A5FF', '#FF9F43', '#EC64AD', '#1DD1A1'];

export default function AddHabit({ onClose }: { onClose: () => void }) {
    const [name, setName] = useState('');
    const [selectedEmoji, setSelectedEmoji] = useState('🏃‍♂️');
    const [selectedColor, setSelectedColor] = useState('#D4A5FF');
    
    const addHabit = useHabitStore((state) => state.addHabit);

    const handleSave = () => {
        if (!name.trim()) {
            Alert.alert('Mission Missing', 'Please name your new habit.');
            return;
        }

        addHabit({
            id: Date.now().toString(),
            name,
            icon: selectedEmoji,
            color: selectedColor,
            completedDates: [], 
        });

        onClose();
    };

    return (
        <View style={[globalStyles.container, styles.modalContainer]}>
            <View style={styles.header}>
                <Text style={globalStyles.title}>New Habit</Text>
                <TouchableOpacity onPress={onClose}>
                    <Text style={{ color: colors.accent, fontWeight: '600' }}>Cancel</Text>
                </TouchableOpacity>
            </View>

            <TextInput
                style={styles.input}
                placeholder='Habit Name (e.g. Drink Water)'
                placeholderTextColor={colors.textDim}
                value={name}
                onChangeText={setName}
                autoFocus
            />

            <Text style={styles.label}>ICON</Text>
            <View style={styles.grid}>
                {EMOJIS.map((emoji) => (
                    <TouchableOpacity 
                        key={emoji} 
                        style={[styles.emojiBtn, selectedEmoji === emoji && styles.activeBtn]}
                        onPress={() => setSelectedEmoji(emoji)}
                    >
                        <Text style={styles.emojiText}>{emoji}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.label}>COLOR</Text>
            <View style={styles.grid}>
                {HABIT_COLORS.map((color) => (
                    <TouchableOpacity 
                        key={color} 
                        style={[
                            styles.colorBtn, 
                            { backgroundColor: color },
                            selectedColor === color && styles.activeColorBtn
                        ]}
                        onPress={() => setSelectedColor(color)}
                    />
                ))}
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Start Tracking</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    modalContainer: { paddingHorizontal: 20, paddingTop: 40 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
    input: { backgroundColor: colors.surface, color: colors.text, padding: 20, borderRadius: 16, fontSize: 18, marginBottom: 30 },
    label: { color: colors.textSecondary, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 15 },
    
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 30 },
    
    emojiBtn: { width: 45, height: 45, backgroundColor: colors.surface, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.border },
    emojiText: { fontSize: 22 },
    activeBtn: { borderColor: colors.accent, backgroundColor: colors.surface2 },
    
    colorBtn: { width: 35, height: 35, borderRadius: 18, borderWidth: 2, borderColor: 'transparent' },
    activeColorBtn: { borderColor: '#fff' },

    saveButton: { backgroundColor: colors.primary, padding: 18, borderRadius: 16, alignItems: 'center', marginTop: 20 },
    saveButtonText: { color: colors.background, fontSize: 16, fontWeight: 'bold' },
});