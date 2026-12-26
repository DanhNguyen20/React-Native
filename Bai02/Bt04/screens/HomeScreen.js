
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>
          BOOK STORE
        </Text>

        <Text style={styles.bannerSubtitle}>
          Không gian dành cho người yêu sách
        </Text>
      </View>

      <View style={styles.welcome}>
        <Text style={styles.welcomeTitle}>
          Chào mừng bạn!
        </Text>

        <Text style={styles.welcomeText}>
          Khám phá những cuốn sách hay và bổ ích.
          Mỗi trang sách là một hành trình mới.
        </Text>
      </View>

      <Image
        source={{
          uri: 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg',
        }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.heading}>
        Khám phá thế giới sách
      </Text>

      <Text style={styles.description}>
        Tìm kiếm những cuốn sách yêu thích,
        bổ sung kiến thức và phát triển bản thân
        mỗi ngày.
      </Text>

      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('List')}
      >
        <Text style={styles.buttonText}>
          XEM DANH SÁCH SÁCH →
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        BOOK STORE - Tri thức là sức mạnh
      </Text>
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
    alignItems: 'center',
    paddingBottom: 30,
  },

  banner: {
    width: '100%',
    backgroundColor: '#6C63FF',
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
  },

  bannerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  bannerSubtitle: {
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: 8,
  },

  welcome: {
    width: '100%',
    marginTop: 25,
  },

  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333333',
  },

  welcomeText: {
    fontSize: 14,
    color: '#777777',
    marginTop: 8,
    lineHeight: 22,
  },

  image: {
    width: 190,
    height: 220,
    marginTop: 15,
  },

  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 15,
  },

  description: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 10,
  },

  button: {
    backgroundColor: '#6C63FF',
    width: '100%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  footer: {
    color: '#999999',
    fontSize: 12,
    marginTop: 25,
  },
});
