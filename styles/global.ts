import { StyleSheet } from 'react-native';

export const colors = {
  background: '#0a0a0f',
  header: '#12121a',
  surface: '#1a1b26',
  surface2: '#21222d',   // add this - useful for cards on top of surface
  primary: '#d4a5ff',
  secondary: '#8b5cf6',
  accent: '#a78bfa',     // mid point between primary & secondary, good for active states
  text: '#F5F7FF',
  textSecondary: '#A1A1AA',
  textDim: '#64648a',    // add this - for placeholder text, disabled states
  border: '#2a2d3a',
  borderLight: '#353649', // add this - for subtle dividers
  alert: '#ff4d6a',
  success: '#34d399',    // add this - habits streak, done tasks
  warning: '#fbbf24',    // add this - due soon, upcoming deadlines
}

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        paddingTop: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.textSecondary,
        marginTop: 30,
        marginBottom: 16,
    },
    empty: {
        color: colors.textSecondary,
        fontSize: 14,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    text: {
        color: colors.text
    },
})