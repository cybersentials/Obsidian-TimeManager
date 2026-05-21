import { useState } from 'react';
import { colors, globalStyles } from '@/styles/global';
import { Text, View, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useScheduleStore } from '@/store/useScheduleStore';

export default function AddSchedule({ onClose }: { onClose: () => void }) {
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [time, setTime] = useState('');

    const addSchedule = useScheduleStore((state) => state.addSchedule);

    const selectedDay = useScheduleStore((state) => state.selectedDay)

    const handleAddSchedule = () => {
        if (!name.trim() || !time.trim()) {
            Alert.alert("Missing Info", "Please enter atleast a name and a time.");
            return;
        }
        const randomColor = SCHEDULE_COLORS[Math.floor(Math.random() * SCHEDULE_COLORS.length)];
        
        addSchedule({
            id: Date.now().toString(),
            name,
            location: location || 'No location',
            time,
            color: randomColor,
            day: selectedDay,
        });
        onClose();
    };

    return (
        <View style={[globalStyles.container, { paddingTop: 40 }]}>
            <View style={styles.header}>
                <Text style={globalStyles.title}>Add Schedule</Text>
                <TouchableOpacity onPress={onClose}>
                    <Text style={{ color: colors.accent, fontWeight: '600' }}>Cancel</Text>
                </TouchableOpacity>
            </View>

                <TextInput
                 style={styles.input}
                 placeholder='Schedule name (e.g. Maths Test)'
                 placeholderTextColor={colors.textSecondary}
                 value={name}
                 onChangeText={setName}
                />

                <View style={styles.row}>
                    <TextInput
                     style={[styles.input, styles.rowInput]}
                     placeholder='Location'
                     placeholderTextColor={colors.textSecondary}
                     value={location}
                     onChangeText={setLocation}
                    />
                    <TextInput 
                     style={[styles.input, styles.rowInput]}
                     placeholder='Time (e.g. 9:00 AM)'
                     placeholderTextColor={colors.textSecondary}
                     value={time}
                     onChangeText={setTime}
                    />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleAddSchedule}>
                    <Text style={styles.buttonText}>Add to Schedule</Text>
                </TouchableOpacity>

                <Text style={styles.hint}>A colour will be assigned automatically ✨</Text>
        </View>
    );
}

const SCHEDULE_COLORS = [
    // --- COOL & CALM (Blues/Teals) ---
    '#5D9CEC', // Soft Sky
    '#4FC3F7', // Arctic Blue
    '#00D2D3', // Cyan Jewel
    '#0abde3', // Coastal Wave
    '#2e86de', // Royal Blue
    '#81ecec', // Electric Ice
    
    // --- FRESH & ORGANIC (Greens/Mints) ---
    '#48CFAD', // Mint Leaf
    '#1dd1a1', // Pure Jade
    '#00DFA2', // Emerald Spark
    '#55efc4', // Magic Mint
    '#BADC58', // Pistachio
    '#26de81', // Algae Green
    
    // --- LUXE PURPLE & INDIGO (Focus) ---
    '#AC92EC', // Soft Lavender
    '#D4A5FF', // Neon Lilac
    '#a29bfe', // Shy Moment
    '#6c5ce7', // Deep Gigglins
    '#5f27cd', // Purple Power
    '#9b59b6', // Amethyst
    
    // --- WARM & ENERGETIC (Oranges/Yellows) ---
    '#FF9F43', // Sun Orange
    '#f9ca24', // Sunglow
    '#fab1a0', // Terracotta
    '#ffeaa7', // Champagne
    '#fdcb6e', // Golden Sand
    '#e17055', // Burnt Sienna
    
    // --- BOLD & VIBRANT (Pinks/Reds) ---
    '#EC64AD', // Pink Rose
    '#f368e0', // Soft Magenta
    '#ff7675', // Muted Coral
    '#ee5253', // Crimson Heart
    '#ff9ff3', // Jigglypuff Pink
    '#e84393', // Raspberry
];

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    input: {
        backgroundColor: colors.surface,
        color: colors.text,
        padding: 16,
        borderRadius: 12,
        fontSize: 16,
        marginTop: 16,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    rowInput: {
        flex: 1
    },
    button: {
        backgroundColor: colors.accent,
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 30,
    },
    buttonText: {
        color: colors.background,
        fontSize: 16,
        fontWeight: 'bold',
    },
    hint: {
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: 15,
        fontSize: 13,
        fontStyle: 'italic',
    }
});



