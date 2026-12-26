
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

import ProgressCard from './components/ProgressCard';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';

export default function App() {
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const totalTasks = 5;

  const handleStart = () => {
    if (completed) return;

    const newProgress = Math.min(progress + 1, totalTasks);

    setProgress(newProgress);

    if (newProgress === totalTasks) {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setProgress(0);
    setCompleted(false);
  };

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>
          MY STUDY GOALS
        </Text>

        <Text style={styles.subtitle}>
          Chinh phục mục tiêu mỗi ngày!
        </Text>
      </View>

      <View style={styles.content}>

        <Text style={styles.heading}>
          Mục tiêu học tập
        </Text>

        <Text style={styles.description}>
          Hoàn thành 5 buổi học để đạt mục tiêu hôm nay.
        </Text>

        <ProgressCard
          progress={progress}
          total={totalTasks}
        />

        <ActionButton
          completed={completed}
          onPress={handleStart}
          onReset={handleReset}
        />

        <AnimatedMessage
          visible={completed}
        />

        <Text style={styles.footer}>
          Cố gắng từng ngày - Thành công sẽ đến!
        </Text>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F3FF',
  },

  header: {
    backgroundColor: '#6C63FF',
    padding: 28,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 8,
  },

  content: {
    flex: 1,
    padding: 20,
  },

  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 20,
  },

  description: {
    fontSize: 14,
    color: '#777777',
    marginTop: 8,
    lineHeight: 22,
  },

  footer: {
    color: '#999999',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 30,
  },
});
