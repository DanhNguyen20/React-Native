
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const product = route.params?.product;

  // Kiểm tra dữ liệu sản phẩm
  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Không tìm thấy sản phẩm!</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>QUAY LẠI</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>

        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {product.price}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>
          Thông tin sản phẩm
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Mã sản phẩm: {product.id}
          </Text>

          <Text style={styles.infoText}>
            Tình trạng: Đang kinh doanh
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>
            ← QUAY LẠI DANH SÁCH
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  content: {
    padding: 18,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 270,
    backgroundColor: '#FFFFFF',
  },

  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginTop: 20,
  },

  price: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#E74C3C',
    textAlign: 'center',
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 22,
  },

  label: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
  },

  description: {
    fontSize: 15,
    color: '#777777',
    lineHeight: 25,
    marginTop: 10,
  },

  infoBox: {
    backgroundColor: '#F5F3FF',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  infoText: {
    fontSize: 13,
    color: '#555555',
    marginVertical: 5,
  },

  button: {
    backgroundColor: '#6C63FF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
