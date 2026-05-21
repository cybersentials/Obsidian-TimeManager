import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/styles/global';

type StatusCardProps = {
    value: string;
    label: string;
    valueColor: string,
};

export default function StatusCard({
    value,
    label,
    valueColor,
}: StatusCardProps) {
    return (
        <View style={styles.card}>
            <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
            <Text style={styles.label}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#17171a',
        borderRadius: 16,
        padding: 16,
        width: '48%',
        minHeight: 125,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#1f1f23'
    },
    label: {
        fontSize: 17,
        color: colors.textSecondary,
        textTransform: 'lowercase',
        letterSpacing: 0.5,
    },
    value: {
        fontSize: 40,
        fontWeight: 'bold',
        marginTop: 4,
    }
})

