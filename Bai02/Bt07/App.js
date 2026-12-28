import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Pressable,
  TextInput,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();

// ==================== DỮ LIỆU MẪU ====================
const SERVICES = [
  {
    id: '1',
    name: 'Cắt tóc Nam thiết kế',
    category: 'Tóc',
    duration: '45 phút',
    price: 120000,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80',
    description:
      'Tư vấn kiểu tóc theo dáng mặt, cắt fade/layer chuẩn form, gội xả mát lạnh và tạo kiểu sáp.',
  },
  {
    id: '2',
    name: 'Chăm sóc da mặt chuyên sâu',
    category: 'Skincare',
    duration: '60 phút',
    price: 350000,
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    description:
      'Làm sạch sâu, tẩy tế bào chết sinh học, điện di tinh chất HA và đắp mặt nạ phục hồi.',
  },
  {
    id: '3',
    name: 'Massage cổ vai gáy',
    category: 'Thư giãn',
    duration: '50 phút',
    price: 280000,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
    description:
      'Ấn huyệt trị liệu kết hợp tinh dầu ấm giúp giải tỏa căng cứng cổ vai gáy sau giờ làm.',
  },
  {
    id: '4',
    name: 'Gội đầu dưỡng sinh',
    category: 'Thư giãn',
    duration: '60 phút',
    price: 190000,
    rating: '5.0',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
    description:
      'Nước thảo dược nấu tươi mỗi ngày kèm massage da đầu, thái dương giúp ngủ sâu giấc.',
  },
];

const CATEGORIES = ['Tất cả', 'Tóc', 'Skincare', 'Thư giãn'];

const DATES = [
  { id: 'd1', day: 'T2', date: '28/12', fullDate: 'Thứ 2, 28/12/2026' },
  { id: 'd2', day: 'T3', date: '29/12', fullDate: 'Thứ 3, 29/12/2026' },
  { id: 'd3', day: 'T4', date: '30/12', fullDate: 'Thứ 4, 30/12/2026' },
  { id: 'd4', day: 'T5', date: '31/12', fullDate: 'Thứ 5, 31/12/2026' },
  { id: 'd5', day: 'T6', date: '01/01', fullDate: 'Thứ 6, 01/01/2027' },
];

const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '13:30',
  '14:30',
  '15:30',
  '16:30',
  '18:00',
];

const formatPrice = (price) =>
  price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';

// ==================== COMPONENT 1: ServiceCard ====================
const ServiceCard = ({ service, onPress }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.gridCard,
      pressed && { transform: [{ scale: 0.98 }] },
    ]}>
    <View style={styles.gridImageWrap}>
      <Image source={{ uri: service.image }} style={styles.gridImage} />
      <View style={styles.priceFloatTag}>
        <Text style={styles.priceFloatText}>{formatPrice(service.price)}</Text>
      </View>
      <View style={styles.ratingFloatTag}>
        <Ionicons name="star" size={11} color="#FBBF24" />
        <Text style={styles.ratingFloatText}>{service.rating}</Text>
      </View>
    </View>

    <View style={styles.gridBody}>
      <Text style={styles.gridCategory}>{service.category.toUpperCase()}</Text>
      <Text style={styles.gridTitle} numberOfLines={2}>
        {service.name}
      </Text>
      <View style={styles.gridFooter}>
        <Ionicons name="time-outline" size={13} color="#64748B" />
        <Text style={styles.gridDuration}>{service.duration}</Text>
      </View>
    </View>
  </Pressable>
);

// ==================== COMPONENT 2: DateSelector ====================
const DateSelector = ({ dates, selectedDate, onSelectDate }) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.dateRow}>
    {dates.map((item) => {
      const active = selectedDate?.id === item.id;
      return (
        <Pressable
          key={item.id}
          onPress={() => onSelectDate(item)}
          style={[styles.datePill, active && styles.datePillActive]}>
          <Text style={[styles.dateDay, active && styles.textWhite]}>
            {item.day}
          </Text>
          <Text style={[styles.dateNum, active && styles.textWhite]}>
            {item.date}
          </Text>
        </Pressable>
      );
    })}
  </ScrollView>
);

// ==================== COMPONENT 3: TimeSlot ====================
const TimeSlot = ({ slots, selectedTime, onSelectTime }) => (
  <View style={styles.slotWrap}>
    {slots.map((slot) => {
      const active = selectedTime === slot;
      return (
        <Pressable
          key={slot}
          onPress={() => onSelectTime(slot)}
          style={[styles.slotChip, active && styles.slotChipActive]}>
          <Text style={[styles.slotText, active && styles.textWhite]}>
            {slot}
          </Text>
        </Pressable>
      );
    })}
  </View>
);

// ==================== COMPONENT 4: BookingSummary ====================
const BookingSummary = ({ service, date, time, customerName }) => (
  <View style={styles.summaryBox}>
    <View style={styles.summaryTop}>
      <Image source={{ uri: service.image }} style={styles.summaryThumb} />
      <View style={{ flex: 1 }}>
        <Text style={styles.gridCategory}>{service.category.toUpperCase()}</Text>
        <Text style={styles.summaryName} numberOfLines={1}>
          {service.name}
        </Text>
        <Text style={styles.summaryCost}>{formatPrice(service.price)}</Text>
      </View>
    </View>

    <View style={styles.dashedLine} />

    <View style={styles.summaryMetaGrid}>
      <View style={styles.summaryCell}>
        <Text style={styles.cellLabel}>Khách hàng</Text>
        <Text style={styles.cellValue} numberOfLines={1}>
          {customerName || 'Chưa nhập'}
        </Text>
      </View>
      <View style={styles.summaryCell}>
        <Text style={styles.cellLabel}>Thời lượng</Text>
        <Text style={styles.cellValue}>{service.duration}</Text>
      </View>
      <View style={styles.summaryCell}>
        <Text style={styles.cellLabel}>Ngày hẹn</Text>
        <Text style={styles.cellValue}>{date?.date || '--/--'}</Text>
      </View>
      <View style={styles.summaryCell}>
        <Text style={styles.cellLabel}>Giờ hẹn</Text>
        <Text style={styles.cellValue}>{time || '--:--'}</Text>
      </View>
    </View>
  </View>
);

// ==================== MÀN HÌNH 1: HomeScreen ====================
const HomeScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'Tất cả') return SERVICES;
    return SERVICES.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const rows = useMemo(() => {
    const result = [];
    for (let i = 0; i < filteredServices.length; i += 2) {
      result.push(filteredServices.slice(i, i + 2));
    }
    return result;
  }, [filteredServices]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.homeScroll}
        showsVerticalScrollIndicator={false}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <View>
            <Text style={styles.subGreeting}>Nha Trang Studio</Text>
            <Text style={styles.mainTitle}>BookingApp</Text>
          </View>
          <View style={styles.iconBtn}>
            <Ionicons name="sparkles" size={18} color="#4F46E5" />
          </View>
        </View>

        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80',
            }}
            style={styles.heroImg}
          />
          <View style={styles.heroScrim}>
            <View style={styles.heroPill}>
              <Text style={styles.heroPillText}>-20% LẦN ĐẦU</Text>
            </View>
            <Text style={styles.heroTitle}>Chăm sóc & thư giãn chuẩn salon</Text>
            <Pressable
              style={styles.heroBtn}
              onPress={() =>
                navigation.navigate('ServiceDetail', { service: SERVICES[0] })
              }>
              <Text style={styles.heroBtnText}>Khám phá ngay</Text>
              <Ionicons name="chevron-forward" size={14} color="#0F172A" />
            </Pressable>
          </View>
        </View>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[styles.filterChip, active && styles.filterChipActive]}>
                <Text
                  style={[styles.filterText, active && styles.filterTextActive]}>
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Section Header */}
        <View style={styles.sectionBar}>
          <Text style={styles.sectionTitle}>Dịch vụ</Text>
          <Text style={styles.sectionMeta}>{filteredServices.length} lựa chọn</Text>
        </View>

        {/* Grid 2 cột */}
        {rows.map((pair, idx) => (
          <View key={idx} style={styles.gridRow}>
            {pair.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onPress={() => navigation.navigate('ServiceDetail', { service })}
              />
            ))}
            {pair.length === 1 && <View style={{ flex: 1 }} />}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

// ==================== MÀN HÌNH 2: ServiceDetailScreen ====================
const ServiceDetailScreen = ({ route, navigation }) => {
  const { service } = route.params;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 96 }}
        showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Image source={{ uri: service.image }} style={styles.detailHero} />

          <View style={styles.detailSheet}>
            <View style={styles.detailTags}>
              <View style={styles.softBadge}>
                <Text style={styles.softBadgeText}>{service.category}</Text>
              </View>
              <View style={styles.softRating}>
                <Ionicons name="star" size={13} color="#F59E0B" />
                <Text style={styles.softRatingText}>{service.rating} / 5.0</Text>
              </View>
            </View>

            <Text style={styles.detailName}>{service.name}</Text>

            <View style={styles.metricsRow}>
              <View style={styles.metricCard}>
                <Ionicons name="time-outline" size={18} color="#4F46E5" />
                <View>
                  <Text style={styles.metricLabel}>Thời lượng</Text>
                  <Text style={styles.metricValue}>{service.duration}</Text>
                </View>
              </View>
              <View style={styles.metricCard}>
                <Ionicons name="wallet-outline" size={18} color="#059669" />
                <View>
                  <Text style={styles.metricLabel}>Chi phí</Text>
                  <Text style={styles.metricValue}>
                    {formatPrice(service.price)}
                  </Text>
                </View>
              </View>
            </View>

            <Text style={styles.detailSubTitle}>Chi tiết liệu trình</Text>
            <Text style={styles.detailBody}>{service.description}</Text>

            <View style={styles.policyCard}>
              <Ionicons name="refresh-circle-outline" size={20} color="#4F46E5" />
              <Text style={styles.policyText}>
                Hỗ trợ đổi ngày/giờ miễn phí trước lịch hẹn 2 tiếng.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.dockBar}>
        <View style={styles.dockInner}>
          <View>
            <Text style={styles.dockLabel}>Giá dịch vụ</Text>
            <Text style={styles.dockPrice}>{formatPrice(service.price)}</Text>
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.ctaBtnDock,
              pressed && { opacity: 0.88 },
            ]}
            onPress={() => navigation.navigate('Booking', { service })}>
            <Text style={styles.ctaBtnText}>Đặt lịch</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

// ==================== MÀN HÌNH 3: BookingScreen ====================
const BookingScreen = ({ route, navigation }) => {
  const { service } = route.params;
  const [selectedDate, setSelectedDate] = useState(DATES[0]);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState('');

  const handleConfirm = () => {
    if (!customerName.trim()) {
      Alert.alert('Thiếu tên', 'Vui lòng nhập tên khách hàng để tiếp tục.');
      return;
    }
    navigation.navigate('Confirmation', {
      booking: {
        service,
        date: selectedDate,
        time: selectedTime,
        customerName: customerName.trim(),
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.homeScroll}
        showsVerticalScrollIndicator={false}>
        <BookingSummary
          service={service}
          date={selectedDate}
          time={selectedTime}
          customerName={customerName}
        />

        <Text style={styles.stepTitle}>Chọn ngày</Text>
        <DateSelector
          dates={DATES}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        <Text style={styles.stepTitle}>Chọn khung giờ</Text>
        <TimeSlot
          slots={TIME_SLOTS}
          selectedTime={selectedTime}
          onSelectTime={setSelectedTime}
        />

        <Text style={styles.stepTitle}>Tên khách hàng</Text>
        <View style={styles.inputBox}>
          <Ionicons name="person-outline" size={18} color="#64748B" />
          <TextInput
            style={styles.inputField}
            placeholder="Ví dụ: Văn Tân"
            placeholderTextColor="#94A3B8"
            value={customerName}
            onChangeText={setCustomerName}
          />
        </View>

        <View style={styles.btnPair}>
          <Pressable
            style={styles.ghostBtn}
            onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={16} color="#0F172A" />
            <Text style={styles.ghostBtnText}>Quay lại</Text>
          </Pressable>

          <Pressable style={styles.ctaBtn} onPress={handleConfirm}>
            <Text style={styles.ctaBtnText}>Xác nhận</Text>
            <Ionicons name="checkmark" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// ==================== MÀN HÌNH 4: ConfirmationScreen ====================
const ConfirmationScreen = ({ route, navigation }) => {
  const { booking } = route.params;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.doneScroll}
        showsVerticalScrollIndicator={false}>
        <View style={styles.doneBadge}>
          <Ionicons name="checkmark-done" size={34} color="#059669" />
        </View>
        <Text style={styles.doneTitle}>Đã đặt lịch thành công</Text>
        <Text style={styles.doneSub}>
          Mã hẹn #BK{booking.service.id}08 · {booking.date.fullDate}
        </Text>

        <View style={{ width: '100%', marginTop: 18 }}>
          <BookingSummary
            service={booking.service}
            date={booking.date}
            time={booking.time}
            customerName={booking.customerName}
          />
        </View>

        <View style={styles.btnPairFull}>
          <Pressable
            style={styles.ghostBtn}
            onPress={() => navigation.goBack()}>
            <Ionicons name="create-outline" size={16} color="#0F172A" />
            <Text style={styles.ghostBtnText}>Đổi lịch</Text>
          </Pressable>

          <Pressable
            style={styles.ctaBtn}
            onPress={() => navigation.popToTop()}>
            <Ionicons name="home-outline" size={16} color="#FFFFFF" />
            <Text style={styles.ctaBtnText}>Trang chủ</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// ==================== ROOT ====================
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#FFFFFF' },
          headerTintColor: '#0F172A',
          headerTitleStyle: { fontWeight: '700', fontSize: 16 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: '#F4F6FB' },
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ServiceDetail"
          component={ServiceDetailScreen}
          options={{ title: 'Chi tiết dịch vụ' }}
        />
        <Stack.Screen
          name="Booking"
          component={BookingScreen}
          options={{ title: 'Đặt lịch' }}
        />
        <Stack.Screen
          name="Confirmation"
          component={ConfirmationScreen}
          options={{ title: 'Xác nhận' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ==================== STYLES ====================
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6FB',
  },
  container: {
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
  },
  homeScroll: {
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
    padding: 16,
    paddingBottom: 32,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  subGreeting: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBanner: {
    height: 200,
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 14,
    backgroundColor: '#1E293B',
  },
  heroImg: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    resizeMode: 'cover',
  },
  heroScrim: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.58)',
    padding: 20,
    justifyContent: 'flex-end',
  },
  heroPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#4F46E5',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  heroPillText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 26,
    marginBottom: 10,
  },
  heroBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  heroBtnText: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '700',
  },
  filterRow: {
    gap: 8,
    paddingVertical: 4,
    marginBottom: 12,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterChipActive: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  sectionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  sectionMeta: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  gridRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  gridCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  gridImageWrap: {
    height: 150,
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  priceFloatTag: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.84)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  priceFloatText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  ratingFloatTag: {
    position: 'absolute',
    right: 10,
    top: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
  },
  ratingFloatText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0F172A',
  },
  gridBody: {
    padding: 12,
  },
  gridCategory: {
    fontSize: 10,
    fontWeight: '700',
    color: '#4F46E5',
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  gridTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 19,
    minHeight: 38,
  },
  gridFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  gridDuration: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  detailHero: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  detailSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -22,
    padding: 20,
  },
  detailTags: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  softBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  softBadgeText: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '700',
  },
  softRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  softRatingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  detailName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 10,
    marginBottom: 14,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  metricCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  metricLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  detailSubTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  detailBody: {
    fontSize: 14,
    lineHeight: 22,
    color: '#475569',
    marginBottom: 16,
  },
  policyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EEF2FF',
    padding: 12,
    borderRadius: 14,
  },
  policyText: {
    flex: 1,
    fontSize: 13,
    color: '#312E81',
    lineHeight: 18,
  },
  dockBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  dockInner: {
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dockLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  dockPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  ctaBtnDock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#4F46E5',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 18,
    marginBottom: 10,
  },
  dateRow: {
    gap: 8,
  },
  datePill: {
    width: 68,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  datePillActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  dateDay: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  dateNum: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 2,
  },
  slotWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  slotChipActive: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },
  slotText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  textWhite: {
    color: '#FFFFFF',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 12,
  },
  inputField: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#0F172A',
  },
  summaryBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  summaryThumb: {
    width: 60,
    height: 60,
    borderRadius: 14,
  },
  summaryName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  summaryCost: {
    fontSize: 14,
    fontWeight: '800',
    color: '#4F46E5',
    marginTop: 2,
  },
  dashedLine: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },
  summaryMetaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 10,
  },
  summaryCell: {
    width: '50%',
  },
  cellLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  cellValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 2,
  },
  btnPair: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  btnPairFull: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
    width: '100%',
  },
  ghostBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingVertical: 13,
    borderRadius: 14,
  },
  ghostBtnText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  ctaBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#4F46E5',
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 14,
  },
  ctaBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  doneScroll: {
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
    padding: 20,
    alignItems: 'center',
  },
  doneBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  doneTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0F172A',
  },
  doneSub: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
});