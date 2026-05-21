import { StyleSheet, Text, View } from 'react-native';
import { colors, globalStyles } from '@/styles/global';

export default function DateComponent() {
    const currentDate = new Date().toLocaleDateString('en-BB', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
    
    const currentTime = new Date().toLocaleTimeString('en-BB', {
        hour: 'numeric',
        minute: 'numeric'
    });
    

    return (
        <View style={globalStyles.header}>
            <Text style={styles.date}>{currentDate} • {currentTime}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    date: {
        fontSize: 14,
        color: colors.text,
        marginTop: 4,
        }
});
