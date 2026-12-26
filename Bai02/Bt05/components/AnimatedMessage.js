
import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';

export default function AnimatedMessage({ visible }) {

  const scale = useRef(
    new Animated.Value(0.5)
  ).current;

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    if (visible) {
      scale.setValue(0.5);
      opacity.setValue(0);

      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          friction: 4,
          tension: 60,
          useNativeDriver: true,
        }),

        Animated.timing(opacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start();

    } else {
      scale.setValue(0.5);
      opacity.setValue(0);
    }
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.message,
        {
          opacity: opacity,
          transform: [
            { scale: scale },
          ],
        },
      ]}
    >

      <Text style={styles.icon}>
        🎉
      </Text>

      <Text style={styles.title}>
        CHÚC MỪNG!
      </Text>

      <Text style={styles.description}>
        Bạn đã hoàn thành mục tiêu học tập hôm nay!
      </Text>

      <Text style={styles.reward}>
        Hãy tiếp tục phát huy nhé!
      </Text>

    </Animated.View>
  );
}

const styles = StyleSheet.create({
  message: {
    backgroundColor: '#E8FFF0',
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#A5E6B8',
  },

  icon: {
    fontSize: 42,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#16A34A',
    marginTop: 10,
  },

  description: {
    fontSize: 14,
    color: '#333333',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
  },

  reward: {
    fontSize: 13,
    color: '#16A34A',
    fontWeight: 'bold',
    marginTop: 10,
  },
});
