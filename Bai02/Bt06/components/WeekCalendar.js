
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { weekDays } from '../data/schedules';

export default function WeekCalendar({ selectedDay, onSelectDay }) {
  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Lịch học trong tuần
      </Text>

      <View style={styles.days}>
        {weekDays.map((item) => {
          const active = selectedDay === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.dayItem,
                active && styles.activeDay,
              ]}
              onPress={() => onSelectDay(item.id)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.dayName,
                  active && styles.activeText,
                ]}
              >
                {item.name}
              </Text>

              <Text
                style={[
                  styles.date,
                  active && styles.activeText,
                ]}
              >
                {item.date}
              </Text>

            </TouchableOpacity>
          );
        })}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
  },

  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 15,
  },

  days: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  dayItem: {
    width: 42,
    height: 65,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },

  activeDay: {
    backgroundColor: '#6C63FF',
  },

  dayName: {
    fontSize: 12,
    color: '#777777',
    fontWeight: 'bold',
  },

  date: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 5,
  },

  activeText: {
    color: '#FFFFFF',
  },
});
