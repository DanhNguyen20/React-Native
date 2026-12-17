BÀI THỰC HÀNH 02 – REACT NATIVE
1. Thông tin sinh viên
Họ và tên: Nguyễn Thành Danh
MSSV: CDCNTT18B05
Môn học: Lập trình React Native
Tên ứng dụng: LearningApp
2. Giới thiệu ứng dụng

LearningApp là ứng dụng quản lý học tập được xây dựng bằng React Native và Expo.

Ứng dụng có giao diện trang chủ giúp sinh viên theo dõi thông tin cá nhân, thống kê khóa học, danh sách môn học và tiến độ học tập.

3. Công nghệ sử dụng
React Native
JavaScript
Expo
Visual Studio Code
GitHub
4. Link ứng dụng Expo
Tên ứng dụng: LearningApp
Link Expo: [Dán link ứng dụng Expo tại đây]
5. Cấu trúc các Component

Ứng dụng được chia thành 4 component chính:

5.1. Component Header

Chức năng:

Hiển thị lời chào sinh viên.
Hiển thị họ tên Nguyễn Thành Danh.
Hiển thị MSSV CDCNTT18B05.
Hiển thị avatar sinh viên.

File code: components/Header.js

Hình ảnh giao diện:

!Header

5.2. Component StatCard

Chức năng:

Hiển thị tổng số khóa học.
Hiển thị số khóa học đã hoàn thành.
Hiển thị số khóa học đang học.
Thiết kế các thẻ thống kê với màu sắc riêng.

File code: components/StatCard.js

Hình ảnh giao diện:

!StatCard

5.3. Component CourseCard

Chức năng:

Hiển thị tên môn học.
Hiển thị tên giảng viên.
Hiển thị biểu tượng môn học.
Hiển thị tiến độ hoàn thành môn học bằng thanh Progress.

File code: components/CourseCard.js

Hình ảnh giao diện:

!CourseCard

5.4. Component BottomMenu

Chức năng:

Hiển thị menu Home.
Hiển thị menu Courses.
Hiển thị menu Schedule.
Hiển thị menu Profile.

File code: components/BottomMenu.js

Hình ảnh giao diện:

!BottomMenu

6. Giao diện trang Home

Trang Home được xây dựng bằng cách kết hợp 4 component Header, StatCard, CourseCard và BottomMenu.

Các chức năng hiển thị:

Thông tin sinh viên.
Lời chào và banner giới thiệu.
Thống kê khóa học.
Mục tiêu học tập hàng tuần.
Danh sách các môn học.
Thanh menu điều hướng giả lập.

Hình ảnh giao diện hoàn chỉnh:

!Home Screen

7. Cấu trúc thư mục dự án
text
LearningApp/
│
├── App.js
│
└── components/
    ├── Header.js
    ├── StatCard.js
    ├── CourseCard.js
    └── BottomMenu.js

Bt02/
├── README.md
├── images/
│   ├── header.png
│   ├── statcard.png
│   ├── coursecard.png
│   ├── bottommenu.png
│   └── home.png
└── LearningApp/

8. Kết luận

Sau khi hoàn thành bài thực hành, em đã biết cách xây dựng giao diện ứng dụng bằng React Native, sử dụng StyleSheet để thiết kế giao diện và chia nhỏ giao diện thành các Component riêng biệt.

Ứng dụng LearningApp đáp ứng các yêu cầu của bài thực hành 02.

Sinh viên thực hiện: Nguyễn Thành Danh

MSSV: CDCNTT18B05BÀI THỰC HÀNH 02 – REACT NATIVE
1. Thông tin sinh viên
Họ và tên: Nguyễn Thành Danh
MSSV: CDCNTT18B05
Môn học: Lập trình React Native
Tên ứng dụng: LearningApp
2. Giới thiệu ứng dụng

LearningApp là ứng dụng quản lý học tập được xây dựng bằng React Native và Expo.

Ứng dụng có giao diện trang chủ giúp sinh viên theo dõi thông tin cá nhân, thống kê khóa học, danh sách môn học và tiến độ học tập.

3. Công nghệ sử dụng
React Native
JavaScript
Expo
Visual Studio Code
GitHub
4. Link ứng dụng Expo
Tên ứng dụng: LearningApp
Link Expo: [Dán link ứng dụng Expo tại đây]
5. Cấu trúc các Component

Ứng dụng được chia thành 4 component chính:

5.1. Component Header

Chức năng:

Hiển thị lời chào sinh viên.
Hiển thị họ tên Nguyễn Thành Danh.
Hiển thị MSSV CDCNTT18B05.
Hiển thị avatar sinh viên.

File code: components/Header.js

Hình ảnh giao diện:

!Header

5.2. Component StatCard

Chức năng:

Hiển thị tổng số khóa học.
Hiển thị số khóa học đã hoàn thành.
Hiển thị số khóa học đang học.
Thiết kế các thẻ thống kê với màu sắc riêng.

File code: components/StatCard.js

Hình ảnh giao diện:

!StatCard

5.3. Component CourseCard

Chức năng:

Hiển thị tên môn học.
Hiển thị tên giảng viên.
Hiển thị biểu tượng môn học.
Hiển thị tiến độ hoàn thành môn học bằng thanh Progress.

File code: components/CourseCard.js

Hình ảnh giao diện:

!CourseCard

5.4. Component BottomMenu

Chức năng:

Hiển thị menu Home.
Hiển thị menu Courses.
Hiển thị menu Schedule.
Hiển thị menu Profile.

File code: components/BottomMenu.js

Hình ảnh giao diện:

!BottomMenu

6. Giao diện trang Home

Trang Home được xây dựng bằng cách kết hợp 4 component Header, StatCard, CourseCard và BottomMenu.

Các chức năng hiển thị:

Thông tin sinh viên.
Lời chào và banner giới thiệu.
Thống kê khóa học.
Mục tiêu học tập hàng tuần.
Danh sách các môn học.
Thanh menu điều hướng giả lập.

Hình ảnh giao diện hoàn chỉnh:

!Home Screen

7. Cấu trúc thư mục dự án
text
LearningApp/
│
├── App.js
│
└── components/
    ├── Header.js
    ├── StatCard.js
    ├── CourseCard.js
    └── BottomMenu.js

Bt02/
├── README.md
├── images/
│   ├── header.png
│   ├── statcard.png
│   ├── coursecard.png
│   ├── bottommenu.png
│   └── home.png
└── LearningApp/

8. Kết luận

Sau khi hoàn thành bài thực hành, em đã biết cách xây dựng giao diện ứng dụng bằng React Native, sử dụng StyleSheet để thiết kế giao diện và chia nhỏ giao diện thành các Component riêng biệt.

Ứng dụng LearningApp đáp ứng các yêu cầu của bài thực hành 02.

Sinh viên thực hiện: Nguyễn Thành Danh

MSSV: CDCNTT18B05