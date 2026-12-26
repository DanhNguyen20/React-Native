
# BT05 - ANIMATE APP

## 1. Thông tin bài tập

- Tên ứng dụng: AnimateApp
- Chủ đề: Theo dõi mục tiêu học tập
- Công nghệ: React Native
- Framework: Expo
- Ngôn ngữ: JavaScript
- Hiệu ứng: React Native Animated

## 2. Link ứng dụng Expo

[AnimateApp - Expo](https://snack.expo.dev/@nguyenthanhdanh/animate-appY)

## 3. Giới thiệu ứng dụng

AnimateApp là ứng dụng theo dõi mục tiêu học tập
được xây dựng bằng React Native và Expo.

Ứng dụng giúp người dùng theo dõi tiến độ học tập
hằng ngày, hoàn thành mục tiêu và nhận thông báo
chúc mừng khi hoàn thành.

## 4. Các chức năng

- Hiển thị mục tiêu học tập.
- Hiển thị thẻ tiến độ.
- Theo dõi số buổi học đã hoàn thành.
- Thanh tiến độ tự động cập nhật.
- Nút bắt đầu học.
- Thông báo khi hoàn thành mục tiêu.
- Hiệu ứng phóng to thông báo.
- Nút làm lại mục tiêu.

## 5. Các component

### 5.1. ProgressCard

- Nhận progress và total qua props.
- Hiển thị số buổi học.
- Hiển thị phần trăm hoàn thành.
- Thanh tiến độ thay đổi theo dữ liệu.

### 5.2. ActionButton

- Hiển thị nút bắt đầu học.
- Xử lý sự kiện nhấn nút.
- Chuyển thành nút làm lại khi hoàn thành.

### 5.3. AnimatedMessage

- Nhận visible qua props.
- Hiển thị thông báo hoàn thành.
- Sử dụng Animated.spring.
- Sử dụng Animated.timing.
- Có hiệu ứng phóng to và xuất hiện.

## 6. Các đoạn code quan trọng

### 6.1. Quản lý tiến độ

```jsx
const [progress, setProgress] = useState(0);

const totalTasks = 5;

const handleStart = () => {
  if (completed) return;

  const newProgress = Math.min(
    progress + 1,
    totalTasks
  );

  setProgress(newProgress);

  if (newProgress === totalTasks) {
    setCompleted(true);
  }
};
```

### 6.2. Tạo hiệu ứng phóng to

```jsx
Animated.spring(scale, {
  toValue: 1,
  friction: 4,
  tension: 60,
  useNativeDriver: true,
}).start();
```

### 6.3. Tạo hiệu ứng xuất hiện

```jsx
Animated.timing(opacity, {
  toValue: 1,
  duration: 600,
  useNativeDriver: true,
}).start();
```

## 7. Hình ảnh giao diện

### Giao diện ban đầu
![Initial Screen](![alt text](image.png))

### Giao diện khi đang học
![Progress Screen](![alt text](image-1.png))

### Giao diện hoàn thành mục tiêu
![Completed Screen](![alt text](image-2.png))

### Component ProgressCard
![ProgressCard](![alt text](image-3.png))

### Component ActionButton
![ActionButton](![alt text](image-4.png))

### Component AnimatedMessage
![AnimatedMessage](![alt text](image-5.png))

## 8. Công nghệ sử dụng

- React Native
- JavaScript
- Expo
- React Hooks
- useState
- useEffect
- useRef
- Animated
- StyleSheet

## 9. Cấu trúc thư mục

```text
Bt05/
│
├── App.js
│
├── components/
│   ├── ProgressCard.js
│   ├── ActionButton.js
│   └── AnimatedMessage.js
│
├── screenshots/
│   ├── initial.png
│   ├── progress.png
│   ├── completed.png
│   ├── progresscard.png
│   ├── actionbutton.png
│   └── animatedmessage.png
│
└── README.md
```

## 10. Kết quả thực hiện

Ứng dụng đã xây dựng được các component riêng biệt,
theo dõi tiến độ học tập và hiển thị thông báo
hoàn thành bằng hiệu ứng animation.

Người dùng có thể bắt đầu học, theo dõi tiến độ
và làm lại mục tiêu.

## 11. Thông tin sinh viên

- Họ và tên: [Điền họ tên]
- Lớp: [Điền tên lớp]
- Môn học: Lập trình React Native
- Bài tập: BT05 - AnimateApp
