import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { colors, globalStyles } from '@/styles/global';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTaskStore } from '@/store/useTaskStore';
import TaskItem from '@/components/taskItem';
import AddTask from '@/components/addTask';
import { getTaskMetadata } from '@/utils/dateHelpers';


export default function TasksScreen() {
    const { tasks, toggleTask, deleteTask } = useTaskStore();
    const [modalVisible, setModalVisible] = useState(false);
    const remainingCount = tasks.filter(t => !t.completed).length;

    const renderSection = (title: string, targetCategory: 'today' | 'week' | 'upcoming') => {
        const sectionTasks = tasks.filter(t => {
            const { category: taskCategory } = getTaskMetadata(t.dueDate);
            return taskCategory === targetCategory;
        })
        
        if (sectionTasks.length === 0) return null;

        return (
            <View style={{ marginBottom: 30 }}>
                <Text style={styles.sectionTitle}>{title}</Text>
                {sectionTasks
                 .sort((a, b) => {
                    if (a.completed !== b.completed) return a.completed ? 1 : -1;
                    return a.dueDate.localeCompare(b.dueDate);
                 })
                 .map(item => (
                    <TaskItem
                      key={item.id}
                      id={item.id}
                      text={item.text}
                      completed={item.completed}
                      dueDate={item.dueDate}
                      onToggle={() => toggleTask(item.id)}
                      onLongPress={() => deleteTask(item.id)}                     
                    />
                 ))
                }
            </View>
        );
    };

        return (
        <SafeAreaView style={globalStyles.container} edges={['top']}>
            <View style={styles.header}>
                <View>
                    <Text style={globalStyles.title}>Tasks</Text>
                    <Text style={{ color: colors.textSecondary }}>{remainingCount} remaining</Text>
                </View>
                <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
                    <Ionicons name="add" size={28} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
                {renderSection('TODAY', 'today')}
                {renderSection('THIS WEEK', 'week')}
                {renderSection('UPCOMING', 'upcoming')}

                {tasks.length === 0 && (
                    <View style={{ alignItems: 'center', marginTop: 100 }}>
                        <Ionicons name='checkmark-done-circle-outline' size={60} color={colors.border}/>
                        <Text style={{ color: colors.textDim, fontSize: 16, marginTop: 10}}>All clear for now!</Text>
                    </View>
                )}
            </ScrollView>

            <Modal 
             visible={modalVisible} 
             animationType="slide" 
             presentationStyle="pageSheet"
             onRequestClose={() => setModalVisible(false)}
            >
                <AddTask onClose={() => setModalVisible(false)} />
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, marginBottom: 10 },
    addButton: { backgroundColor: colors.surface, width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.border },
    sectionTitle: { color: colors.textSecondary, fontSize: 13, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10 }
});
