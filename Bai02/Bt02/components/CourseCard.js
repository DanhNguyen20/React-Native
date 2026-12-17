
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CourseCard({
  name,
  teacher,
  progress,
  color,
  icon,
  category,
}) {
  return (
    <View style={styles.card}>
      <View style={[styles.iconBox, { backgroundColor: color }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.category}>{category}</Text>

        <Text style={styles.name}>{name}</Text>

        <Text style={styles.teacher}>
          GV: {teacher}
        </Text>

        <View style={styles.bottom}>
          <View style={styles.track}>
            <View
              style={[
                styles.fill,
                {
                  width: `${progress}%`,
                  backgroundColor: '#59A982',
                },
              ]}
            />
          </View>

          <Text style={styles.percent}>{progress}%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEF0E9',
  },

  iconBox: {
    width: 60,
    height: 65,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 27,
  },

  content: {
    flex: 1,
    marginLeft: 14,
  },

  category: {
    color: '#8DA095',
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: 'bold',
  },

  name: {
    color: '#172E35',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 5,
  },

  teacher: {
    color: '#929C95',
    fontSize: 11,
    marginTop: 4,
  },

  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  track: {
    flex: 1,
    height: 5,
    backgroundColor: '#EDF1EC',
    borderRadius: 10,
    overflow: 'hidden',
  },

  fill: {
    height: 5,
    borderRadius: 10,
  },

  percent: {
    color: '#3B9874',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});
