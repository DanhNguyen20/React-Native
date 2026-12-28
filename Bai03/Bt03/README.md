Bt03 - ScreenApp
1. Giới thiệu
Tên ứng dụng: ScreenApp
Bài thực hành: Responsive Layout – React Native
Mục tiêu: Xây dựng giao diện tự động thay đổi theo kích thước vùng hiển thị bằng React Native.
2. Yêu cầu và chức năng
Hiển thị chiều rộng và chiều cao vùng hiển thị.
Xác định giao diện đang ở chế độ ngang hay dọc.
Thiết kế danh sách gồm 6 thẻ sản phẩm.
Hiển thị 1 cột khi vùng hiển thị hẹp.
Hiển thị 2 hoặc 3 cột khi vùng hiển thị rộng.
Tự động cập nhật giao diện khi kích thước cửa sổ thay đổi.
Tách mỗi thẻ sản phẩm thành một Component riêng.
3. Công nghệ sử dụng
React Native
Expo
JavaScript
React Hooks
StyleSheet
Expo Vector Icons
4. Link ứng dụng Expo
Tên bài nộp: ScreenApp
Link ứng dụng: [Dán link Expo tại đây]
5. Các Component trong ứng dụng
5.1. Component ProductCard

Chức năng:

Hiển thị hình ảnh sản phẩm.
Hiển thị tên sản phẩm.
Hiển thị danh mục sản phẩm.
Hiển thị giá sản phẩm.
Tự động thay đổi bố cục theo kích thước màn hình.
5.2. Component App

Chức năng:

Sử dụng useWindowDimensions() để lấy chiều rộng và chiều cao màn hình.
Xác định chế độ hiển thị ngang hoặc dọc.
Tính toán số cột sản phẩm phù hợp.
Sử dụng useMemo() để chia danh sách sản phẩm thành các hàng.
Hiển thị danh sách 6 sản phẩm bằng Component ProductCard.
6. Các đoạn code quan trọng
6.1. Lấy kích thước màn hình
javascript
const { width, height } = useWindowDimensions();
const w = Math.round(width);
const h = Math.round(height);
const isLandscape = w > h;

6.2. Xác định số cột hiển thị
javascript
const columns = w < 560 ? 1 : w < 900 ? 2 : 3;
const isCompact = columns === 1;

6.3. Chia danh sách sản phẩm
javascript
const rows = useMemo(() => {
  const out = [];
  for (let i = 0; i < PRODUCTS.length; i += columns) {
    out.push(PRODUCTS.slice(i, i + columns));
  }
  return out;
}, [columns]);

6.4. Hiển thị Component ProductCard
javascript
<ProductCard
  key={item.id}
  item={item}
  columns={columns}
  isCompact={isCompact}
/>

7. Kết quả đạt được
Hoàn thành giao diện hiển thị danh sách 6 sản phẩm.
Hiển thị chính xác chiều rộng và chiều cao vùng hiển thị.
Nhận biết chế độ ngang và dọc.
Tự động thay đổi số cột theo kích thước cửa sổ.
Giao diện tương thích với nhiều kích thước màn hình.
8. Kết luận

Qua bài thực hành Bt03, em đã hiểu và vận dụng được useWindowDimensions() trong React Native để xây dựng giao diện Responsive.

Biết cách sử dụng Component riêng để tái sử dụng giao diện và sử dụng useMemo() để xử lý danh sách sản phẩm khi kích thước màn hình thay đổi.

9. Thông tin nộp bài
Tên repository: Bt03
Tên ứng dụng: ScreenApp
Link GitHub: https://github.com/DanhNguyen20/React-Native/tree/main/Bai03/Bt03
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/screenapp
