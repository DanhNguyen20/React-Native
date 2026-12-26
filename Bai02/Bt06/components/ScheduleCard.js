
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ScheduleCard({ item }) {
  return (
    <View style={styles.card}>

      <View
        style={[
          styles.colorBar,
          { backgroundColor: item.color },
        ]}
      />

      <View style={styles.content}>

        <Text style={styles.subject}>
          {item.subject}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.info}>
            🕒 {item.time}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.info}>
            📍 {item.room}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.info}>
            👨‍🏫 {item.teacher}
          </Text>
        </View>

      </View>

      <View
        style={[
          styles.tag,
          { backgroundColor: item.color },
        ]}
      >
        <Text style={styles.tagText}>
          MÔN HỌC
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 13,
    overflow: 'hidden',
    elevation: 3,
  },

  colorBar: {
    width: 6,
  },

  content: {
    flex: 1,
    padding: 15,
  },

  subject: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },

  infoRow: {
    marginTop: 5,
  },

  info: {
    fontSize: 13,
    color: '#777777',
  },

  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    margin: 10,
  },

  tagText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
});
