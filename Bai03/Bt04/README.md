ProfileApp – Quản lý hồ sơ sinh viên
1. Thông tin bài thực hành
Tên ứng dụng: ProfileApp
Bài thực hành: Bt04
Công nghệ: React Native, Expo.
Thư viện lưu trữ: AsyncStorage.
Quản lý trạng thái: React Hooks (useState, useEffect).
2. Link ứng dụng
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/profileapp
Link GitHub Bt04: https://github.com/DanhNguyen20/React-Native/tree/main/Bai03/Bt04
3. Mô tả chức năng

Ứng dụng ProfileApp được xây dựng để quản lý thông tin hồ sơ sinh viên với các chức năng:

Nhập mã sinh viên.
Nhập họ và tên.
Nhập lớp.
Nhập địa chỉ email.
Nhập sở thích.
Kiểm tra các trường thông tin bắt buộc trước khi lưu.
Lưu thông tin bằng AsyncStorage.
Tự động đọc và hiển thị thông tin đã lưu khi mở lại ứng dụng.
Cập nhật thông tin hồ sơ sinh viên.
Xóa hồ sơ sinh viên.
Hiển thị hộp thoại xác nhận trước khi xóa.
4. Các component trong ứng dụng
4.1. FieldInput

Dùng để tạo các ô nhập thông tin sinh viên.

Các thuộc tính:

label: Tên trường thông tin.
required: Xác định trường bắt buộc.
placeholder: Nội dung gợi ý.
value: Giá trị nhập.
onChangeText: Cập nhật nội dung.
4.2. ProfileCard

Hiển thị thông tin sinh viên đã lưu, bao gồm:

Mã sinh viên.
Họ và tên.
Lớp.
Email.
Sở thích.

Có hai nút chức năng:

Cập nhật hồ sơ.
Xóa hồ sơ.
4.3. App

Component chính quản lý toàn bộ ứng dụng.

Chức năng:

Quản lý trạng thái form bằng useState.
Đọc dữ liệu bằng useEffect.
Kiểm tra thông tin nhập.
Lưu và cập nhật hồ sơ.
Xóa dữ liệu trong AsyncStorage.
Hiển thị thông báo trạng thái.
5. Các đoạn code quan trọng
5.1. Khai báo thư viện AsyncStorage
javascript
let AsyncStorage = null;

try {
  AsyncStorage =
    require('@react-native-async-storage/async-storage').default;
} catch (_) {
  AsyncStorage = null;
}

const STORAGE_KEY = '@profile_app_student_v1';

5.2. Khai báo trạng thái
javascript
const [form, setForm] = useState(emptyProfile);
const [savedProfile, setSavedProfile] = useState(null);
const [isEditing, setIsEditing] = useState(true);
const [loading, setLoading] = useState(true);

5.3. Đọc dữ liệu khi mở ứng dụng
javascript
useEffect(() => {
  const loadProfile = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);

      if (raw) {
        const parsed = JSON.parse(raw);
        setSavedProfile(parsed);
        setForm(parsed);
        setIsEditing(false);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  loadProfile();
}, []);

5.4. Kiểm tra và lưu thông tin
javascript
if (
  !clean.studentId ||
  !clean.fullName ||
  !clean.className ||
  !clean.email
) {
  Alert.alert(
    'Thông báo',
    'Vui lòng nhập đầy đủ thông tin bắt buộc'
  );
  return;
}

await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(clean)
);

setSavedProfile(clean);
setIsEditing(false);

5.5. Cập nhật hồ sơ

Khi nhấn nút Cập nhật hồ sơ, ứng dụng đưa thông tin đã lưu trở lại form để người dùng chỉnh sửa.

Sau khi chỉnh sửa, nhấn Lưu hồ sơ để cập nhật dữ liệu mới vào AsyncStorage.

5.6. Xóa hồ sơ và xác nhận
javascript
Alert.alert(
  'Xác nhận xóa hồ sơ',
  'Bạn có chắc chắn muốn xóa hồ sơ sinh viên này không?',
  [
    {
      text: 'Hủy bỏ',
      style: 'cancel'
    },
    {
      text: 'Đồng ý',
      style: 'destructive',
      onPress: async () => {
        await AsyncStorage.removeItem(STORAGE_KEY);
        setSavedProfile(null);
        setForm(emptyProfile);
        setIsEditing(true);
      }
    }
  ]
);

6. Giao diện và kết quả thực hiện

Ứng dụng có các giao diện chính:

Giao diện tạo hồ sơ sinh viên: Hiển thị các ô nhập mã sinh viên, họ tên, lớp, email và sở thích.
Giao diện kiểm tra dữ liệu: Thông báo khi người dùng chưa nhập đủ thông tin bắt buộc.
Giao diện lưu hồ sơ: Hiển thị thông báo lưu thành công.
Giao diện thông tin sinh viên: Hiển thị hồ sơ đã lưu.
Giao diện cập nhật: Cho phép chỉnh sửa thông tin sinh viên.
Giao diện xác nhận xóa: Hiển thị hai lựa chọn Đồng ý và Hủy bỏ.
7. Kết luận

Qua bài thực hành, em đã hiểu cách sử dụng AsyncStorage để lưu trữ dữ liệu trên thiết bị, sử dụng useState và useEffect để quản lý trạng thái, đồng thời biết cách xây dựng form nhập liệu, cập nhật và xóa thông tin trong ứng dụng React Native.
