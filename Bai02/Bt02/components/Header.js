
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.smallText}>MONDAY, LEARNING DAY</Text>
        <Text style={styles.greeting}>Xin chào, bạn! 👋</Text>
        <Text style={styles.name}>Nguyễn Thành Danh</Text>
        <Text style={styles.mssv}>MSSV: CD-CNTT18B05</Text>
      </View>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>D</Text>
        <View style={styles.online} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  smallText: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: '#91A097',
    fontWeight: 'bold',
  },

  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#172E35',
    marginTop: 7,
  },

  name: {
    fontSize: 14,
    color: '#3B9874',
    fontWeight: 'bold',
    marginTop: 5,
  },

  mssv: {
    color: '#9AA49C',
    fontSize: 11,
    marginTop: 3,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 20,
    backgroundColor: '#DDF3E8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#28664D',
    fontWeight: 'bold',
    fontSize: 25,
  },

  online: {
    position: 'absolute',
    width: 12,
    height: 12,
    backgroundColor: '#65B994',
    borderRadius: 10,
    right: -2,
    bottom: -2,
    borderWidth: 2,
    borderColor: '#F7F8F3',
  },
});
