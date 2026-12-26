
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>

      <Text style={styles.logo}>
        📚 SCHEDULE APP
      </Text>

      <Text style={styles.subtitle}>
        LỊCH HỌC CỦA TÔI
      </Text>

      <View style={styles.studentBox}>
        <Text style={styles.student}>
          Sinh viên: Nguyễn Văn A
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#6C63FF',
    padding: 25,
    paddingTop: 35,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#E8E6FF',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 2,
  },

  studentBox: {
    backgroundColor: '#827AFF',
    padding: 10,
    borderRadius: 10,
    marginTop: 18,
  },

  student: {
    color: '#FFFFFF',
    fontSize: 13,
    textAlign: 'center',
  },
});
