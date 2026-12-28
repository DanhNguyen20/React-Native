import React, { useState, createContext, useContext } from 'react';
import {
  StyleSheet, Text, View, ScrollView, FlatList, Image, Pressable, SafeAreaView, Switch, Alert,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer, DrawerActions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const FavCtx = createContext();

const DESTINATIONS = [
  { id: '1', name: 'Vịnh Nha Trang & Hòn Mun', region: 'Khánh Hòa', category: 'Biển đảo', price: 950000, rating: '4.9', duration: '1 ngày', image: 'https://cdn3.ivivu.com/2023/02/H%C3%B2n-Mun-Nha-Trang-ivivu-1024x1021.jpg', desc: 'Lặn ngắm san hô, dạo cano và thưởng thức hải sản ven vịnh.' },
  { id: '2', name: 'Đà Lạt Thông Reo', region: 'Lâm Đồng', category: 'Cao nguyên', price: 1150000, rating: '4.8', duration: '2 ngày', image: 'https://antuongmekong.com.vn/wp-content/uploads/2020/05/DA-LAT-THONG-REO-2.jpg', desc: 'Săn mây sớm mai, check-in đồi thông và cà phê se lạnh.' },
  { id: '3', name: 'Phố cổ Hội An', region: 'Quảng Nam', category: 'Di sản', price: 780000, rating: '4.9', duration: '1 ngày', image: 'https://cafebiz.cafebizcdn.vn/162123310254002176/2023/9/14/318486b4-c187-40b5-9220-1afe6e4ccf5eb99d0408-1694595766050422505578-1694657462128-16946574622751501925501.jpg', desc: 'Thả đèn hoa đăng trên sông Hoài và khám phá phố cổ.' },
  { id: '4', name: 'Vịnh Hạ Long', region: 'Quảng Ninh', category: 'Biển đảo', price: 1650000, rating: '4.9', duration: '2 ngày', image: 'https://tse2.mm.bing.net/th/id/OIP.vXny8ld9u4zoPuKTQ2NLdQHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', desc: 'Du thuyền giữa đảo đá vôi, chèo kayak khám phá hang động.' },
  { id: '5', name: 'Sa Pa Fansipan', region: 'Lào Cai', category: 'Núi rừng', price: 1890000, rating: '4.8', duration: '3 ngày', image: 'https://sudospaces.com/vietcenter/2020/12/sapa-fansipan-cable-car.jpg', desc: 'Ruộng bậc thang, bản Cát Cát và cáp treo Fansipan.' },
  { id: '6', name: 'Phú Quốc Nam Đảo', region: 'Kiên Giang', category: 'Biển đảo', price: 1420000, rating: '4.7', duration: '2 ngày', image: 'https://tse3.mm.bing.net/th/id/OIP.-QiIrD8JLvtU2H8FRmBJOgHaEZ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', desc: 'Bãi cát trắng mịn, cáp treo vượt biển và câu mực đêm.' },
  { id: '7', name: 'Ninh Bình Tràng An', region: 'Ninh Bình', category: 'Di sản', price: 850000, rating: '4.9', duration: '1 ngày', image: 'https://tse2.mm.bing.net/th/id/OIP.8oebwfgyHb5JLNchY4dp9QHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', desc: 'Ngồi đò xuyên hang động và tham quan quần thể danh thắng.' },
];
const CATEGORIES = ['Tất cả', 'Biển đảo', 'Cao nguyên', 'Di sản', 'Núi rừng'];
const fmt = (p) => p.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';

// Components
const TravelHeader = ({ title, sub, navigation, icon = 'sparkles' }) => (
  <View style={s.header}>
    <View style={s.rowGap}>
      <Pressable style={s.menuBtn} onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
        <Ionicons name="menu" size={20} color="#0F172A" />
      </Pressable>
      <View>
        {sub ? <Text style={s.sub}>{sub}</Text> : null}
        <Text style={s.hTitle}>{title}</Text>
      </View>
    </View>
    <View style={s.iconBadge}><Ionicons name={icon} size={18} color="#0D9488" /></View>
  </View>
);

const CategoryList = ({ categories, selected, onSelect }) => (
  <FlatList
    data={categories} keyExtractor={(i) => i} horizontal showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ gap: 8, marginBottom: 12 }}
    renderItem={({ item }) => (
      <Pressable onPress={() => onSelect(item)} style={[s.chip, selected === item && s.chipActive]}>
        <Text style={[s.chipTxt, selected === item && s.white]}>{item}</Text>
      </Pressable>
    )}
  />
);

const DestinationCard = ({ item, isFav, onToggle, onPress }) => (
  <Pressable onPress={onPress} style={s.card}>
    <View style={s.cardImgWrap}>
      <Image source={{ uri: item.image }} style={s.cardImg} />
      <Text style={s.priceTag}>{fmt(item.price)}</Text>
      <Pressable onPress={() => onToggle(item.id)} style={s.heartBtn}>
        <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={16} color={isFav ? '#E11D48' : '#0F172A'} />
      </Pressable>
    </View>
    <View style={s.cardBody}>
      <Text style={s.region}>{item.region.toUpperCase()}</Text>
      <Text style={s.cardTitle} numberOfLines={2}>{item.name}</Text>
      <Text style={s.meta}>★ {item.rating} · {item.duration}</Text>
    </View>
  </Pressable>
);

const FavoriteCard = ({ item, onPress, onRemove }) => (
  <Pressable onPress={onPress} style={s.favCard}>
    <Image source={{ uri: item.image }} style={s.favThumb} />
    <View style={{ flex: 1 }}>
      <Text style={s.region}>{item.region.toUpperCase()}</Text>
      <Text style={s.cardTitle} numberOfLines={1}>{item.name}</Text>
      <Text style={s.meta}>{fmt(item.price)} · {item.duration}</Text>
    </View>
    <Pressable onPress={onRemove} style={{ padding: 8 }}>
      <Ionicons name="trash-outline" size={18} color="#E11D48" />
    </Pressable>
  </Pressable>
);

const ProfileInfo = ({ name, handle, location, favCount, visitedCount }) => (
  <View style={s.box}>
    <View style={s.rowGap}>
      <View style={s.avatar}><Ionicons name="compass" size={28} color="#0D9488" /></View>
      <View>
        <Text style={s.hTitle}>{name}</Text>
        <Text style={s.sub}>{handle} · {location}</Text>
      </View>
    </View>
    <View style={s.stats}>
      <View style={s.stat}><Text style={s.statNum}>{favCount}</Text><Text style={s.sub}>Yêu thích</Text></View>
      <View style={s.stat}><Text style={s.statNum}>{visitedCount}</Text><Text style={s.sub}>Đã đi</Text></View>
      <View style={s.stat}><Text style={s.statNum}>4.9</Text><Text style={s.sub}>Đánh giá</Text></View>
    </View>
  </View>
);

// Tabs
const HomeTab = ({ navigation }) => {
  const { favs, toggleFav } = useContext(FavCtx);
  const [cat, setCat] = useState('Tất cả');
  const list = cat === 'Tất cả' ? DESTINATIONS : DESTINATIONS.filter((d) => d.category === cat);
  const rows = [];
  for (let i = 0; i < list.length; i += 2) rows.push(list.slice(i, i + 2));

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
        <TravelHeader title="TravellingApp" sub="Khám phá Việt Nam" navigation={navigation} />
        <View style={s.banner}>
          <Image source={{ uri: DESTINATIONS[0].image }} style={s.bannerImg} />
          <View style={s.scrim}>
            <Text style={s.pill}>NỔI BẬT</Text>
            <Text style={s.bannerTitle}>Hành trình biển đảo & cao nguyên</Text>
            <Pressable style={s.bannerBtn} onPress={() => navigation.navigate('Detail', { item: DESTINATIONS[0] })}>
              <Text style={s.bannerBtnTxt}>Xem chi tiết</Text>
            </Pressable>
          </View>
        </View>
        <CategoryList categories={CATEGORIES} selected={cat} onSelect={setCat} />
        {rows.map((pair, i) => (
          <View key={i} style={s.gridRow}>
            {pair.map((item) => (
              <DestinationCard key={item.id} item={item} isFav={favs.includes(item.id)} onToggle={toggleFav} onPress={() => navigation.navigate('Detail', { item })} />
            ))}
            {pair.length === 1 && <View style={{ flex: 1 }} />}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const FavoritesTab = ({ navigation }) => {
  const { favs, toggleFav } = useContext(FavCtx);
  const items = DESTINATIONS.filter((d) => favs.includes(d.id));
  return (
    <SafeAreaView style={s.safe}>
      <View style={[s.pad, { flex: 1 }]}>
        <TravelHeader title="Yêu thích" sub={`${items.length} địa điểm`} navigation={navigation} icon="heart" />
        <FlatList
          data={items} keyExtractor={(i) => i.id} contentContainerStyle={{ gap: 10 }}
          ListEmptyComponent={<Text style={s.sub}>Chưa có địa điểm yêu thích.</Text>}
          renderItem={({ item }) => (
            <FavoriteCard item={item} onPress={() => navigation.navigate('Detail', { item })} onRemove={() => toggleFav(item.id)} />
          )}
        />
      </View>
    </SafeAreaView>
  );
};

const ProfileTab = ({ navigation }) => {
  const { favs } = useContext(FavCtx);
  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.pad}>
        <TravelHeader title="Cá nhân" sub="Hồ sơ du lịch" navigation={navigation} icon="person" />
        <ProfileInfo name="Văn Tân" handle="@vantan.travel" location="Nha Trang" favCount={favs.length} visitedCount={6} />
        <View style={s.box}>
          {[['Giới thiệu', 'About'], ['Cài đặt', 'Settings'], ['Liên hệ', 'Contact']].map(([lbl, route]) => (
            <Pressable key={route} style={s.linkRow} onPress={() => navigation.navigate(route)}>
              <Text style={s.linkTxt}>{lbl}</Text>
              <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const MainTabs = () => (
  <Tab.Navigator screenOptions={({ route }) => ({
    headerShown: false, tabBarActiveTintColor: '#0D9488',
    tabBarIcon: ({ color, size }) => {
      const icons = { HomeTab: 'compass-outline', FavoritesTab: 'heart-outline', ProfileTab: 'person-outline' };
      return <Ionicons name={icons[route.name]} size={size} color={color} />;
    },
  })}>
    <Tab.Screen name="HomeTab" component={HomeTab} options={{ title: 'Trang chủ' }} />
    <Tab.Screen name="FavoritesTab" component={FavoritesTab} options={{ title: 'Yêu thích' }} />
    <Tab.Screen name="ProfileTab" component={ProfileTab} options={{ title: 'Cá nhân' }} />
  </Tab.Navigator>
);

// Drawer & Info Screens
const AboutScreen = ({ navigation }) => (
  <SafeAreaView style={s.safe}><ScrollView contentContainerStyle={s.pad}><TravelHeader title="Giới thiệu" navigation={navigation} /><View style={s.box}><Text style={s.desc}>TravellingApp kết hợp Tab, Drawer và Stack Navigation trên Expo Snack.</Text></View></ScrollView></SafeAreaView>
);
const SettingsScreen = ({ navigation }) => {
  const [notify, setNotify] = useState(true);
  return (
    <SafeAreaView style={s.safe}><ScrollView contentContainerStyle={s.pad}><TravelHeader title="Cài đặt" navigation={navigation} icon="options" /><View style={s.box}><View style={s.linkRow}><Text style={s.linkTxt}>Thông báo lịch trình</Text><Switch value={notify} onValueChange={setNotify} /></View></View></ScrollView></SafeAreaView>
  );
};
const ContactScreen = ({ navigation }) => (
  <SafeAreaView style={s.safe}><ScrollView contentContainerStyle={s.pad}><TravelHeader title="Liên hệ" navigation={navigation} icon="call" /><View style={s.box}><Text style={s.desc}>Email: support@travellingapp.vn · Hotline: 1900 6868</Text><Pressable style={s.btn} onPress={() => Alert.alert('Đã gửi', 'Cảm ơn bạn đã liên hệ.')}><Text style={s.white}>Gửi tin nhắn</Text></Pressable></View></ScrollView></SafeAreaView>
);

const DrawerRoot = () => (
  <Drawer.Navigator screenOptions={{ headerShown: false }} drawerContent={(p) => (
    <DrawerContentScrollView {...p}>
      <Text style={[s.hTitle, { padding: 16 }]}>TravellingApp</Text>
      {[['MainTabs', 'Khám phá'], ['About', 'Giới thiệu'], ['Settings', 'Cài đặt'], ['Contact', 'Liên hệ']].map(([r, l]) => (
        <DrawerItem key={r} label={l} onPress={() => p.navigation.navigate(r)} />
      ))}
    </DrawerContentScrollView>
  )}>
    <Drawer.Screen name="MainTabs" component={MainTabs} />
    <Drawer.Screen name="About" component={AboutScreen} />
    <Drawer.Screen name="Settings" component={SettingsScreen} />
    <Drawer.Screen name="Contact" component={ContactScreen} />
  </Drawer.Navigator>
);

const DetailScreen = ({ route, navigation }) => {
  const { item } = route.params;
  const { favs, toggleFav } = useContext(FavCtx);
  const isFav = favs.includes(item.id);
  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <View style={s.wrap}>
          <Image source={{ uri: item.image }} style={s.detailImg} />
          <View style={s.box}>
            <Text style={s.region}>{item.region.toUpperCase()} · {item.category}</Text>
            <Text style={s.hTitle}>{item.name}</Text>
            <Text style={s.meta}>★ {item.rating} · {item.duration} · {fmt(item.price)}</Text>
            <Text style={s.desc}>{item.desc}</Text>
            <View style={s.gridRow}>
              <Pressable style={s.btn} onPress={() => toggleFav(item.id)}><Text style={s.white}>{isFav ? 'Bỏ yêu thích' : 'Yêu thích'}</Text></Pressable>
              <Pressable style={[s.btn, { backgroundColor: '#0F172A' }]} onPress={() => navigation.goBack()}><Text style={s.white}>Quay lại</Text></Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default function App() {
  const [favs, setFavs] = useState(['1', '2']);
  const toggleFav = (id) => setFavs((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <FavCtx.Provider value={{ favs, toggleFav }}>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShadowVisible: false }}>
            <Stack.Screen name="DrawerRoot" component={DrawerRoot} options={{ headerShown: false }} />
            <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết địa điểm' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </FavCtx.Provider>
    </GestureHandlerRootView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F6FB' },
  pad: { width: '100%', maxWidth: 960, alignSelf: 'center', padding: 16, gap: 12 },
  wrap: { width: '100%', maxWidth: 960, alignSelf: 'center' },
  rowGap: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  menuBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  iconBadge: { width: 40, height: 40, borderRadius: 14, backgroundColor: '#CCFBF1', alignItems: 'center', justifyContent: 'center' },
  sub: { fontSize: 12, color: '#64748B' },
  hTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  banner: { height: 190, borderRadius: 20, overflow: 'hidden', backgroundColor: '#0F172A' },
  bannerImg: { ...StyleSheet.absoluteFillObject, resizeMode: 'cover' },
  scrim: { flex: 1, backgroundColor: 'rgba(15,23,42,0.55)', padding: 18, justifyContent: 'flex-end', gap: 6 },
  pill: { alignSelf: 'flex-start', backgroundColor: '#0D9488', color: '#FFF', fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  bannerTitle: { color: '#FFF', fontSize: 19, fontWeight: '800' },
  bannerBtn: { alignSelf: 'flex-start', backgroundColor: '#FFF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  bannerBtnTxt: { color: '#0F172A', fontSize: 12, fontWeight: '700' },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 999, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E2E8F0' },
  chipActive: { backgroundColor: '#0F172A', borderColor: '#0F172A' },
  chipTxt: { fontSize: 12, fontWeight: '600', color: '#475569' },
  white: { color: '#FFF', fontWeight: '700', fontSize: 13 },
  gridRow: { flexDirection: 'row', gap: 12 },
  card: { flex: 1, backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#E2E8F0' },
  cardImgWrap: { height: 140, position: 'relative' },
  cardImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  priceTag: { position: 'absolute', left: 8, bottom: 8, backgroundColor: 'rgba(15,23,42,0.85)', color: '#FFF', fontSize: 11, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  heartBtn: { position: 'absolute', right: 8, top: 8, width: 30, height: 30, borderRadius: 15, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  cardBody: { padding: 10, gap: 3 },
  region: { fontSize: 10, fontWeight: '700', color: '#0D9488' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  meta: { fontSize: 12, color: '#64748B', fontWeight: '600' },
  favCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#FFF', padding: 10, borderRadius: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  favThumb: { width: 68, height: 68, borderRadius: 12 },
  box: { backgroundColor: '#FFF', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#E2E8F0', gap: 12 },
  avatar: { width: 56, height: 56, borderRadius: 18, backgroundColor: '#CCFBF1', alignItems: 'center', justifyContent: 'center' },
  stats: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#E2E8F0', paddingTop: 12 },
  stat: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  linkRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  linkTxt: { fontSize: 14, fontWeight: '600', color: '#0F172A' },
  detailImg: { width: '100%', height: 260, resizeMode: 'cover' },
  desc: { fontSize: 14, color: '#475569', lineHeight: 21 },
  btn: { flex: 1, backgroundColor: '#0D9488', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
});