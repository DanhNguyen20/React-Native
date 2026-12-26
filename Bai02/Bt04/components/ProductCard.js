
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {product.price}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>

        <Text style={styles.detail}>
          Xem chi tiết →
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 6,
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 145,
    backgroundColor: '#FFFFFF',
  },

  info: {
    padding: 11,
  },

  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    minHeight: 36,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E74C3C',
    marginTop: 7,
  },

  description: {
    fontSize: 12,
    color: '#777777',
    lineHeight: 18,
    marginTop: 6,
  },

  detail: {
    color: '#6C63FF',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 10,
  },
});
