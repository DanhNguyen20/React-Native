
import React from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function ListScreen({ navigation }) {
  const handleProductPress = (product) => {
    navigation.navigate('Detail', {
      product: product,
    });
  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.heading}>
          Danh sách sản phẩm
        </Text>

        <Text style={styles.subtitle}>
          Khám phá những cuốn sách nổi bật
        </Text>

        <Text style={styles.count}>
          Có {products.length} sản phẩm
        </Text>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => handleProductPress(item)}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  header: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    elevation: 2,
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333333',
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
  },

  count: {
    fontSize: 13,
    color: '#6C63FF',
    fontWeight: 'bold',
    marginTop: 10,
  },

  list: {
    padding: 8,
    paddingBottom: 20,
  },
});
