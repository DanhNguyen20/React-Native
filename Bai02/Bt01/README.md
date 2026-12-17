BÀI THỰC HÀNH 02 – BÀI TẬP 01
MYAPP_V2 – FRIEZA STORE 👾
1. Thông tin bài tập
Tên ứng dụng: MyApp_V2
Tên chủ đề: FRIEZA STORE – Cửa hàng bán mô hình Frieza.
Nền tảng: React Native.
Công cụ phát triển: Expo.
Ngôn ngữ lập trình: JavaScript.
2. Link ứng dụng Expo

Truy cập ứng dụng MyApp_V2

3. Giới thiệu ứng dụng

FRIEZA STORE là ứng dụng bán mô hình nhân vật Frieza trong bộ truyện Dragon Ball. Ứng dụng được thiết kế dành cho những người yêu thích anime và có sở thích sưu tầm mô hình nhân vật.

Giao diện sử dụng tông màu tím, đen và trắng, tạo phong cách hiện đại và nổi bật.

4. Các chức năng chính
Hiển thị danh sách mô hình Frieza.
Hiển thị hình ảnh sản phẩm.
Hiển thị tên và giá sản phẩm.
Phân loại mô hình.
Lọc sản phẩm theo danh mục.
Thêm sản phẩm vào giỏ hàng.
Hiển thị số lượng sản phẩm trong giỏ hàng.
Tính tổng tiền sản phẩm.
Xóa sản phẩm khỏi giỏ hàng.
5. Các thành phần React Native sử dụng
Thành phần	Chức năng
View	Tạo bố cục giao diện
Text	Hiển thị nội dung
ScrollView	Cuộn màn hình
TouchableOpacity	Tạo nút tương tác
SafeAreaView	Tạo vùng hiển thị an toàn
Image	Hiển thị hình ảnh sản phẩm
StyleSheet	Thiết kế giao diện
useState	Quản lý trạng thái
Alert	Hiển thị thông báo
6. Các đoạn code và sự thay đổi giao diện
6.1. Giao diện Header

Sử dụng View và Text để tạo tên cửa hàng, slogan và lời giới thiệu.

Code:

jsx
<View style={styles.header}>
  <Text style={styles.logo}>FRIEZA STORE</Text>
  <Text style={styles.subtitle}>
    THE LEGENDARY FIGURE SHOP
  </Text>
  <Text style={styles.bannerTitle}>
    COLLECT YOUR POWER!
  </Text>
</View>


Hình ảnh: screenshots/01-header.png

6.2. Giao diện danh sách sản phẩm

Sử dụng View, Image và Text để hiển thị hình ảnh, tên và giá mô hình.

Code:

jsx
<View style={styles.productCard}>
  <Image
    source={{ uri: item.image }}
    style={styles.figureImage}
    resizeMode="contain"
  />
  <Text style={styles.productName}>{item.name}</Text>
  <Text style={styles.price}>
    {item.price.toLocaleString('vi-VN')}đ
  </Text>
</View>


Hình ảnh: screenshots/02-products.png

6.3. Giao diện bộ lọc sản phẩm

Sử dụng TouchableOpacity để tạo các nút lọc sản phẩm theo danh mục.

Code:

jsx
{['All', 'Normal', 'Gold', 'Black', 'Special'].map(item => (
  <TouchableOpacity
    key={item}
    onPress={() => setFilter(item)}
  >
    <Text>{item}</Text>
  </TouchableOpacity>
))}


Hình ảnh: screenshots/03-filter.png

6.4. Giao diện giỏ hàng

Sử dụng useState để quản lý danh sách sản phẩm và tính tổng tiền.

Code:

jsx
const [cart, setCart] = useState([]);

const addToCart = (product) => {
  setCart(prev => [...prev, product]);
};

const total = cart.reduce(
  (sum, item) => sum + item.price, 0
);


Hình ảnh: screenshots/04-cart.png

6.5. Giao diện xóa sản phẩm

Sử dụng TouchableOpacity để xóa sản phẩm khỏi giỏ hàng.

Code:

jsx
const removeFromCart = (index) => {
  setCart(prev => prev.filter((_, i) => i !== index));
};


Hình ảnh: screenshots/05-delete.png

7. Thay đổi giao diện bằng StyleSheet

Các thay đổi giao diện đã thực hiện:

Thay đổi màu nền thành tím đậm và đen.
Thiết kế phần tiêu đề nổi bật.
Tạo thẻ sản phẩm có bo góc.
Thay đổi màu sắc và kích thước chữ.
Tạo nút thêm vào giỏ hàng.
Tạo giao diện giỏ hàng riêng biệt.
Sử dụng màu vàng để làm nổi bật giá sản phẩm.

Hình ảnh: screenshots/06-interface.png

8. Kết luận

Qua bài thực hành, em đã tìm hiểu và vận dụng các thành phần cơ bản của React Native để xây dựng ứng dụng bán mô hình Frieza.

Em đã thực hành thiết kế giao diện, hiển thị hình ảnh, quản lý trạng thái, lọc sản phẩm và xây dựng chức năng giỏ hàng.

Tên bài nộp: MyApp_V2

Chủ đề: FRIEZA STORE