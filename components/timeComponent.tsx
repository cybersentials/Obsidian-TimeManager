import { StyleSheet, Text, View } from 'react-native';
import { colors, globalStyles } from '@/styles/global';

export default function TimeComponent() {
    const currentTime = new Date().toLocaleTimeString('en-BB', {
        hour: 'numeric',
        minute: 'numeric'
    });

    return(
        <View style={globalStyles.header}>
            <Text style={styles.date}>{currentTime}</Text>
        </View>
    );
}

    const styles = StyleSheet.create({
        date: {
            fontSize: 14,
            color: colors.textSecondary,
            marginTop: 4,
            marginBottom: 30,
        },
    });

