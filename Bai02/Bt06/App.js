
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';

import Header from './components/Header';
import WeekCalendar from './components/WeekCalendar';
import ScheduleCard from './components/ScheduleCard';

import { schedules, weekDays } from './data/schedules';

export default function App() {

  const [selectedDay, setSelectedDay] = useState('2');

  const selectedSchedules = schedules.filter(
    (item) => item.day === selectedDay
  );

  const selectedDate = weekDays.find(
    (item) => item.id === selectedDay
  );

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        backgroundColor="#6C63FF"
        barStyle="light-content"
      />

      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        <WeekCalendar
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
        />

        <View style={styles.scheduleHeader}>

          <View>
            <Text style={styles.scheduleTitle}>
              Thời khóa biểu
            </Text>

            <Text style={styles.dateText}>
              Thứ {selectedDate.name === 'CN' ? 'Chủ nhật' : selectedDate.name.replace('T', '')}
              {' '} - Ngày {selectedDate.date}
            </Text>
          </View>

          <View style={styles.countBox}>
            <Text style={styles.countText}>
              {selectedSchedules.length} môn
            </Text>
          </View>

        </View>

        {selectedSchedules.length > 0 ? (

          selectedSchedules.map((item) => (
            <ScheduleCard
              key={item.id}
              item={item}
            />
          ))

        ) : (

          <View style={styles.emptyBox}>

            <Text style={styles.emptyIcon}>
              📅
            </Text>

            <Text style={styles.emptyTitle}>
              Hôm nay chưa có lịch học!
            </Text>

            <Text style={styles.emptyText}>
              Bạn có thể nghỉ ngơi hoặc chuẩn bị bài cho ngày tiếp theo.
            </Text>

          </View>

        )}

        <Text style={styles.footer}>
          Chúc bạn có một ngày học tập hiệu quả!
        </Text>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F3FF',
  },

  content: {
    padding: 18,
    paddingBottom: 30,
  },

  scheduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 17,
  },

  scheduleTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#333333',
  },

  dateText: {
    fontSize: 13,
    color: '#888888',
    marginTop: 5,
  },

  countBox: {
    backgroundColor: '#E8E6FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },

  countText: {
    color: '#6C63FF',
    fontWeight: 'bold',
    fontSize: 12,
  },

  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },

  emptyIcon: {
    fontSize: 45,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 15,
    textAlign: 'center',
  },

  emptyText: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21,
  },

  footer: {
    color: '#999999',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 25,
  },
});
