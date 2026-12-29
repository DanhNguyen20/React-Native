BÀI 04: CƠ SỞ DỮ LIỆU VÀ LƯU TRỮ TRÊN THIẾT BỊ DI ĐỘNG
1. Thông tin bài thực hành
Tên ứng dụng: StudentApp
Công nghệ: React Native, Expo
Thư viện cơ sở dữ liệu: expo-sqlite
Ngôn ngữ: JavaScript
Bài thực hành: Bài 04 - Cơ sở dữ liệu và lưu trữ trên thiết bị di động.

Link ứng dụng Expo: https://snack.expo.dev/@nguyenthanhdanh/studentapp

Link GitHub Bt03: https://github.com/DanhNguyen20/React-Native/tree/main/Bai04/Bt03

2. Giới thiệu ứng dụng

StudentApp là ứng dụng quản lý sinh viên được xây dựng bằng React Native và sử dụng SQLite để lưu trữ dữ liệu trực tiếp trên thiết bị di động.

Ứng dụng hỗ trợ quản lý thông tin lớp học, sinh viên, tìm kiếm, lọc, sắp xếp và thống kê kết quả học tập.

3. Thiết kế cơ sở dữ liệu

Cơ sở dữ liệu gồm hai bảng có quan hệ một - nhiều:

Bảng classes
Tên trường	Kiểu dữ liệu	Mô tả
id	INTEGER	Khóa chính
name	TEXT	Tên lớp
Bảng students
Tên trường	Kiểu dữ liệu	Mô tả
id	INTEGER	Khóa chính
class_id	INTEGER	Khóa ngoại tham chiếu classes
code	TEXT	Mã sinh viên
fullname	TEXT	Họ và tên
email	TEXT	Email
phone	TEXT	Số điện thoại
score	REAL	Điểm sinh viên

Mỗi lớp học có thể có nhiều sinh viên. Mỗi sinh viên thuộc một lớp học.

4. Các chức năng của ứng dụng
4.1. Quản lý sinh viên
Hiển thị danh sách sinh viên.
Thêm sinh viên mới.
Chỉnh sửa thông tin sinh viên.
Xóa sinh viên.
Tìm kiếm sinh viên theo mã hoặc họ tên.
Lọc sinh viên theo lớp học.
Sắp xếp sinh viên theo họ tên hoặc điểm.
4.2. Quản lý lớp học
Hiển thị danh sách lớp học.
Thêm lớp học.
Chỉnh sửa tên lớp.
Xóa lớp học.
4.3. Thống kê
Thống kê số lượng sinh viên của từng lớp.
Tính điểm trung bình của từng lớp.
4.4. Kiểm tra dữ liệu
Không cho phép bỏ trống mã sinh viên.
Không cho phép bỏ trống họ tên.
Kiểm tra định dạng email.
Kiểm tra số điện thoại gồm 9–12 chữ số.
Điểm phải nằm trong khoảng từ 0 đến 10.
Không cho phép trùng mã sinh viên.
Không cho phép trùng tên lớp.
5. Cấu trúc chương trình
App.js: Xây dựng giao diện và xử lý các thao tác của người dùng.
database.js: Quản lý cơ sở dữ liệu SQLite và các thao tác truy vấn dữ liệu.
package.json: Quản lý các thư viện và cấu hình dự án.
app.json: Cấu hình ứng dụng Expo.
assets/: Chứa hình ảnh và tài nguyên của ứng dụng.
6. Các component và thay đổi giao diện
6.1. Component Header

Hiển thị tên ứng dụng StudentApp, trạng thái cơ sở dữ liệu và nút thêm sinh viên hoặc lớp học.

6.2. Component Tabs

Gồm ba tab:

Sinh viên.
Lớp học.
Thống kê.

Người dùng có thể chuyển đổi giữa các màn hình bằng cách nhấn vào từng tab.

6.3. Component danh sách sinh viên

Hiển thị mã sinh viên, họ tên, lớp học, email, số điện thoại và điểm trung bình.

Có các nút sửa và xóa thông tin sinh viên.

6.4. Component tìm kiếm và lọc

Cho phép nhập mã sinh viên hoặc họ tên để tìm kiếm. Người dùng có thể chọn lớp để lọc danh sách sinh viên.

6.5. Component sắp xếp

Cho phép sắp xếp sinh viên theo họ tên hoặc điểm tăng dần, giảm dần.

6.6. Component quản lý lớp học

Hiển thị danh sách lớp học và hỗ trợ thêm, sửa, xóa lớp.

6.7. Component thống kê

Hiển thị sĩ số và điểm trung bình của từng lớp học.

6.8. Component Modal

Sử dụng Modal để thêm mới hoặc chỉnh sửa thông tin sinh viên và lớp học.

7. Kiểm thử ứng dụng

Các trường hợp kiểm thử:

Kiểm tra thêm, sửa, xóa sinh viên.
Kiểm tra thêm, sửa, xóa lớp học.
Kiểm tra tìm kiếm theo mã và họ tên.
Kiểm tra lọc theo lớp.
Kiểm tra sắp xếp theo tên và điểm.
Kiểm tra thống kê số lượng sinh viên và điểm trung bình.
Kiểm tra không cho phép trùng mã sinh viên.
Kiểm tra dữ liệu vẫn được lưu sau khi khởi động lại ứng dụng.

Dữ liệu kiểm thử yêu cầu tối thiểu 3 lớp học và 20 sinh viên.

8. Kết luận

Sau khi hoàn thành bài thực hành, em đã xây dựng được ứng dụng StudentApp sử dụng React Native và SQLite để quản lý lớp học và sinh viên.

Ứng dụng đáp ứng các chức năng quản lý dữ liệu cơ bản, tìm kiếm, lọc, sắp xếp và thống kê. Qua bài thực hành, em hiểu rõ hơn về cách thiết kế cơ sở dữ liệu quan hệ một - nhiều, sử dụng SQL và lưu trữ dữ liệu trên thiết bị di động.
