
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatCard({ title, value, color }) {
  return (
    <View style={[styles.card, { backgroundColor: color }]}>
      <View style={styles.dot} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 105,
    marginHorizontal: 5,
    borderRadius: 18,
    padding: 12,
    justifyContent: 'space-between',
  },

  dot: {
    width: 8,
    height: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },

  value: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#172E35',
  },

  title: {
    fontSize: 10,
    color: '#566A60',
    fontWeight: '600',
  },
});
