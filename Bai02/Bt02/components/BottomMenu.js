
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BottomMenu() {
  return (
    <View style={styles.container}>
      <View style={styles.item}>
        <Text style={styles.activeIcon}>⌂</Text>
        <Text style={styles.activeText}>Home</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.icon}>▤</Text>
        <Text style={styles.text}>Courses</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.icon}>◷</Text>
        <Text style={styles.text}>Schedule</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.icon}>◎</Text>
        <Text style={styles.text}>Profile</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop: 13,
    paddingBottom: 13,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderTopWidth: 1,
    borderColor: '#EDF0EA',
  },

  item: {
    alignItems: 'center',
    minWidth: 55,
  },

  icon: {
    fontSize: 23,
    color: '#A5B0A8',
  },

  activeIcon: {
    fontSize: 25,
    color: '#398D6C',
    fontWeight: 'bold',
  },

  text: {
    fontSize: 10,
    color: '#A5B0A8',
    marginTop: 4,
  },

  activeText: {
    fontSize: 10,
    color: '#398D6C',
    fontWeight: 'bold',
    marginTop: 4,
  },
});
