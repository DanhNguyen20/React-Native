
import React from 'react';

import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

export default function ActionButton({
  completed,
  onPress,
  onReset,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        completed && styles.resetButton,
      ]}
      activeOpacity={0.8}
      onPress={completed ? onReset : onPress}
    >
      <Text style={styles.buttonText}>
        {completed ? '↻ LÀM LẠI MỤC TIÊU' : '▶ BẮT ĐẦU HỌC'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#6C63FF',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 25,
    elevation: 3,
  },

  resetButton: {
    backgroundColor: '#FF9800',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
