BT10 – SHOPPING APP
1. Thông tin bài thực hành
Tên ứng dụng: ShoppingApp
Tên bài: Bt10
Công nghệ sử dụng: React Native, Expo
Quản lý trạng thái: Redux Toolkit, React Redux
Ngôn ngữ: JavaScript
2. Link ứng dụng
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/shopping-app
Link GitHub: https://github.com/DanhNguyen20/React-Native/tree/main/Bai02/Bt10
3. Mô tả ứng dụng

ShoppingApp là ứng dụng mua sắm được xây dựng bằng React Native. Ứng dụng cho phép người dùng xem danh sách sản phẩm, xem thông tin chi tiết, thêm sản phẩm vào giỏ hàng và thực hiện thanh toán giả lập.

Redux Toolkit được sử dụng để quản lý trạng thái giỏ hàng, giúp dữ liệu được đồng bộ khi chuyển đổi giữa các màn hình.

4. Các chức năng chính
Hiển thị danh sách 8 sản phẩm.
Xem chi tiết sản phẩm.
Thêm sản phẩm vào giỏ hàng.
Tăng và giảm số lượng sản phẩm.
Xóa sản phẩm khỏi giỏ hàng.
Tự động tính tổng số lượng và tổng tiền.
Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng.
Quản lý giỏ hàng bằng Redux Toolkit.
Thanh toán giả lập.
Hiển thị thông báo đặt hàng thành công.
5. Các Component chính
5.1. ProductCard

Hiển thị thông tin sản phẩm bao gồm:

Hình ảnh sản phẩm.
Tên sản phẩm.
Danh mục.
Giá bán.
Đánh giá.
Nút thêm sản phẩm vào giỏ hàng.
5.2. ProductDetail

Hiển thị thông tin chi tiết sản phẩm:

Hình ảnh sản phẩm.
Tên và danh mục.
Giá sản phẩm.
Mô tả sản phẩm.
Nút thêm vào giỏ hàng.
Nút xem giỏ hàng.
5.3. CartItem

Hiển thị từng sản phẩm trong giỏ hàng:

Hình ảnh và tên sản phẩm.
Đơn giá.
Số lượng.
Thành tiền.
Nút tăng, giảm số lượng.
Nút xóa sản phẩm.
5.4. CartBadge

Hiển thị biểu tượng giỏ hàng và tổng số lượng sản phẩm đang có trong giỏ.

Số lượng được lấy từ Redux Store và tự động cập nhật khi người dùng thêm hoặc xóa sản phẩm.

5.5. CartSummary

Hiển thị thông tin tổng kết giỏ hàng:

Tổng số lượng sản phẩm.
Tổng tiền cần thanh toán.
Nút thanh toán.
6. Quản lý trạng thái bằng Redux

Ứng dụng sử dụng Redux Toolkit để quản lý dữ liệu giỏ hàng.

Các thành phần chính:

createSlice: Khởi tạo cartSlice và các reducers.
configureStore: Tạo Redux Store.
Provider: Cung cấp Store cho toàn bộ ứng dụng.
useDispatch: Gửi các action cập nhật giỏ hàng.
useSelector: Lấy dữ liệu giỏ hàng từ Redux Store.

Các action được sử dụng:

addToCart: Thêm sản phẩm vào giỏ.
increaseQty: Tăng số lượng sản phẩm.
decreaseQty: Giảm số lượng sản phẩm.
removeFromCart: Xóa sản phẩm.
clearCart: Xóa toàn bộ giỏ hàng sau khi đặt hàng thành công.
7. Các màn hình của ứng dụng
Màn hình danh sách sản phẩm: Hiển thị 8 sản phẩm để người dùng lựa chọn.
Màn hình chi tiết sản phẩm: Hiển thị thông tin chi tiết và cho phép thêm vào giỏ.
Màn hình giỏ hàng: Quản lý sản phẩm, số lượng và tổng tiền.
Màn hình thanh toán: Nhập thông tin người nhận và địa chỉ giao hàng.
Màn hình đặt hàng thành công: Hiển thị mã đơn hàng và thông tin xác nhận.
8. Kết luận

Qua bài thực hành Bt10, em đã vận dụng React Native để xây dựng ứng dụng mua sắm nhiều màn hình và sử dụng Redux Toolkit để quản lý trạng thái giỏ hàng.

Ứng dụng đáp ứng các yêu cầu về hiển thị sản phẩm, quản lý giỏ hàng, tính toán tổng tiền và thanh toán giả lập.
