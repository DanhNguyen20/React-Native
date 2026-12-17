
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import Header from './components/Header';
import StatCard from './components/StatCard';
import CourseCard from './components/CourseCard';
import BottomMenu from './components/BottomMenu';

export default function App() {
  const courses = [
    {
      id: '1',
      name: 'React Native',
      teacher: 'Nguyễn Văn Bình',
      progress: 85,
      color: '#DDF3E8',
      icon: '📱',
      category: 'MOBILE DEVELOPMENT',
    },
    {
      id: '2',
      name: 'Database Design',
      teacher: 'Trần Minh Anh',
      progress: 60,
      color: '#FCE8D5',
      icon: '🗄️',
      category: 'DATABASE',
    },
    {
      id: '3',
      name: 'Web Development',
      teacher: 'Lê Hoàng Nam',
      progress: 45,
      color: '#E6E5FA',
      icon: '💻',
      category: 'PROGRAMMING',
    },
    {
      id: '4',
      name: 'UI / UX Design',
      teacher: 'Phạm Thu Hà',
      progress: 90,
      color: '#F9E1E8',
      icon: '🎨',
      category: 'DESIGN',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8F3" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Header />

        {/* Welcome banner */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerLabel}>YOUR LEARNING SPACE</Text>
            <Text style={styles.bannerTitle}>
              Học tập tốt,{'\n'}tương lai tốt!
            </Text>
            <Text style={styles.bannerSub}>
              Mỗi ngày một chút tiến bộ.
            </Text>
          </View>

          <Text style={styles.bannerEmoji}>🚀</Text>
        </View>

        {/* Statistics */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Tổng quan</Text>
            <Text style={styles.sectionSub}>
              Hành trình học tập của bạn
            </Text>
          </View>
          <Text style={styles.more}>2026</Text>
        </View>

        <View style={styles.stats}>
          <StatCard
            title="Khóa học"
            value="08"
            color="#DDF3E8"
          />
          <StatCard
            title="Hoàn thành"
            value="05"
            color="#FCE8D5"
          />
          <StatCard
            title="Đang học"
            value="03"
            color="#E6E5FA"
          />
        </View>

        {/* Goal */}
        <View style={styles.goalCard}>
          <View style={styles.goalTop}>
            <Text style={styles.goalTitle}>🎯 Mục tiêu tuần này</Text>
            <Text style={styles.goalPercent}>75%</Text>
          </View>

          <Text style={styles.goalDescription}>
            Bạn đã học được 6/8 giờ mục tiêu.
          </Text>

          <View style={styles.goalTrack}>
            <View style={styles.goalProgress} />
          </View>
        </View>

        {/* Courses */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Khóa học của tôi</Text>
            <Text style={styles.sectionSub}>
              Tiếp tục hành trình của bạn
            </Text>
          </View>
          <Text style={styles.viewAll}>Xem tất cả →</Text>
        </View>

        {courses.map((course) => (
          <CourseCard
            key={course.id}
            name={course.name}
            teacher={course.teacher}
            progress={course.progress}
            color={course.color}
            icon={course.icon}
            category={course.category}
          />
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            KEEP LEARNING • KEEP GROWING ✨
          </Text>
        </View>
      </ScrollView>

      <BottomMenu />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8F3',
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 25,
  },

  banner: {
    backgroundColor: '#172E35',
    borderRadius: 25,
    padding: 22,
    minHeight: 165,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    overflow: 'hidden',
  },

  bannerContent: {
    flex: 1,
  },

  bannerLabel: {
    color: '#9AD8BD',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 12,
    lineHeight: 34,
  },

  bannerSub: {
    color: '#C0D0CE',
    fontSize: 12,
    marginTop: 10,
  },

  bannerEmoji: {
    fontSize: 55,
    marginLeft: 5,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#172E35',
  },

  sectionSub: {
    fontSize: 12,
    color: '#929B96',
    marginTop: 5,
  },

  more: {
    backgroundColor: '#E6EDE6',
    color: '#426A57',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    fontWeight: 'bold',
    fontSize: 12,
  },

  stats: {
    flexDirection: 'row',
    marginHorizontal: -5,
  },

  goalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginTop: 18,
    borderWidth: 1,
    borderColor: '#EAEDE7',
  },

  goalTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  goalTitle: {
    color: '#172E35',
    fontWeight: 'bold',
    fontSize: 14,
  },

  goalPercent: {
    color: '#3B9874',
    fontWeight: 'bold',
    fontSize: 16,
  },

  goalDescription: {
    color: '#8B9690',
    fontSize: 12,
    marginTop: 10,
  },

  goalTrack: {
    height: 8,
    backgroundColor: '#EAF0EB',
    borderRadius: 10,
    marginTop: 14,
    overflow: 'hidden',
  },

  goalProgress: {
    width: '75%',
    height: 8,
    backgroundColor: '#65B994',
    borderRadius: 10,
  },

  viewAll: {
    color: '#398D6C',
    fontSize: 12,
    fontWeight: 'bold',
  },

  footer: {
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },

  footerText: {
    color: '#A5ADA5',
    fontSize: 10,
    letterSpacing: 1.5,
  },
});
