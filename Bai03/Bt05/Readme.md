BÀI THỰC HÀNH BT05 – DEVICESTATEAPP
1. Thông tin bài thực hành
Tên ứng dụng: DeviceStateApp
Công nghệ: React Native
Nền tảng: Expo
Ngôn ngữ: JavaScript
2. Link ứng dụng Expo
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/devicestateapp
3. Các chức năng đã thực hiện
Hiển thị trạng thái hoạt động hiện tại của ứng dụng (Active, Background).
Hiển thị trạng thái kết nối mạng (Online, Offline).
Hiển thị loại kết nối mạng (Wi-Fi, Cellular, None...).
Sử dụng màu xanh khi có kết nối mạng và màu đỏ khi mất kết nối.
Ghi nhận thời điểm ứng dụng chuyển sang Background.
Ghi nhận thời điểm ứng dụng quay lại Foreground.
Hiển thị lịch sử 5 sự kiện gần nhất.
Tự động cập nhật trạng thái khi có thay đổi.
Hủy các Listener khi Component bị unmount.
4. Các Component chính
4.1. AnimatedBackground

Tạo hiệu ứng nền chuyển động, các vòng radar và hiệu ứng ánh sáng.

4.2. HudCard

Hiển thị trạng thái hoạt động của ứng dụng và trạng thái kết nối mạng.

4.3. EventRow

Hiển thị từng sự kiện trong lịch sử hoạt động.

4.4. App

Quản lý trạng thái ứng dụng, kết nối mạng, thời gian và danh sách sự kiện.

5. Các đoạn code quan trọng
5.1. Theo dõi trạng thái ứng dụng

Sử dụng AppState.addEventListener('change', ...) để theo dõi khi ứng dụng chuyển đổi giữa Active và Background.

5.2. Theo dõi kết nối mạng

Sử dụng NetInfo.addEventListener() để cập nhật trạng thái kết nối và loại mạng.

5.3. Ghi nhận lịch sử sự kiện

Sử dụng hàm pushEvent() để lưu các sự kiện mới và giới hạn danh sách tối đa 5 sự kiện gần nhất.

5.4. Hủy Listener

Sử dụng hàm cleanup trong useEffect để hủy AppState subscription và NetInfo listener khi Component bị unmount.

6. Hình ảnh minh chứng

Các hình ảnh giao diện và quá trình hoạt động của ứng dụng được lưu riêng trong thư mục images của repository.

7. Kết luận

Ứng dụng DeviceStateApp đã thực hiện các chức năng theo yêu cầu bài thực hành Bt05, giúp theo dõi trạng thái hoạt động của ứng dụng, trạng thái kết nối mạng và lịch sử các sự kiện gần nhất.