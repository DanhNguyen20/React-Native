BÀI TẬP 09 – FLASHCARD APP
1. Thông tin bài tập
Tên ứng dụng: FlashCardApp
Công nghệ: React Native
Môi trường phát triển: Expo Snack
Ngôn ngữ: JavaScript
Chủ đề: Ứng dụng học từ vựng tiếng Anh bằng Flashcard.
2. Link ứng dụng
Link Expo Snack: https://snack.expo.dev/@nguyenthanhdanh/-flashcard-app
Link GitHub:https://github.com/DanhNguyen20/React-Native/tree/main/Bai02/Bt09
3. Giới thiệu ứng dụng

FlashCardApp là ứng dụng hỗ trợ học từ vựng tiếng Anh thông qua phương pháp Flashcard.

Ứng dụng giúp người dùng học từ vựng theo từng chủ đề, xem nghĩa tiếng Việt, luyện tập ghi nhớ và theo dõi tiến độ học tập.

4. Các chức năng chính
Hiển thị danh sách các bộ từ vựng.
Lựa chọn bộ từ vựng để bắt đầu học.
Hiển thị từ tiếng Anh và phiên âm.
Nhấn vào thẻ để lật và xem nghĩa tiếng Việt.
Sử dụng hiệu ứng Animated API khi lật thẻ.
Có nút Tiếp theo và Quay lại.
Đánh dấu từ Đã nhớ hoặc Cần ôn tập.
Hiển thị thanh tiến độ học tập.
Hiển thị kết quả khi hoàn thành bộ từ.
Hỗ trợ học lại hoặc chọn bộ từ khác.
5. Các Component đã xây dựng
Component	Chức năng
DeckCard	Hiển thị thông tin bộ từ vựng
Flashcard	Hiển thị và lật thẻ từ vựng
ProgressBar	Hiển thị tiến độ học tập
StudyControls	Điều khiển quá trình học
ResultSummary	Hiển thị kết quả hoàn thành
6. Công nghệ và kỹ thuật sử dụng
React Native.
JavaScript.
useState để quản lý trạng thái ứng dụng.
useRef để quản lý giá trị Animated.
Animated API để tạo hiệu ứng lật thẻ.
Animated.timing để điều khiển hoạt ảnh.
Pressable để xử lý sự kiện nhấn.
ScrollView để hiển thị nội dung.
StyleSheet để thiết kế giao diện.
Ionicons để hiển thị biểu tượng.
7. Kết quả thực hiện

Ứng dụng đã hoàn thành các chức năng theo yêu cầu bài thực hành:

Xây dựng màn hình chọn bộ từ vựng.
Xây dựng giao diện Flashcard hai mặt.
Tạo hiệu ứng lật thẻ bằng Animated API.
Xây dựng chức năng chuyển đổi thẻ.
Theo dõi tiến độ học tập.
Đánh dấu từ đã nhớ và cần ôn tập.
Xây dựng màn hình tổng kết khi hoàn thành.

Hình ảnh giao diện ứng dụng được lưu trong thư mục images của repository.

8. Cấu trúc thư mục
text
React-Native/
└── Bai02/
    └── Bt09/
        ├── Readme.md
        └── images/
            ├── 01-danh-sach-bo-tu.png
            ├── 02-mat-truoc.png
            ├── 03-mat-sau.png
            ├── 04-tien-do.png
            └── 05-hoan-thanh.png

9. Kết luận

Qua bài thực hành, em đã vận dụng kiến thức React Native và Animated API để xây dựng ứng dụng FlashCardApp.

Ứng dụng giúp người dùng học từ vựng tiếng Anh thông qua các thẻ từ có hiệu ứng chuyển động, đồng thời hỗ trợ theo dõi và đánh giá kết quả học tập.

Bài tập 09 – FlashCardApp: Hoàn thành.
