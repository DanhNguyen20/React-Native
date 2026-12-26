BT06 - SCHEDULE APP
1. Thông tin bài tập
Tên ứng dụng: ScheduleApp
Chủ đề: Quản lý lịch học sinh viên
Công nghệ: React Native
Framework: Expo
Ngôn ngữ: JavaScript
2. [Link ứng dụng Expo](https://snack.expo.dev/@nguyenthanhdanh/scheduleapp)

ScheduleApp - Expo

3. Giới thiệu ứng dụng

ScheduleApp là ứng dụng thời khóa biểu giúp sinh viên theo dõi lịch học trong tuần.

Ứng dụng cho phép lựa chọn từng ngày để xem danh sách môn học, giờ học, phòng học và giảng viên.

4. Các chức năng chính
Hiển thị tên ứng dụng và tên sinh viên.
Hiển thị 7 ngày trong tuần.
Chọn ngày để xem lịch học tương ứng.
Hiển thị tên môn học.
Hiển thị phòng học.
Hiển thị thời gian học.
Hiển thị tên giảng viên.
Sử dụng màu sắc để phân biệt các môn học.
Hiển thị thông báo khi ngày được chọn không có lịch.
5. Các component
5.1. Header
Hiển thị tên ứng dụng ScheduleApp.
Hiển thị tên sinh viên.
Thiết kế nền màu tím.
5.2. WeekCalendar
Hiển thị 7 ngày trong tuần.
Sử dụng map() để tạo danh sách ngày.
Cho phép chọn ngày.
Thay đổi màu sắc ngày được chọn.
5.3. ScheduleCard
Nhận dữ liệu qua props.
Hiển thị tên môn học.
Hiển thị phòng học.
Hiển thị giờ học.
Hiển thị giảng viên.
Sử dụng màu sắc riêng cho từng môn.
6. Các đoạn code quan trọng
6.1. Quản lý ngày được chọn
jsx
const [selectedDay, setSelectedDay] = useState('2');

6.2. Lọc lịch học theo ngày
jsx
const selectedSchedules = schedules.filter(
  (item) => item.day === selectedDay
);

6.3. Chọn ngày trong tuần
jsx
onPress={() => onSelectDay(item.id)}

6.4. Hiển thị danh sách lịch học
jsx
selectedSchedules.map((item) => (
  <ScheduleCard
    key={item.id}
    item={item}
  />
))

6.5. Thông báo khi không có lịch
jsx
{selectedSchedules.length > 0 ? (
  selectedSchedules.map((item) => (
    <ScheduleCard key={item.id} item={item} />
  ))
) : (
  <Text>Hôm nay chưa có lịch học!</Text>
)}

7. Hình ảnh giao diện
7.1. ![alt text](image-1.png)

!Lịch học thứ 2

7.2. ![alt text](image.png)

!Lịch học thứ 3

7.3. ![alt text](image-2.png)

!Ngày không có lịch

8. Hình ảnh các component
8.1. Component Header

!Header

8.2. Component WeekCalendar

!WeekCalendar

8.3. Component ScheduleCard

!ScheduleCard

9. Công nghệ sử dụng
React Native
JavaScript
Expo
useState
FlatList / map()
StyleSheet
TouchableOpacity
ScrollView
10. Cấu trúc thư mục
text
Bt06/
│
├── App.js
│
├── components/
│   ├── Header.js
│   ├── WeekCalendar.js
│   └── ScheduleCard.js
│
├── data/
│   └── schedules.js
│
├── screenshots/
│   ├── monday.png
│   ├── tuesday.png
│   ├── empty.png
│   ├── header.png
│   ├── weekcalendar.png
│   └── schedulecard.png
│
└── README.md

11. Kết quả thực hiện

Ứng dụng đã xây dựng được giao diện lịch học theo tuần, cho phép sinh viên chọn ngày và xem lịch học tương ứng.

Ứng dụng có khả năng cập nhật danh sách môn học theo ngày và hiển thị thông báo khi không có lịch học.

12. Thông tin sinh viên
Họ và tên: [Điền họ tên]
Lớp: [Điền tên lớp]
Môn học: Lập trình React Native
Bài tập: BT06 - ScheduleApp