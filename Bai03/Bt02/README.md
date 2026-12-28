BT02 – CLIPBOARD APP
1. Thông tin bài thực hành
Tên ứng dụng: ClipboardApp
Tên bài: Bt02
Công nghệ: React Native
Nền tảng: Expo
Ngôn ngữ: JavaScript
Thư viện: Expo Clipboard, React Native, Ionicons
2. Link ứng dụng
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/clipboard-app
Link GitHub: https://github.com/DanhNguyen20/React-Native/tree/main/Bai03/Bt02
3. Mô tả ứng dụng

ClipboardApp là ứng dụng được xây dựng bằng React Native, sử dụng Clipboard API để thực hiện các thao tác sao chép và dán văn bản.

Ứng dụng cho phép người dùng nhập nội dung, sao chép văn bản vào Clipboard, dán nội dung từ Clipboard và xóa dữ liệu đã nhập.

Ngoài ra, ứng dụng còn hỗ trợ đếm số ký tự và tự động ẩn bàn phím sau khi thực hiện thao tác sao chép.

4. Các chức năng chính
Nhập nội dung văn bản bằng TextInput.
Sao chép nội dung vào Clipboard.
Dán nội dung từ Clipboard.
Xóa nội dung đã nhập và nội dung đã dán.
Hiển thị nội dung được dán.
Đếm và hiển thị số ký tự đang nhập.
Tự động ẩn bàn phím sau khi sao chép.
Kiểm tra nội dung trước khi sao chép.
Hiển thị thông báo kết quả thao tác.
5. Các thành phần và API sử dụng
5.1. TextInput

Sử dụng để nhập nội dung văn bản.

Các thuộc tính:

multiline: Cho phép nhập nhiều dòng.
value: Lưu nội dung đang nhập.
onChangeText: Cập nhật nội dung khi người dùng nhập.
5.2. Nút Sao chép

Sử dụng hàm handleCopy() để sao chép văn bản.

Kiểm tra nội dung nhập.
Sử dụng Clipboard.setStringAsync() để sao chép.
Sử dụng Keyboard.dismiss() để tự động ẩn bàn phím.
Hiển thị thông báo kết quả.
5.3. Nút Dán

Sử dụng hàm handlePaste() để lấy dữ liệu từ Clipboard.

Sử dụng Clipboard.getStringAsync().
Lấy nội dung đã sao chép.
Hiển thị nội dung trong vùng kết quả.
Thông báo khi dán thành công hoặc Clipboard trống.
5.4. Nút Xóa

Sử dụng hàm handleClear() để:

Ẩn bàn phím.
Xóa nội dung nhập.
Xóa nội dung đã dán.
Cập nhật thông báo trạng thái.
5.5. Khu vực hiển thị kết quả

Hiển thị nội dung được dán từ Clipboard.

Nếu chưa có dữ liệu, ứng dụng hiển thị thông báo mặc định.

6. Các API và thư viện sử dụng
expo-clipboard: Hỗ trợ sao chép và dán văn bản.
Clipboard.setStringAsync(): Sao chép văn bản.
Clipboard.getStringAsync(): Lấy văn bản từ Clipboard.
Keyboard.dismiss(): Ẩn bàn phím.
useState: Quản lý trạng thái nội dung nhập và kết quả.
Alert.alert(): Hiển thị thông báo trên Android và iOS.
Platform.OS: Kiểm tra nền tảng đang chạy.
7. Kết quả đạt được

Sau khi hoàn thành bài thực hành, em đã biết cách sử dụng Clipboard API trong React Native để thực hiện thao tác sao chép và dán văn bản.

Ứng dụng đáp ứng các yêu cầu của bài thực hành, bao gồm nhập văn bản, sao chép, dán, xóa nội dung, đếm ký tự và tự động ẩn bàn phím.
