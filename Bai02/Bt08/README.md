BÀI TẬP 08 – ỨNG DỤNG DU LỊCH TRAVELLINGAPP
1. Thông tin sinh viên
Họ và tên: Nguyễn Thành Danh
Môn học: Xây dựng giao diện ứng dụng với React Native
Bài thực hành: Bài 08
Tên ứng dụng: TravellingApp
Công nghệ: React Native, Expo
Ngôn ngữ: JavaScript
2. Giới thiệu ứng dụng

TravellingApp là ứng dụng du lịch được xây dựng bằng React Native, giúp người dùng khám phá các địa điểm du lịch nổi bật tại Việt Nam.

Ứng dụng cung cấp các chức năng:

Hiển thị banner du lịch nổi bật.
Hiển thị danh sách các địa điểm du lịch.
Lọc địa điểm theo danh mục.
Xem thông tin chi tiết địa điểm.
Thêm và xóa địa điểm yêu thích.
Xem thông tin cá nhân.
Điều hướng bằng Tab Navigation, Drawer Navigation và Stack Navigation.
Cài đặt thông báo và xem thông tin liên hệ.
3. Link ứng dụng
Tên ứng dụng Expo: TravellingApp
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/travellingapp
Link GitHub:https://github.com/DanhNguyen20/React-Native/edit/main/Bai02/Bt08
4. Các màn hình của ứng dụng
4.1. Màn hình Trang chủ (HomeTab)

Màn hình trang chủ hiển thị banner du lịch nổi bật, danh sách các địa điểm du lịch và chức năng lọc theo danh mục.

Các địa điểm được hiển thị dưới dạng lưới 2 cột, bao gồm hình ảnh, tên địa điểm, giá tiền, đánh giá và thời lượng chuyến đi.

Hình ảnh giao diện:

![alt text](image.png)

4.2. Chức năng lọc danh mục (CategoryList)

Người dùng có thể lựa chọn các danh mục:

Tất cả
Biển đảo
Cao nguyên
Di sản
Núi rừng

Khi chọn danh mục, danh sách địa điểm sẽ tự động thay đổi theo lựa chọn.

Hình ảnh giao diện:

![alt text](image-1.png)

4.3. Màn hình Chi tiết địa điểm (DetailScreen)

Khi nhấn vào một địa điểm du lịch, ứng dụng chuyển sang màn hình chi tiết bằng Stack Navigation.

Màn hình hiển thị:

Hình ảnh địa điểm.
Tên và khu vực.
Danh mục du lịch.
Điểm đánh giá.
Giá tiền và thời lượng.
Mô tả địa điểm.
Nút thêm hoặc bỏ yêu thích.

Hình ảnh giao diện:

![alt text](image-2.png)

4.4. Màn hình Yêu thích (FavoritesTab)

Hiển thị danh sách những địa điểm mà người dùng đã thêm vào yêu thích.

Người dùng có thể xem chi tiết hoặc xóa địa điểm khỏi danh sách yêu thích.

Hình ảnh giao diện:

![alt text](image-3.png)

4.5. Màn hình Cá nhân (ProfileTab)

Hiển thị thông tin cá nhân của người dùng, bao gồm:

Họ tên: Nguyễn Thành Danh.
Tài khoản: @vantan.travel.
Địa điểm: Nha Trang.
Số lượng địa điểm yêu thích.
Số địa điểm đã đi.
Điểm đánh giá.

Ngoài ra, màn hình có các mục Giới thiệu, Cài đặt và Liên hệ.

Hình ảnh giao diện:

![alt text](image-4.png)

4.6. Drawer Navigation

Sử dụng Drawer Navigation để mở menu điều hướng bên cạnh màn hình.

Các mục bao gồm:

Khám phá.
Giới thiệu.
Cài đặt.
Liên hệ.

Hình ảnh giao diện:

![alt text](image-5.png)

4.7. Màn hình Cài đặt (SettingsScreen)

Màn hình cài đặt cung cấp chức năng bật hoặc tắt thông báo lịch trình bằng Switch.

Sử dụng useState để quản lý trạng thái bật/tắt.

Hình ảnh giao diện:

![alt text](image-6.png)

4.8. Màn hình Liên hệ (ContactScreen)

Hiển thị thông tin liên hệ của ứng dụng gồm email, hotline và nút gửi tin nhắn.

Khi nhấn nút gửi tin nhắn, ứng dụng hiển thị thông báo xác nhận.

Hình ảnh giao diện:

![alt text](image-7.png)

5. Các Component được sử dụng
5.1. TravelHeader
Hiển thị tiêu đề và nội dung phụ của từng màn hình.
Có nút mở Drawer Navigation.
Sử dụng props để truyền tiêu đề, nội dung phụ, navigation và icon.
5.2. DestinationCard
Hiển thị thông tin một địa điểm du lịch.
Bao gồm hình ảnh, tên địa điểm, khu vực, giá tiền, đánh giá và thời lượng.
Có chức năng thêm hoặc bỏ yêu thích.
Sử dụng Pressable để xử lý sự kiện nhấn.
5.3. CategoryList
Hiển thị danh sách danh mục du lịch theo chiều ngang.
Cho phép người dùng lựa chọn danh mục.
Sử dụng FlatList để hiển thị danh sách.
Sử dụng props để truyền dữ liệu và hàm xử lý.
5.4. FavoriteCard
Hiển thị thông tin địa điểm đã yêu thích.
Bao gồm hình ảnh, tên, giá tiền và thời lượng.
Có chức năng mở chi tiết và xóa khỏi danh sách yêu thích.
5.5. ProfileInfo
Hiển thị thông tin cá nhân người dùng.
Hiển thị số lượng yêu thích, số địa điểm đã đi và đánh giá.
Sử dụng props để nhận dữ liệu từ màn hình ProfileTab.
6. Các kỹ thuật React Native đã sử dụng
Kỹ thuật	Mục đích
React Native	Xây dựng giao diện ứng dụng
useState	Quản lý trạng thái
createContext, useContext	Chia sẻ dữ liệu yêu thích
Tab Navigation	Chuyển đổi 3 màn hình chính
Drawer Navigation	Tạo menu điều hướng
Stack Navigation	Chuyển đến màn hình chi tiết
FlatList	Hiển thị danh sách dữ liệu
Flexbox	Bố trí giao diện
Pressable	Xử lý sự kiện nhấn
Switch	Bật/tắt thông báo
Props	Truyền dữ liệu giữa các component
7. Kết luận

Sau khi hoàn thành bài thực hành, em đã xây dựng được ứng dụng TravellingApp bằng React Native với nhiều màn hình và các chức năng cơ bản của một ứng dụng du lịch.

Ứng dụng đã vận dụng được các kiến thức về Component, Props, useState, Context API, FlatList, Flexbox và kết hợp ba phương thức điều hướng Tab Navigation, Drawer Navigation và Stack Navigation.

Qua bài thực hành, em hiểu rõ hơn cách tổ chức giao diện thành các component có thể tái sử dụng và cách quản lý trạng thái trong ứng dụng React Native.

Sinh viên thực hiện: Nguyễn Thành Danh
Tên bài nộp: TravellingApp – Bt08
