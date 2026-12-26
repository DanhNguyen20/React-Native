
# BT04 - MULTISCREEN APP

## 1. Thông tin bài tập

- Tên ứng dụng: MultiScreenApp
- Chủ đề: Cửa hàng sách BOOK STORE
- Công nghệ: React Native
- Framework: Expo
- Ngôn ngữ: JavaScript
- Điều hướng: Stack Navigation

## 2. Link ứng dụng Expo

Link ứng dụng:
[MultiScreenApp - Expo](https://snack.expo.dev/@nguyenthanhdanh/multiscreenapp)

## 3. Giới thiệu ứng dụng

MultiScreenApp là ứng dụng bán sách được xây dựng bằng React Native và Expo.

Ứng dụng giúp người dùng xem danh sách sách, tìm hiểu thông tin chi tiết của từng sản phẩm và di chuyển giữa các màn hình bằng Stack Navigation.

## 4. Các màn hình trong ứng dụng

### 4.1. HomeScreen - Trang chủ

- Hiển thị tên cửa hàng BOOK STORE.
- Hiển thị lời chào và giới thiệu cửa hàng.
- Hiển thị hình ảnh sách.
- Có nút xem danh sách sản phẩm.
- Nhấn nút để chuyển sang ListScreen.

### Hình ảnh giao diện HomeScreen

![HomeScreen](![alt text](image.png))

### 4.2. ListScreen - Danh sách sản phẩm

- Hiển thị danh sách 6 cuốn sách.
- Sử dụng FlatList để hiển thị sản phẩm.
- Hiển thị sản phẩm theo 2 cột.
- Mỗi sản phẩm có hình ảnh, tên, giá và mô tả.
- Nhấn vào sản phẩm để chuyển sang DetailScreen.

### Hình ảnh giao diện ListScreen

![ListScreen](![alt text](image-2.png))

### 4.3. DetailScreen - Chi tiết sản phẩm

- Hiển thị hình ảnh sản phẩm.
- Hiển thị tên sách.
- Hiển thị giá bán.
- Hiển thị mô tả chi tiết.
- Hiển thị mã sản phẩm.
- Có nút quay lại danh sách sản phẩm.

### Hình ảnh giao diện DetailScreen

![DetailScreen](![alt text](image-3.png))

## 5. Các component sử dụng

### 5.1. Component ProductCard

- Nhận dữ liệu sản phẩm thông qua props.
- Hiển thị hình ảnh sản phẩm.
- Hiển thị tên sách.
- Hiển thị giá bán.
- Hiển thị mô tả.
- Có sự kiện onPress để xem chi tiết sản phẩm.

### Hình ảnh ProductCard

![ProductCard](![alt text](image-4.png))

### 5.2. Component App

- Sử dụng NavigationContainer.
- Sử dụng createNativeStackNavigator.
- Quản lý chuyển đổi giữa 3 màn hình.
- Thiết lập tiêu đề và màu sắc thanh điều hướng.

## 6. Các đoạn code quan trọng

### 6.1. Stack Navigation

```jsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="List"
          component={ListScreen}
        />

        <Stack.Screen
          name="Detail"
          component={DetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

### 6.2. Điều hướng sang màn hình chi tiết

```jsx
navigation.navigate('Detail', {
  product: item,
});
```

### 6.3. Nhận dữ liệu sản phẩm

```jsx
const product = route.params?.product;
```

### 6.4. Nút quay lại

```jsx
onPress={() => navigation.goBack()}
```

### 6.5. Hiển thị danh sách bằng FlatList

```jsx
<FlatList
  data={products}
  keyExtractor={(item) => item.id}
  numColumns={2}
  renderItem={({ item }) => (
    <ProductCard
      product={item}
      onPress={() =>
        navigation.navigate('Detail', {
          product: item,
        })
      }
    />
  )}
/>
```

## 7. Công nghệ sử dụng

- React Native
- JavaScript
- Expo
- React Navigation
- Stack Navigation
- FlatList
- StyleSheet
- TouchableOpacity
- Image

## 8. Cấu trúc thư mục

```text
MultiScreenApp/
│
├── App.js
│
├── data/
│   └── products.js
│
├── components/
│   └── ProductCard.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── ListScreen.js
│   └── DetailScreen.js
│
├── screenshots/
│   ├── home.png
│   ├── list.png
│   ├── detail.png
│   └── productcard.png
│
└── README.md
```

## 9. Kết quả thực hiện

Ứng dụng đã xây dựng được 3 màn hình chính:

- HomeScreen: Trang chủ cửa hàng sách.
- ListScreen: Danh sách 6 sản phẩm.
- DetailScreen: Thông tin chi tiết sản phẩm.

Người dùng có thể chuyển từ trang chủ sang danh sách, chọn sản phẩm để xem chi tiết và quay lại danh sách bằng nút quay lại.

## 10. Thông tin sinh viên

- Họ và tên: [Điền họ và tên]
- Lớp: [Điền tên lớp]
- Môn học: Lập trình React Native
- Bài tập: BT04 - MultiScreenApp
