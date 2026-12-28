GPSApp – Ứng dụng theo dõi hành trình GPS
1. Thông tin bài tập
Tên ứng dụng: GPSApp
Công nghệ: React Native
Framework: Expo
Ngôn ngữ: JavaScript
Repository: Bai03/Bt07
2. Link ứng dụng
Expo Snack: https://snack.expo.dev/@nguyenthanhdanh/gpsapp
GitHub Bt07: https://github.com/DanhNguyen20/React-Native/tree/main/Bai03/Bt07
3. Các chức năng chính
Yêu cầu quyền truy cập vị trí thiết bị.
Hiển thị tọa độ GPS hiện tại.
Hiển thị độ chính xác và thời gian ghi nhận.
Bắt đầu và kết thúc hành trình.
Theo dõi sự thay đổi vị trí khi ứng dụng hoạt động.
Tính tổng quãng đường di chuyển dựa trên tọa độ GPS.
Lưu lịch sử hành trình trên thiết bị.
Sao chép thông tin hành trình vào Clipboard.
Xử lý trường hợp người dùng từ chối quyền vị trí.
Tạm dừng theo dõi GPS khi ứng dụng chuyển xuống Background và tiếp tục khi quay lại Foreground.
Hỗ trợ mô phỏng GPS để kiểm thử trên Web.
4. Các API và thư viện sử dụng
API / Thư viện	Chức năng
expo-location	Truy cập và theo dõi vị trí GPS
AsyncStorage	Lưu lịch sử hành trình
AppState	Theo dõi trạng thái ứng dụng
expo-clipboard	Sao chép thông tin hành trình
Alert	Hiển thị thông báo
Linking	Mở cài đặt thiết bị
useState	Quản lý trạng thái
useEffect	Xử lý vòng đời component
useRef	Lưu dữ liệu tham chiếu
useCallback	Tối ưu callback
5. Cấu trúc thư mục
text
Bai03/
└── Bt07/
    ├── App.js
    ├── package.json
    ├── README.md
    └── screenshots/

6. Mô tả các Component
6.1. Component MetricBox

Hiển thị thông số hành trình gồm:

Tổng quãng đường di chuyển.
Độ chính xác GPS.
Thông tin phụ của hành trình.

Code:

jsx
const MetricBox = ({ label, value, sub, accent, bg, border, icon }) => (
  <View style={[s.metricBox, { backgroundColor: bg, borderColor: border }]}>
    <View style={s.rowBetween}>
      <Text style={[s.metricLabel, { color: accent }]}>{label}</Text>
      <Ionicons name={icon} size={18} color={accent} />
    </View>
    <Text style={s.metricValue} numberOfLines={1}>{value}</Text>
    <Text style={s.metricSub} numberOfLines={1}>{sub}</Text>
  </View>
);

6.2. Component TripHistoryCard

Hiển thị thông tin lịch sử hành trình:

Quãng đường.
Ngày thực hiện.
Thời gian bắt đầu và kết thúc.
Độ chính xác GPS.
Tọa độ cuối.
Chức năng sao chép và xóa lịch sử.
6.3. Component App

Đây là component chính quản lý toàn bộ ứng dụng.

Các chức năng:

Kiểm tra quyền truy cập vị trí.
Lấy tọa độ GPS hiện tại.
Theo dõi vị trí liên tục.
Bắt đầu và kết thúc hành trình.
Tính toán quãng đường.
Quản lý lịch sử hành trình.
6.4. Hàm yêu cầu quyền truy cập vị trí
jsx
const res = await Location.requestForegroundPermissionsAsync();
const granted = res.status === 'granted';

setPermissionStatus(granted ? 'granted' : 'denied');

6.5. Hàm lấy vị trí hiện tại
jsx
const cur = await Location.getCurrentPositionAsync({
  accuracy: Location.Accuracy?.Balanced ?? 3
});

applyNewFix({
  latitude: cur.coords.latitude,
  longitude: cur.coords.longitude,
  accuracy: cur.coords.accuracy ?? 10,
  timestamp: cur.timestamp || Date.now(),
});

6.6. Hàm theo dõi vị trí GPS
jsx
watcherRef.current = await Location.watchPositionAsync(
  {
    accuracy: Location.Accuracy?.Balanced ?? 3,
    timeInterval: 3000,
    distanceInterval: 3,
  },
  (pos) => {
    applyNewFix({
      latitude: pos.coords.latitude,
      longitude: pos.coords.longitude,
      accuracy: pos.coords.accuracy ?? 10,
      timestamp: pos.timestamp || Date.now(),
    });
  }
);

6.7. Hàm tính khoảng cách Haversine

Sử dụng công thức Haversine để tính khoảng cách giữa hai tọa độ GPS.

jsx
const calcDistanceMeters = (a, b) => {
  if (!a || !b) return 0;

  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;

  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) *
    Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.atan2(
    Math.sqrt(h),
    Math.sqrt(1 - h)
  );
};

6.8. Hàm lưu lịch sử bằng AsyncStorage
jsx
const writeHistory = async (trips) => {
  memHistory = trips;

  try {
    if (AsyncStorage?.setItem) {
      await AsyncStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(trips)
      );
    }
  } catch (_) {}
};

6.9. Theo dõi trạng thái AppState
jsx
useEffect(() => {
  const sub = AppState.addEventListener('change', async (nextState) => {
    setAppState(nextState);

    if (nextState === 'background' || nextState === 'inactive') {
      if (trackingRef.current) {
        stopWatcher();
      }
    } else if (nextState === 'active' && trackingRef.current) {
      await startWatcher();
    }
  });

  return () => sub?.remove?.();
}, [startWatcher, stopWatcher]);

6.10. Hàm sao chép thông tin hành trình
jsx
const handleShareTrip = async (trip) => {
  const summary = [
    `GPSApp - Hành trình (${trip.dateLabel})`,
    `Thời gian: ${trip.startTime} - ${trip.endTime}`,
    `Quãng đường: ${formatDistance(trip.distanceMeters)}`,
    `Độ chính xác TB: ~${trip.avgAccuracy}m`,
  ].join('\n');

  if (ExpoClipboard?.setStringAsync) {
    await ExpoClipboard.setStringAsync(summary);
  }
};

7. Mô tả sự thay đổi giao diện
7.1. Giao diện màn hình chính
Hiển thị tên ứng dụng GPSApp.
Hiển thị trạng thái ứng dụng và quyền truy cập GPS.
Hiển thị thông báo trạng thái hoạt động.
7.2. Giao diện thông số GPS
Hiển thị tổng quãng đường.
Hiển thị độ chính xác vị trí.
Hiển thị tọa độ hiện tại và thời gian ghi nhận.
7.3. Giao diện theo dõi hành trình
Nút Bắt đầu hành trình.
Nút Thêm điểm mô phỏng.
Nút Kết thúc.
Cập nhật quãng đường khi có tọa độ mới.
7.4. Giao diện lịch sử hành trình
Hiển thị danh sách hành trình đã lưu.
Hiển thị ngày, thời gian và quãng đường.
Cho phép sao chép thông tin.
Cho phép xóa lịch sử.
7.5. Giao diện xử lý quyền vị trí
Thông báo khi người dùng từ chối quyền GPS.
Cho phép yêu cầu cấp quyền lại.
Cho phép sử dụng GPS mô phỏng khi kiểm thử trên Web.
8. Kết luận

Qua bài tập Bt07, em đã thực hành xây dựng ứng dụng GPSApp bằng React Native và Expo.

Ứng dụng sử dụng expo-location để lấy vị trí, AsyncStorage để lưu dữ liệu, AppState để theo dõi trạng thái ứng dụng và Clipboard để sao chép thông tin hành trình.

Bài tập giúp em hiểu rõ hơn về cách xử lý dữ liệu vị trí, tính toán khoảng cách và quản lý dữ liệu trên thiết bị.
