BÀI TẬP 07 – ỨNG DỤNG ĐẶT LỊCH DỊCH VỤ (BOOKINGAPP)
1. Thông tin sinh viên
Họ và tên: Nguyễn Thành Danh
Môn học: Lập trình ứng dụng di động
Bài thực hành: Bài 2 – Xây dựng giao diện ứng dụng với React Native
Bài tập: Bài tập 07 – Ứng dụng đặt lịch dịch vụ
Tên ứng dụng: BookingApp
2. Giới thiệu ứng dụng

BookingApp là ứng dụng đặt lịch dịch vụ được xây dựng bằng React Native và Expo.

Ứng dụng cho phép người dùng xem danh sách dịch vụ, tìm hiểu thông tin chi tiết, lựa chọn ngày giờ phù hợp, nhập tên khách hàng và xác nhận lịch hẹn.

Ứng dụng sử dụng dữ liệu mẫu để mô phỏng quy trình đặt lịch, không yêu cầu kết nối cơ sở dữ liệu hoặc thanh toán trực tuyến.

Các chức năng chính
Hiển thị trang chủ với banner giới thiệu dịch vụ.
Hiển thị danh sách dịch vụ kèm hình ảnh, tên, thời lượng và giá tiền.
Lọc dịch vụ theo danh mục.
Xem thông tin chi tiết của từng dịch vụ.
Chọn ngày và khung giờ đặt lịch.
Nhập tên khách hàng bằng TextInput.
Hiển thị thông tin đặt lịch trước khi xác nhận.
Xác nhận và hiển thị thông tin đặt lịch thành công.
Cho phép quay lại và thay đổi lịch hẹn.
3. Công nghệ sử dụng
Công nghệ	Mục đích
React Native	Xây dựng giao diện ứng dụng
JavaScript	Xử lý logic chương trình
Expo	Chạy và kiểm tra ứng dụng
React Navigation	Điều hướng giữa các màn hình
Native Stack Navigator	Quản lý điều hướng dạng Stack
useState	Quản lý trạng thái
useMemo	Tối ưu xử lý dữ liệu
TextInput	Nhập tên khách hàng
Pressable	Xử lý thao tác nhấn
Ionicons	Hiển thị biểu tượng
4. Cấu trúc các màn hình

Ứng dụng gồm 4 màn hình chính:

4.1. HomeScreen – Trang chủ

Chức năng:

Hiển thị tên ứng dụng BookingApp.
Hiển thị banner quảng cáo dịch vụ.
Hiển thị danh mục dịch vụ.
Lọc dịch vụ theo danh mục.
Hiển thị danh sách dịch vụ dạng lưới 2 cột.
Nhấn vào dịch vụ để chuyển sang màn hình chi tiết.

Hình ảnh giao diện:

![alt text](image.png)

!HomeScreen

4.2. ServiceDetailScreen – Chi tiết dịch vụ

Chức năng:

Hiển thị hình ảnh dịch vụ.
Hiển thị tên và danh mục dịch vụ.
Hiển thị đánh giá.
Hiển thị thời lượng và giá tiền.
Hiển thị mô tả chi tiết dịch vụ.
Nhấn nút Đặt lịch để chuyển sang màn hình BookingScreen.

Hình ảnh giao diện:

![alt text](image-1.png)

!ServiceDetailScreen

4.3. BookingScreen – Đặt lịch

Chức năng:

Hiển thị thông tin dịch vụ đã chọn.
Cho phép lựa chọn ngày đặt lịch.
Cho phép lựa chọn khung giờ.
Nhập tên khách hàng.
Hiển thị thông tin đặt lịch tạm thời.
Kiểm tra tên khách hàng trước khi xác nhận.
Cho phép quay lại màn hình trước.
Nhấn Xác nhận để chuyển sang màn hình ConfirmationScreen.

Hình ảnh giao diện:

![alt text](image-2.png)

!BookingScreen

![alt text](image-3.png)

!BookingScreenInput

4.4. ConfirmationScreen – Xác nhận đặt lịch

Chức năng:

Hiển thị thông báo đặt lịch thành công.
Hiển thị mã đặt lịch.
Hiển thị tên dịch vụ.
Hiển thị tên khách hàng.
Hiển thị ngày và giờ đã đặt.
Hiển thị thời lượng và giá dịch vụ.
Cho phép quay lại thay đổi lịch hẹn.
Cho phép trở về trang chủ.

Hình ảnh giao diện:

![alt text](image-4.png)

!ConfirmationScreen

5. Các component được xây dựng

Ứng dụng sử dụng 4 component chính theo yêu cầu bài tập.

5.1. ServiceCard

Nhiệm vụ: Hiển thị thông tin dịch vụ dưới dạng thẻ.

Các thông tin hiển thị:

Hình ảnh dịch vụ.
Tên dịch vụ.
Danh mục.
Giá tiền.
Thời lượng.
Đánh giá dịch vụ.

Props sử dụng:

service: Dữ liệu dịch vụ.
onPress: Hàm xử lý khi nhấn vào thẻ.

Đoạn code:

jsx
const ServiceCard = ({ service, onPress }) => (
  <Pressable onPress={onPress} style={styles.gridCard}>
    <View style={styles.gridImageWrap}>
      <Image
        source={{ uri: service.image }}
        style={styles.gridImage}
      />
      <View style={styles.priceFloatTag}>
        <Text style={styles.priceFloatText}>
          {formatPrice(service.price)}
        </Text>
      </View>
    </View>

    <View style={styles.gridBody}>
      <Text style={styles.gridCategory}>
        {service.category.toUpperCase()}
      </Text>
      <Text style={styles.gridTitle}>
        {service.name}
      </Text>
      <Text style={styles.gridDuration}>
        {service.duration}
      </Text>
    </View>
  </Pressable>
);


Ảnh minh chứng:

📷 CHÈN ẢNH 6: Component ServiceCard hiển thị danh sách dịch vụ.

!ServiceCard

5.2. DateSelector

Nhiệm vụ: Hiển thị danh sách ngày để khách hàng lựa chọn ngày đặt lịch.

Props sử dụng:

dates: Danh sách ngày.
selectedDate: Ngày đang được chọn.
onSelectDate: Hàm cập nhật ngày được chọn.

Đoạn code:

jsx
const DateSelector = ({
  dates,
  selectedDate,
  onSelectDate
}) => (
  <ScrollView horizontal>
    {dates.map((item) => {
      const active = selectedDate?.id === item.id;

      return (
        <Pressable
          key={item.id}
          onPress={() => onSelectDate(item)}
          style={[
            styles.datePill,
            active && styles.datePillActive
          ]}
        >
          <Text>{item.day}</Text>
          <Text>{item.date}</Text>
        </Pressable>
      );
    })}
  </ScrollView>
);



5.3. TimeSlot

Nhiệm vụ: Hiển thị các khung giờ để khách hàng lựa chọn.

Props sử dụng:

slots: Danh sách khung giờ.
selectedTime: Giờ đang được chọn.
onSelectTime: Hàm cập nhật giờ được chọn.

Đoạn code:

jsx
const TimeSlot = ({
  slots,
  selectedTime,
  onSelectTime
}) => (
  <View style={styles.slotWrap}>
    {slots.map((slot) => {
      const active = selectedTime === slot;

      return (
        <Pressable
          key={slot}
          onPress={() => onSelectTime(slot)}
          style={[
            styles.slotChip,
            active && styles.slotChipActive
          ]}
        >
          <Text>{slot}</Text>
        </Pressable>
      );
    })}
  </View>
);



5.4. BookingSummary

Nhiệm vụ: Tổng hợp và hiển thị thông tin đặt lịch của khách hàng.

Props sử dụng:

service: Thông tin dịch vụ.
date: Ngày đặt lịch.
time: Giờ đặt lịch.
customerName: Tên khách hàng.

Đoạn code:

jsx
const BookingSummary = ({
  service,
  date,
  time,
  customerName
}) => (
  <View style={styles.summaryBox}>
    <Text>{service.name}</Text>
    <Text>{formatPrice(service.price)}</Text>
    <Text>{customerName || 'Chưa nhập'}</Text>
    <Text>{service.duration}</Text>
    <Text>{date?.date || '--/--'}</Text>
    <Text>{time || '--:--'}</Text>
  </View>
);



6. Một số kỹ thuật đã sử dụng
6.1. Stack Navigation

Sử dụng React Navigation và Native Stack Navigator để điều hướng giữa 4 màn hình.

jsx
const Stack = createNativeStackNavigator();

<NavigationContainer>
  <Stack.Navigator initialRouteName="Home">
    <Stack.Screen
      name="Home"
      component={HomeScreen}
    />

    <Stack.Screen
      name="ServiceDetail"
      component={ServiceDetailScreen}
    />

    <Stack.Screen
      name="Booking"
      component={BookingScreen}
    />

    <Stack.Screen
      name="Confirmation"
      component={ConfirmationScreen}
    />
  </Stack.Navigator>
</NavigationContainer>

6.2. Truyền tham số giữa các màn hình

Sử dụng navigation.navigate() để truyền dữ liệu dịch vụ và thông tin đặt lịch.

jsx
navigation.navigate('ServiceDetail', {
  service
});


Nhận dữ liệu tại màn hình chi tiết:

jsx
const { service } = route.params;

6.3. Sử dụng useState

Sử dụng useState để quản lý danh mục, ngày, giờ và tên khách hàng.

jsx
const [selectedDate, setSelectedDate] = useState(DATES[0]);

const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);

const [customerName, setCustomerName] = useState('');

6.4. Sử dụng TextInput

Cho phép khách hàng nhập tên khi đặt lịch.

jsx
<TextInput
  placeholder="Ví dụ: Văn Tân"
  value={customerName}
  onChangeText={setCustomerName}
/>

6.5. Sử dụng Pressable

Sử dụng Pressable để xử lý các thao tác nhấn như chọn dịch vụ, chọn ngày, chọn giờ và xác nhận đặt lịch.

jsx
<Pressable
  style={styles.ctaBtn}
  onPress={handleConfirm}
>
  <Text style={styles.ctaBtnText}>
    Xác nhận
  </Text>
</Pressable>

7. Quy trình hoạt động của ứng dụng
Người dùng mở ứng dụng BookingApp.
Tại trang chủ, người dùng chọn một dịch vụ.
Ứng dụng chuyển đến màn hình chi tiết dịch vụ.
Người dùng nhấn nút Đặt lịch.
Người dùng chọn ngày và khung giờ mong muốn.
Người dùng nhập tên khách hàng.
Người dùng nhấn nút Xác nhận.
Ứng dụng kiểm tra thông tin và hiển thị màn hình đặt lịch thành công.
Người dùng có thể chọn Đổi lịch để chỉnh sửa thông tin hoặc quay về Trang chủ.
8. Link ứng dụng Expo
Tên ứng dụng: BookingApp
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/bookingapp
9. Link GitHub
Repository: React-Native/Bai02/Bt07
Link GitHub:https://github.com/DanhNguyen20/React-Native/tree/main/Bai02/Bt07
10. Kết luận

Sau khi hoàn thành bài thực hành, xây dựng được ứng dụng BookingApp bằng React Native với 4 màn hình chính và 4 component theo yêu cầu.

Ứng dụng thực hiện được quy trình đặt lịch dịch vụ giả lập từ việc lựa chọn dịch vụ, xem thông tin chi tiết, chọn ngày giờ, nhập tên khách hàng đến xác nhận lịch hẹn.

