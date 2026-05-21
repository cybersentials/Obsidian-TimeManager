import { StyleSheet, TouchableOpacity, Image, Linking, Alert } from 'react-native';
import { colors } from '@/styles/global';
const githubLogo = require('../assets/images/github-logo.png'); 

export default function GithubIcon() {
    const handleGithubPress = async () => {
        const url = 'https://github.com/cybersentials'; 
        const supported = await Linking.canOpenURL(url);

        if (supported) {
            await Linking.openURL(url);
        } else {
            Alert.alert('Error', "Don't know how to open this URL");
        }
    };

    return (
        <TouchableOpacity
            style={styles.iconContainer}
            onPress={handleGithubPress}
            activeOpacity={0.7}
        >
            <Image source={githubLogo} style={styles.tinyLogo} />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    iconContainer: {
        padding: 5,
        tintColor: colors.text
    },
    tinyLogo: {
        width: 29,
        height: 29,
        borderRadius: 15,
    },
});