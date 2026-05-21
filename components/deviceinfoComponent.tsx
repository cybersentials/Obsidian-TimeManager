import { StyleSheet, Text, View, Platform } from 'react-native';
import { colors, globalStyles } from "../styles/global";
import * as Device from 'expo-device';

export default function DeviceInfo() {
    return (
        <View>
            <Text style={styles.device}>Running on: {Platform.OS}</Text>
            <Text style={styles.device}>Device Model: {Device.modelName}</Text>
            <Text style={styles.device}>Device Brand: {Device.brand}</Text>
            <Text style={styles.device}>OS Version: {Device.osVersion}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    device: {
        fontSize: 10,
        color: colors.text,
        position: 'relative',
        bottom: 0,
        left: 0,
        zIndex: 1,
    }

})