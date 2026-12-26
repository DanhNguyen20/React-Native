
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ProgressCard({ progress, total }) {
  const percentage = (progress / total) * 100;

  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        Tiến độ hôm nay
      </Text>

      <View style={styles.row}>
        <Text style={styles.number}>
          {progress}/{total} buổi học
        </Text>

        <Text style={styles.percent}>
          {percentage}%
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${percentage}%` },
          ]}
        />
      </View>

      <Text style={styles.note}>
        {progress === total
          ? 'Bạn đã hoàn thành mục tiêu!'
          : `Còn ${total - progress} buổi học nữa. Cố lên!`}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    marginTop: 25,
    elevation: 4,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 12,
  },

  number: {
    fontSize: 15,
    color: '#555555',
  },

  percent: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#6C63FF',
  },

  progressBackground: {
    height: 13,
    backgroundColor: '#E8E6FF',
    borderRadius: 20,
    overflow: 'hidden',
  },

  progressFill: {
    height: 13,
    backgroundColor: '#6C63FF',
    borderRadius: 20,
  },

  note: {
    fontSize: 13,
    color: '#888888',
    marginTop: 15,
  },
});
