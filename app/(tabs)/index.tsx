import { StyleSheet, Text, View, ScrollView, } from "react-native";
import { globalStyles } from '@/styles/global';
import DateComponent from '@/components/dateComponent';
import TimeComponent from '@/components/timeComponent';
import GithubIcon from '@/components/githubIcon';
import DeviceInfo from '@/components/deviceinfoComponent'
import StatusGrid from '@/components/statusGrid'
import LatestSchedule from '@/components/latestSchedule';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScheduleStore } from '@/store/useScheduleStore';



export default function HomeScreen() {

  const schedules = useScheduleStore((state) => state.schedules);

  return (
    <SafeAreaView style={globalStyles.container} edges={['top']}>
      <ScrollView>
        <View style={styles.headerRow}>
          <Text style={globalStyles.title}>Welcome!</Text>
          <GithubIcon />
        </View>
        <DateComponent />
        <StatusGrid />
        <LatestSchedule />
        </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
})