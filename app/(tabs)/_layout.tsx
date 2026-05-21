import { colors } from '@/styles/global';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: colors.background,
                    borderTopColor: colors.border,
                    height: 85,
                    paddingBottom: 12,
                    elevation: 0,
                    borderTopWidth: 0,
    

                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.secondary,

            }}
        >
            <Tabs.Screen
             name='index' 
             options = {{
                title: 'Home',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name='grid-outline' size={size} color={color} />
                ),
             }}
            />
            <Tabs.Screen 
             name='schedule' 
             options = {{
                title: 'Schedule',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name='calendar-outline' size={size} color={color} />
                ),
             }}
            />
            <Tabs.Screen 
             name='tasks'
             options = {{
                title: 'Tasks',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name='checkbox-outline' size={size} color={color} />
                ),
             }}
            />
            <Tabs.Screen 
             name='habits'
             options = {{
                title: 'Habits',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name='flame-outline' size={size} color={color} />
                ),
             }}
            />
        </Tabs>
    );
}

