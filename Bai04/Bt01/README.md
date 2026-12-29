BÀI TẬP 01 - ỨNG DỤNG CÀI ĐẶT (SETTINGS APP)
1. Thông tin bài tập
Môn học: Lập trình React Native
Bài tập: Bài 04 - Bài tập 01
Tên ứng dụng: SettingsApp
Framework: React Native
Công cụ: Expo
Thư viện lưu trữ: @react-native-async-storage/async-storage
2. Giới thiệu ứng dụng

SettingsApp là ứng dụng cho phép người dùng tùy chỉnh thông tin cá nhân và giao diện sử dụng ứng dụng.

Ứng dụng hỗ trợ:

Cập nhật họ và tên.
Cập nhật địa chỉ email.
Thay đổi ngôn ngữ Tiếng Việt / English.
Thay đổi kích thước chữ: Nhỏ, Vừa, Lớn.
Chuyển đổi giao diện sáng và tối.
Bật hoặc tắt thông báo bằng Switch.
Lưu cấu hình bằng AsyncStorage.
Tự động khôi phục cấu hình khi mở lại ứng dụng.
Khôi phục cài đặt mặc định có hộp thoại xác nhận.
3. Link ứng dụng Expo
Tên ứng dụng: SettingsApp
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/settings-app
4. Các chức năng và hình ảnh minh họa
4.1. Giao diện cài đặt mặc định

Ứng dụng hiển thị thông tin cá nhân, ngôn ngữ, cỡ chữ, chế độ giao diện và thông báo.

!Giao diện mặc định

4.2. Thay đổi ngôn ngữ

Người dùng có thể chuyển đổi giữa Tiếng Việt và English. Nội dung giao diện sẽ được cập nhật tương ứng.

!Giao diện tiếng Anh

4.3. Chuyển đổi giao diện sáng/tối

Người dùng có thể sử dụng Switch để chuyển đổi giữa Light Mode và Dark Mode.

!Giao diện tối

4.4. Thay đổi kích thước chữ

Ứng dụng hỗ trợ ba kích thước chữ:

Small: Nhỏ.
Medium: Vừa.
Large: Lớn.

Khi chọn kích thước chữ, giao diện sẽ cập nhật ngay lập tức.

!Thay đổi cỡ chữ

4.5. Cập nhật thông tin cá nhân

Người dùng có thể nhập họ tên và email. Thông tin đại diện và email được hiển thị trực tiếp trên thẻ hồ sơ.

!Cập nhật hồ sơ

4.6. Bật/tắt thông báo

Sử dụng Switch để bật hoặc tắt tùy chọn thông báo. Trạng thái sẽ được hiển thị tương ứng.

!Cài đặt thông báo

4.7. Khôi phục cài đặt mặc định

Khi nhấn nút Reset to Default, ứng dụng hiển thị hộp thoại xác nhận trước khi khôi phục.

!Hộp thoại xác nhận

Sau khi xác nhận, toàn bộ cấu hình được đưa về giá trị mặc định.

!Khôi phục thành công

5. Các đoạn code quan trọng
5.1. Khai báo AsyncStorage
javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@settings_app_config_v2';

5.2. Khai báo cấu hình mặc định
javascript
const DEFAULT_SETTINGS = {
  fullName: '',
  email: '',
  language: 'vi',
  fontSize: 'medium',
  isDarkMode: false,
  notificationsEnabled: true,
};

5.3. Lưu cấu hình vào AsyncStorage
javascript
const updateSetting = async (key, value) => {
  const next = { ...settings, [key]: value };
  setSettings(next);

  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(next)
    );
  } catch (e) {
    console.error('Save error:', e);
  }
};

5.4. Tự động khôi phục cấu hình
javascript
useEffect(() => {
  const loadSettings = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);

      if (raw) {
        setSettings({
          ...DEFAULT_SETTINGS,
          ...JSON.parse(raw),
        });
      }
    } catch (e) {
      console.error('Load error:', e);
    } finally {
      setIsLoading(false);
    }
  };

  loadSettings();
}, []);

5.5. Chuyển đổi giao diện sáng/tối
javascript
<Switch
  value={settings.isDarkMode}
  onValueChange={(v) => updateSetting('isDarkMode', v)}
  trackColor={{
    false: '#CBD5E1',
    true: theme.accent,
  }}
  thumbColor="#FFFFFF"
/>

5.6. Bật/tắt thông báo
javascript
<Switch
  value={settings.notificationsEnabled}
  onValueChange={(v) =>
    updateSetting('notificationsEnabled', v)
  }
  trackColor={{
    false: '#CBD5E1',
    true: theme.success,
  }}
  thumbColor="#FFFFFF"
/>

5.7. Khôi phục cấu hình mặc định
javascript
const handleResetConfirm = () => {
  Alert.alert(
    t.resetTitle,
    t.resetMsg,
    [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.confirm,
        style: 'destructive',
        onPress: async () => {
          try {
            await AsyncStorage.removeItem(STORAGE_KEY);
            setSettings(DEFAULT_SETTINGS);
            showToast(t.resetToast, 'danger');
          } catch (e) {
            Alert.alert('Lỗi', 'Không thể đặt lại cấu hình.');
          }
        },
      },
    ]
  );
};

6. Kiểm thử ứng dụng
STT	Nội dung kiểm thử	Kết quả mong đợi
1	Nhập họ tên và email	Thông tin được cập nhật
2	Chuyển đổi ngôn ngữ	Giao diện đổi ngôn ngữ
3	Thay đổi cỡ chữ	Cỡ chữ thay đổi ngay
4	Bật chế độ tối	Giao diện chuyển sang màu tối
5	Tắt thông báo	Switch chuyển sang trạng thái tắt
6	Đóng và mở lại ứng dụng	Cấu hình cũ được khôi phục
7	Chọn khôi phục mặc định	Hiển thị hộp thoại xác nhận
8	Xác nhận đặt lại	Cấu hình trở về mặc định

Kết luận: Các chức năng cài đặt, lưu trữ, khôi phục và tùy chỉnh giao diện được xây dựng bằng React Native và AsyncStorage.

7. Công nghệ sử dụng
React Native
Expo
JavaScript
AsyncStorage
React Hooks: useState, useEffect, useRef
React Native Components: View, Text, TextInput, Switch, TouchableOpacity, ScrollView, Alert, Animated.
8. Repository GitHub
Link GitHub Bt01: https://github.com/DanhNguyen20/React-Native/tree/main/Bai04/Bt01
