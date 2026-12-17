
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Image
} from 'react-native';

const products = [
  {
    id: 1,
    name: 'Frieza Final Form',
    price: 450000,
    category: 'Normal',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lwvae80rl42h59'
  },
  {
    id: 2,
    name: 'Golden Frieza',
    price: 650000,
    category: 'Gold',
    image: 'https://fatcatcollectibles.in/cdn/shop/files/1_5000x_ee2ac692-bc95-470d-ae48-b698b2bfec8a.webp?v=1735659244&width=2048'
  },
  {
    id: 3,
    name: 'Black Frieza',
    price: 850000,
    category: 'Black',
    image: 'https://tse4.mm.bing.net/th/id/OIP.7M4451rCEQeCAWRxaFJfPwHaJQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  {
    id: 4,
    name: 'Frieza First Form',
    price: 350000,
    category: 'Normal',
    image: 'https://th.bing.com/th?id=OIF.td96Tg42jBzi6t2%2bwqbTHw&r=0&rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  {
    id: 5,
    name: 'Mecha Frieza',
    price: 550000,
    category: 'Special',
    image: 'https://th.bing.com/th/id/OIP.RuaGZMelSc-Uwvammo9hYQHaJQ?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3'
  }
];

export default function App() {
  const [filter, setFilter] = useState('All');
  const [cart, setCart] = useState([]);

  const filteredProducts = products.filter(item =>
    filter === 'All' || item.category === filter
  );

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
    Alert.alert(
      'Thành công',
      'Đã thêm ' + product.name + ' vào giỏ hàng!'
    );
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.logo}>FRIEZA STORE 👾</Text>
          <Text style={styles.subtitle}>
            THE LEGENDARY FIGURE SHOP
          </Text>
          <Text style={styles.bannerTitle}>
            COLLECT YOUR POWER!
          </Text>
          <Text style={styles.bannerText}>
            Khám phá bộ sưu tập mô hình Frieza cực chất.
          </Text>
        </View>

        {/* CART */}
        <View style={styles.cartBox}>
          <Text style={styles.cartTitle}>
            🛒 Giỏ hàng của bạn
          </Text>

          <Text style={styles.cartInfo}>
            {cart.length} sản phẩm
          </Text>

          <Text style={styles.total}>
            Tổng tiền: {total.toLocaleString('vi-VN')}đ
          </Text>

          {cart.map((item, index) => (
            <View style={styles.cartItem} key={index}>
              <Text style={styles.cartItemName}>
                {item.name}
              </Text>

              <TouchableOpacity
                onPress={() => removeFromCart(index)}
              >
                <Text style={styles.delete}>Xóa</Text>
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity
            style={styles.checkout}
            onPress={() => Alert.alert(
              'Đơn hàng của bạn',
              cart.length
                ? 'Số lượng: ' + cart.length +
                  '\nTổng tiền: ' +
                  total.toLocaleString('vi-VN') + 'đ'
                : 'Giỏ hàng đang trống!'
            )}
          >
            <Text style={styles.checkoutText}>
              THANH TOÁN
            </Text>
          </TouchableOpacity>
        </View>

        {/* PRODUCT TITLE */}
        <Text style={styles.sectionTitle}>
          BỘ SƯU TẬP FRIEZA
        </Text>

        <Text style={styles.sectionSubtitle}>
          Những mô hình cực đẹp dành cho fan Dragon Ball
        </Text>

        {/* FILTER */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filters}
        >
          {['All', 'Normal', 'Gold', 'Black', 'Special'].map(item => (
            <TouchableOpacity
              key={item}
              onPress={() => setFilter(item)}
              style={[
                styles.filterButton,
                filter === item && styles.activeFilter
              ]}
            >
              <Text style={[
                styles.filterText,
                filter === item && styles.activeFilterText
              ]}>
                {item === 'All' ? 'Tất cả' :
                 item === 'Normal' ? 'Normal' :
                 item === 'Gold' ? 'Golden' :
                 item === 'Black' ? 'Black' : 'Special'}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* PRODUCT LIST */}
        <View style={styles.productList}>
          {filteredProducts.map(item => (
            <View key={item.id} style={styles.productCard}>

              <View style={styles.productImage}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.figureImage}
                  resizeMode="contain"
                />
              </View>

              <Text style={styles.productLabel}>
                FRIEZA FIGURE
              </Text>

              <Text style={styles.productName}>
                {item.name}
              </Text>

              <Text style={styles.category}>
                {item.category}
              </Text>

              <Text style={styles.price}>
                {item.price.toLocaleString('vi-VN')}đ
              </Text>

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.addButtonText}>
                  + THÊM VÀO GIỎ
                </Text>
              </TouchableOpacity>

            </View>
          ))}
        </View>

        {/* FOOTER */}
        <View style={styles.footerBox}>
          <Text style={styles.footerTitle}>
            FRIEZA STORE
          </Text>

          <Text style={styles.footer}>
            © 2026 - THANK YOU FOR VISITING!
          </Text>

          <Text style={styles.footer}>
            The Legendary Figure Collection
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100D18'
  },

  header: {
    backgroundColor: '#32104F',
    padding: 25,
    paddingTop: 45,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25
  },

  logo: {
    color: '#E8C5FF',
    fontSize: 25,
    fontWeight: 'bold'
  },

  subtitle: {
    color: '#C7A2E8',
    fontSize: 11,
    marginTop: 5,
    letterSpacing: 2
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 30
  },

  bannerText: {
    color: '#E2D5EE',
    marginTop: 8,
    fontSize: 14
  },

  cartBox: {
    backgroundColor: '#241833',
    margin: 18,
    padding: 18,
    borderRadius: 15
  },

  cartTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold'
  },

  cartInfo: {
    color: '#C8B6D8',
    marginTop: 10
  },

  total: {
    color: '#F3C85B',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 8
  },

  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#49345C'
  },

  cartItemName: {
    color: '#FFFFFF',
    fontSize: 13
  },

  delete: {
    color: '#FF6B81',
    fontWeight: 'bold'
  },

  checkout: {
    backgroundColor: '#8B45C5',
    padding: 13,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center'
  },

  checkoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 18,
    marginTop: 12
  },

  sectionSubtitle: {
    color: '#BCA2D3',
    marginHorizontal: 18,
    marginTop: 7,
    fontSize: 12
  },

  filters: {
    marginHorizontal: 12,
    marginTop: 15,
    marginBottom: 10
  },

  filterButton: {
    padding: 11,
    backgroundColor: '#291B38',
    borderRadius: 10,
    marginHorizontal: 5
  },

  activeFilter: {
    backgroundColor: '#8B45C5'
  },

  filterText: {
    color: '#D8C7E6',
    fontSize: 12
  },

  activeFilterText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  productList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 15
  },

  productCard: {
    width: '48%',
    backgroundColor: '#241833',
    borderRadius: 15,
    padding: 10,
    marginTop: 12
  },

  productImage: {
    height: 145,
    backgroundColor: '#E8D9F4',
    borderRadius: 10,
    overflow: 'hidden'
  },

  figureImage: {
    width: '100%',
    height: '100%'
  },

  productLabel: {
    color: '#C7A2E8',
    fontSize: 9,
    fontWeight: 'bold',
    marginTop: 10
  },

  productName: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    marginTop: 5
  },

  category: {
    color: '#BCA2D3',
    marginTop: 5,
    fontSize: 12
  },

  price: {
    color: '#F3C85B',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8
  },

  addButton: {
    backgroundColor: '#8B45C5',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center'
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold'
  },

  footerBox: {
    backgroundColor: '#241833',
    padding: 25,
    marginTop: 25
  },

  footerTitle: {
    color: '#E8C5FF',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center'
  },

  footer: {
    color: '#A998B8',
    textAlign: 'center',
    marginTop: 8,
    fontSize: 11
  }
});
