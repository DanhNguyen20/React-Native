BT01 – ALLERT APP
1. Thông tin bài thực hành
Tên ứng dụng: AllertApp
Tên bài: Bt01
Công nghệ: React Native
Nền tảng: Expo
Ngôn ngữ: JavaScript
2. Link ứng dụng
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/allert-app
Link GitHub: https://github.com/DanhNguyen20/React-Native/tree/main/Bai03/Bt01
3. Mô tả ứng dụng

AllertApp là ứng dụng React Native minh họa cách sử dụng Alert API để hiển thị thông báo và hộp thoại xác nhận thao tác từ người dùng.

Ứng dụng gồm ba chức năng chính: lưu thông tin, xóa dữ liệu và thoát phiên làm việc. Kết quả thao tác được cập nhật trực tiếp trên giao diện.

4. Các chức năng chính
Lưu thông tin: Hiển thị thông báo lưu thông tin thành công.
Xóa dữ liệu: Hiển thị hộp thoại xác nhận với hai lựa chọn Đồng ý và Hủy bỏ.
Thoát: Hiển thị hộp thoại xác nhận kết thúc phiên làm việc.
Hiển thị kết quả: Cập nhật trạng thái tương ứng với thao tác của người dùng.
Mở lại phiên làm việc: Cho phép bắt đầu phiên làm việc mới sau khi xác nhận thoát.
5. Các Component chính
5.1. ActionButton

Component tạo các nút thao tác trong ứng dụng.

Các thuộc tính:

label: Tên nút.
icon: Biểu tượng.
color: Màu nền.
onPress: Hàm xử lý khi nhấn nút.

Gồm ba nút:

Lưu thông tin.
Xóa dữ liệu.
Thoát.
5.2. confirmDialog

Hàm hiển thị hộp thoại xác nhận thao tác.

Sử dụng Alert.alert() trên Android và iOS.
Sử dụng window.confirm() trên Web.
Có hai lựa chọn Đồng ý và Hủy bỏ.
Thực hiện callback tương ứng với lựa chọn của người dùng.
5.3. App

Component chính quản lý giao diện và trạng thái ứng dụng.

Sử dụng React Hooks:

useState: Quản lý nội dung thông báo.
setStatusType: Cập nhật loại trạng thái.
setSessionEnded: Quản lý trạng thái phiên làm việc.
6. Các API được sử dụng
Alert.alert(): Hiển thị thông báo và hộp thoại xác nhận.
Platform.OS: Kiểm tra nền tảng đang chạy.
BackHandler.exitApp(): Thoát ứng dụng trên Android.
window.alert(): Hiển thị thông báo trên Web.
window.confirm(): Hiển thị hộp thoại xác nhận trên Web.
7. Các trạng thái giao diện

Ứng dụng sử dụng bốn trạng thái:

idle: Chưa có thao tác hoặc đã hủy thao tác.
success: Lưu thông tin thành công.
danger: Xác nhận xóa dữ liệu.
warn: Xác nhận kết thúc phiên làm việc.

Mỗi trạng thái có màu sắc, biểu tượng và nội dung thông báo riêng.

8. Kết quả đạt được

Sau khi hoàn thành bài thực hành, em đã biết cách sử dụng Alert API trong React Native để hiển thị thông báo, tạo hộp thoại xác nhận và xử lý các lựa chọn của người dùng.

Ứng dụng đáp ứng các yêu cầu của bài thực hành, bao gồm lưu thông tin, xác nhận xóa dữ liệu, xác nhận thoát và hiển thị kết quả thao tác trên giao diện.
