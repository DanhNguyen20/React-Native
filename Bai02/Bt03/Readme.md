BÀI 02: XÂY DỰNG GIAO DIỆN ỨNG DỤNG BÁN HÀNG
1. Thông tin bài thực hành
Tên ứng dụng: ProductApp
Tên cửa hàng: TechStore
Nền tảng: React Native
Framework: Expo
Ngôn ngữ: JavaScript
Bài thực hành: Bài 02 - Xây dựng giao diện ứng dụng bán hàng.

Link ứng dụng Expo: https://snack.expo.dev/@nguyenthanhdanh/productapp

Link GitHub Bt03: https://github.com/DanhNguyen20/React-Native/tree/main/Bai02/Bt03

2. Giới thiệu ứng dụng

ProductApp là ứng dụng bán thiết bị công nghệ được xây dựng bằng React Native và Expo.

Ứng dụng cung cấp giao diện hiển thị các sản phẩm công nghệ như tai nghe, bàn phím, chuột, đồng hồ thông minh, loa, sạc dự phòng và các phụ kiện khác.

Người dùng có thể xem danh sách sản phẩm, tìm kiếm, lọc theo danh mục, xem chi tiết và thêm sản phẩm vào giỏ hàng.

3. Danh sách sản phẩm

Ứng dụng hiện có 8 sản phẩm:

STT	Tên sản phẩm	Giá
1	Tai nghe chống ồn Studio Pro	3.490.000đ
2	Bàn phím cơ không dây 75%	2.150.000đ
3	Chuột công thái học Wireless	1.290.000đ
4	Đồng hồ thông minh Pulse Watch	4.290.000đ
5	Loa di động BassBoost Mini	1.650.000đ
6	Sạc dự phòng GaN 65W 20000mAh	1.190.000đ
7	Webcam 4K AutoFrame	2.590.000đ
8	Giá đỡ laptop nhôm CNC	690.000đ

Mỗi sản phẩm bao gồm:

Mã sản phẩm.
Tên sản phẩm.
Danh mục.
Hình ảnh.
Giá bán.
Mô tả sản phẩm.
4. Các component trong ứng dụng
4.1. Component App

Component chính của ứng dụng, chịu trách nhiệm quản lý trạng thái và hiển thị giao diện.

Các trạng thái sử dụng:

search: Nội dung tìm kiếm.
selectedCategory: Danh mục đang chọn.
cart: Danh sách sản phẩm trong giỏ hàng.
selectedProduct: Sản phẩm đang được xem chi tiết.
4.2. Component ProductCard

Đây là component dùng để hiển thị thông tin từng sản phẩm.

Component nhận dữ liệu thông qua props:

product: Thông tin sản phẩm.
onSelect: Hàm mở chi tiết sản phẩm.
onAddToCart: Hàm thêm sản phẩm vào giỏ hàng.

Giao diện ProductCard gồm:

Hình ảnh sản phẩm.
Nhãn danh mục.
Tên sản phẩm.
Mô tả ngắn.
Giá bán.
Nút thêm sản phẩm vào giỏ hàng.
4.3. Component Header

Hiển thị tên cửa hàng TechStore và tổng số sản phẩm đang có trong danh sách sau khi lọc.

Ngoài ra, Header hiển thị số lượng sản phẩm trong giỏ hàng.

4.4. Component Search

Sử dụng TextInput để người dùng tìm kiếm sản phẩm theo tên, mô tả hoặc danh mục.

4.5. Component Filter

Sử dụng các nút danh mục để lọc sản phẩm:

Tất cả.
Âm thanh.
Phụ kiện.
Wearable.
Năng lượng.
Thiết bị.

Danh mục được chọn sẽ thay đổi màu nền để người dùng dễ nhận biết.

4.6. Component FlatList

Sử dụng FlatList để kết xuất danh sách sản phẩm.

Mỗi phần tử được truyền vào component ProductCard thông qua props.

4.7. Component Modal

Khi nhấn vào sản phẩm, ứng dụng hiển thị Modal chứa:

Hình ảnh sản phẩm.
Tên sản phẩm.
Danh mục.
Mô tả đầy đủ.
Giá bán.
Nút đóng.
Nút thêm vào giỏ hàng.
4.8. Component CartBar

Hiển thị tổng số sản phẩm và tổng giá trị giỏ hàng.

Người dùng có thể xóa toàn bộ giỏ hàng bằng nút Xóa giỏ.

5. Công nghệ và thư viện sử dụng
Công nghệ	Công dụng
React Native	Xây dựng giao diện ứng dụng
Expo	Chạy và kiểm thử ứng dụng
JavaScript	Xử lý logic chương trình
useState	Quản lý trạng thái
useMemo	Tối ưu việc lọc sản phẩm
FlatList	Hiển thị danh sách sản phẩm
Modal	Hiển thị chi tiết sản phẩm
StyleSheet	Thiết kế giao diện
Image	Hiển thị hình ảnh sản phẩm
TextInput	Nhập nội dung tìm kiếm
TouchableOpacity	Xử lý thao tác nhấn
6. Hình ảnh giao diện ứng dụng
6.1. Giao diện trang chủ

!Trang chủ ProductApp

6.2. Danh sách sản phẩm

!Danh sách sản phẩm

6.3. Tìm kiếm sản phẩm

!Tìm kiếm sản phẩm

6.4. Lọc theo danh mục

!Lọc sản phẩm

6.5. Xem chi tiết sản phẩm

!Chi tiết sản phẩm

6.6. Thêm sản phẩm vào giỏ hàng

!Thêm vào giỏ hàng

6.7. Giỏ hàng

!Giỏ hàng

7. Các đoạn code quan trọng
7.1. Khai báo dữ liệu sản phẩm

Sử dụng mảng PRODUCTS để lưu thông tin của 8 sản phẩm.

Mỗi sản phẩm có các thuộc tính id, name, category, price, description và image.

7.2. Xây dựng ProductCard bằng Props

Component ProductCard nhận thông tin sản phẩm thông qua props và hiển thị dữ liệu tương ứng.

jsx
function ProductCard({ product, onSelect, onAddToCart }) {
  return (
    <TouchableOpacity
      style={cardStyles.card}
      onPress={() => onSelect(product)}
    >
      <Image
        source={{ uri: product.image }}
        style={cardStyles.image}
      />

      <Text>{product.name}</Text>
      <Text>{product.description}</Text>
      <Text>{formatVND(product.price)}</Text>

      <TouchableOpacity
        onPress={() => onAddToCart(product)}
      >
        <Text>+ Thêm</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

7.3. Hiển thị danh sách bằng FlatList
jsx
<FlatList
  data={filteredProducts}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <ProductCard
      product={item}
      onSelect={setSelectedProduct}
      onAddToCart={handleAddToCart}
    />
  )}
/>

7.4. Tìm kiếm và lọc sản phẩm

Sử dụng useMemo để lọc danh sách theo từ khóa và danh mục được chọn.

7.5. Thêm sản phẩm vào giỏ hàng

Sử dụng useState để lưu giỏ hàng. Nếu sản phẩm đã tồn tại thì tăng số lượng, nếu chưa có thì thêm sản phẩm mới.

8. Kết luận

Sau khi hoàn thành bài thực hành, em đã xây dựng được ứng dụng ProductApp bằng React Native và Expo.

Ứng dụng đáp ứng yêu cầu hiển thị ít nhất 6 sản phẩm, sử dụng component ProductCard nhận dữ liệu thông qua props và FlatList để kết xuất danh sách.

Thông qua bài thực hành, em hiểu rõ hơn về cách xây dựng component, truyền dữ liệu bằng props, quản lý trạng thái bằng useState và thiết kế giao diện ứng dụng bán hàng bằng React Native.
