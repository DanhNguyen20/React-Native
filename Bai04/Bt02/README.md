BÀI TẬP 02 - ỨNG DỤNG QUẢN LÝ GHI CHÚ (NOTEBOOKAPP)
1. Thông tin bài tập
Môn học: Lập trình React Native
Bài thực hành: Bài 04 - Bài tập 02
Tên ứng dụng: NotebookApp
Framework: React Native
Công cụ: Expo
Ngôn ngữ: JavaScript
Thư viện: expo-file-system
2. Giới thiệu ứng dụng

NotebookApp là ứng dụng quản lý ghi chú cá nhân được xây dựng bằng React Native và Expo.

Ứng dụng cho phép người dùng tạo, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú. Dữ liệu được lưu trữ trong tệp JSON, hỗ trợ sao lưu và khôi phục khi cần thiết.

Các chức năng chính
Thêm ghi chú mới.
Chỉnh sửa thông tin ghi chú.
Xóa từng ghi chú.
Tìm kiếm theo mã, tiêu đề, nội dung và danh mục.
Phân loại ghi chú thành:
Học tập.
Công việc.
Cá nhân.
Ý tưởng.
Hiển thị số lượng ghi chú theo từng danh mục.
Sử dụng FlatList để hiển thị danh sách.
Lưu dữ liệu vào tệp notes.json.
Tự động đọc dữ liệu khi khởi động ứng dụng.
Sao lưu dữ liệu vào notes_backup.json.
Khôi phục dữ liệu từ bản sao lưu.
Xóa toàn bộ ghi chú có xác nhận.
Xử lý trường hợp tệp không tồn tại hoặc dữ liệu JSON không hợp lệ.
3. Link ứng dụng Expo
Tên ứng dụng: NotebookApp
Link Expo: https://snack.expo.dev/@nguyenthanhdanh/notebookapp
4. Giao diện và hình ảnh minh họa
4.1. Giao diện chính

Giao diện chính hiển thị tên ứng dụng, tổng số ghi chú, thanh tìm kiếm, bộ lọc danh mục và các chức năng quản lý dữ liệu.

!Giao diện chính

4.2. Thêm ghi chú

Người dùng nhấn nút + Thêm mới để mở biểu mẫu tạo ghi chú.

Thông tin cần nhập:

Tiêu đề.
Danh mục.
Nội dung.

!Thêm ghi chú

4.3. Danh sách ghi chú

Danh sách ghi chú được hiển thị bằng FlatList. Mỗi ghi chú gồm:

Mã ghi chú.
Tiêu đề.
Nội dung.
Danh mục.
Ngày cập nhật.
Nút sửa và xóa.

!Danh sách ghi chú

4.4. Chỉnh sửa ghi chú

Người dùng có thể chọn nút Sửa để cập nhật tiêu đề, nội dung và danh mục. Ngày cập nhật sẽ được thay đổi tự động.

!Chỉnh sửa ghi chú

4.5. Xóa ghi chú

Khi chọn nút Xóa, ứng dụng hiển thị hộp thoại xác nhận trước khi xóa dữ liệu.

!Xác nhận xóa

4.6. Tìm kiếm ghi chú

Thanh tìm kiếm hỗ trợ tìm kiếm theo mã, tiêu đề, nội dung và danh mục.

!Tìm kiếm

4.7. Thống kê theo danh mục

Ứng dụng hiển thị số lượng ghi chú tương ứng với từng danh mục:

Tất cả.
Học tập.
Công việc.
Cá nhân.
Ý tưởng.

!Thống kê danh mục

4.8. Sao lưu dữ liệu

Khi nhấn Sao lưu, ứng dụng tạo tệp notes_backup.json chứa danh sách ghi chú hiện tại.

!Sao lưu thành công

4.9. Xóa toàn bộ ghi chú

Người dùng có thể xóa toàn bộ dữ liệu trong danh sách. Ứng dụng yêu cầu xác nhận trước khi thực hiện.

!Xóa toàn bộ

4.10. Khôi phục dữ liệu

Ứng dụng đọc dữ liệu từ notes_backup.json, kiểm tra tính hợp lệ và hiển thị hộp thoại xác nhận trước khi khôi phục.

!Khôi phục dữ liệu

4.11. Danh sách sau khi xóa

Sau khi xóa toàn bộ ghi chú, ứng dụng hiển thị giao diện danh sách trống.

!Danh sách trống

5. Các đoạn code quan trọng
5.1. Import thư viện
javascript
import React, {
  useState,
  useEffect,
  useMemo,
  useRef
} from 'react';

import {
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert
} from 'react-native';

import AsyncStorage from
  '@react-native-async-storage/async-storage';

import * as FileSystem from
  'expo-file-system/legacy';

5.2. Khai báo đường dẫn tệp
javascript
const NOTES_FILE =
  `${FileSystem.documentDirectory}notes.json`;

const BACKUP_FILE =
  `${FileSystem.documentDirectory}notes_backup.json`;

5.3. Cấu trúc dữ liệu ghi chú
javascript
const newNote = {
  id: `NT-${Date.now().toString().slice(-6)}`,
  title: trimmedTitle,
  content: contentInput.trim(),
  category: categoryInput,
  updatedAt: new Date().toISOString(),
};

5.4. Ghi dữ liệu vào notes.json
javascript
const writeNotesFile = async (list) => {
  await FileSystem.writeAsStringAsync(
    NOTES_FILE,
    JSON.stringify(list, null, 2),
    {
      encoding: FileSystem.EncodingType.UTF8,
    }
  );
};

5.5. Đọc dữ liệu khi khởi động
javascript
const loadNotesFromFile = async () => {
  setIsLoading(true);

  try {
    const exists =
      await FileSystem.getInfoAsync(NOTES_FILE);

    if (!exists.exists) {
      await writeNotesFile([]);
      setNotes([]);
    } else {
      const content =
        await FileSystem.readAsStringAsync(NOTES_FILE);

      const parsed = JSON.parse(content);
      const valid = validateNotesArray(parsed);

      if (!valid) {
        throw new Error('INVALID_FORMAT');
      }

      setNotes(valid);
    }
  } catch (error) {
    setNotes([]);
    await writeNotesFile([]);
  } finally {
    setIsLoading(false);
  }
};

5.6. Thêm ghi chú
javascript
const handleSaveNote = async () => {
  const trimmedTitle = titleInput.trim();

  if (!trimmedTitle) {
    Alert.alert(
      'Thiếu tiêu đề',
      'Vui lòng nhập tiêu đề ghi chú.'
    );
    return;
  }

  const newNote = {
    id: `NT-${Date.now().toString().slice(-6)}`,
    title: trimmedTitle,
    content: contentInput.trim(),
    category: categoryInput,
    updatedAt: new Date().toISOString(),
  };

  await persistNotes(
    [newNote, ...notes],
    'Đã thêm ghi chú mới'
  );

  setModalVisible(false);
};

5.7. Hiển thị danh sách bằng FlatList
javascript
<FlatList
  data={filteredNotes}
  keyExtractor={(item) => item.id}
  renderItem={renderNoteItem}
  contentContainerStyle={styles.listContent}
  showsVerticalScrollIndicator={false}
/>

5.8. Chỉnh sửa ghi chú
javascript
const updated = notes.map((n) =>
  n.id === editingNote.id
    ? {
        ...n,
        title: trimmedTitle,
        content: contentInput.trim(),
        category: categoryInput,
        updatedAt: new Date().toISOString(),
      }
    : n
);

await persistNotes(
  updated,
  'Đã cập nhật ghi chú'
);

5.9. Xóa ghi chú
javascript
const updated = notes.filter(
  (n) => n.id !== note.id
);

await persistNotes(
  updated,
  'Đã xóa ghi chú'
);

5.10. Tìm kiếm ghi chú
javascript
const filteredNotes = useMemo(() => {
  const q = searchQuery.trim().toLowerCase();

  return notes.filter((n) => {
    const matchCat =
      selectedCategory === 'Tất cả' ||
      n.category === selectedCategory;

    if (!matchCat) return false;

    if (!q) return true;

    return (
      n.id.toLowerCase().includes(q) ||
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q)
    );
  });
}, [notes, searchQuery, selectedCategory]);

5.11. Thống kê số lượng ghi chú
javascript
const categoryCounts = useMemo(() => {
  const counts = {
    'Tất cả': notes.length
  };

  CATEGORIES.forEach((cat) => {
    counts[cat] = 0;
  });

  notes.forEach((n) => {
    const key = CATEGORIES.includes(n.category)
      ? n.category
      : CATEGORIES[0];

    counts[key] += 1;
  });

  return counts;
}, [notes]);

5.12. Sao lưu dữ liệu
javascript
const handleBackup = async () => {
  try {
    const payload = {
      exportedAt: new Date().toISOString(),
      total: notes.length,
      notes,
    };

    await FileSystem.writeAsStringAsync(
      BACKUP_FILE,
      JSON.stringify(payload, null, 2)
    );

    setHasBackup(true);

    showToast(
      `Đã sao lưu ${notes.length} ghi chú`,
      'success'
    );
  } catch (error) {
    Alert.alert(
      'Lỗi sao lưu',
      'Không thể tạo tệp notes_backup.json.'
    );
  }
};

5.13. Khôi phục dữ liệu
javascript
const handleRestore = async () => {
  try {
    const exists =
      await FileSystem.getInfoAsync(BACKUP_FILE);

    if (!exists.exists) {
      Alert.alert(
        'Không có bản sao lưu',
        'Chưa tìm thấy tệp notes_backup.json.'
      );
      return;
    }

    const raw =
      await FileSystem.readAsStringAsync(BACKUP_FILE);

    const parsed = JSON.parse(raw);

    const list = Array.isArray(parsed)
      ? parsed
      : parsed?.notes;

    const valid = validateNotesArray(list);

    if (!valid) {
      Alert.alert(
        'Bản sao lưu lỗi',
        'Tệp không hợp lệ.'
      );
      return;
    }

    Alert.alert(
      'Khôi phục dữ liệu',
      `Khôi phục ${valid.length} ghi chú?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Khôi phục',
          onPress: async () => {
            await persistNotes(
              valid,
              `Đã khôi phục ${valid.length} ghi chú`
            );
          },
        },
      ]
    );
  } catch (error) {
    Alert.alert(
      'Lỗi khôi phục',
      'Không thể đọc tệp sao lưu.'
    );
  }
};

5.14. Kiểm tra dữ liệu JSON hợp lệ
javascript
function validateNotesArray(raw) {
  if (!Array.isArray(raw)) return null;

  return raw
    .filter((item) =>
      item && typeof item === 'object'
    )
    .map((item, idx) => ({
      id:
        typeof item.id === 'string' && item.id
          ? item.id
          : `NOTE-${Date.now()}-${idx}`,

      title:
        typeof item.title === 'string'
          ? item.title
          : 'Không tiêu đề',

      content:
        typeof item.content === 'string'
          ? item.content
          : '',

      category:
        CATEGORIES.includes(item.category)
          ? item.category
          : CATEGORIES[0],

      updatedAt:
        typeof item.updatedAt === 'string'
          ? item.updatedAt
          : new Date().toISOString(),
    }));
}

6. Kiểm thử ứng dụng
STT	Nội dung kiểm thử	Kết quả mong đợi
1	Tạo ghi chú mới	Thêm thành công
2	Chỉnh sửa ghi chú	Nội dung được cập nhật
3	Xóa ghi chú	Ghi chú bị xóa
4	Tìm kiếm theo tiêu đề	Hiển thị kết quả phù hợp
5	Lọc theo danh mục	Hiển thị đúng danh mục
6	Thống kê danh mục	Số lượng chính xác
7	Tạo 10 ghi chú	Danh sách có ít nhất 10 ghi chú
8	Sao lưu dữ liệu	Tạo notes_backup.json
9	Xóa toàn bộ dữ liệu	Danh sách trở về 0
10	Khôi phục dữ liệu	Khôi phục đủ 10 ghi chú
11	Mở lại ứng dụng	Đọc dữ liệu từ notes.json
12	Tệp không tồn tại	Tạo tệp mới
13	Dữ liệu JSON không hợp lệ	Thông báo lỗi và xử lý an toàn
7. Quy trình kiểm thử sao lưu và khôi phục 10 ghi chú

Thực hiện lần lượt:

Mở ứng dụng NotebookApp.
Nhấn + Thêm mới.
Tạo ít nhất 10 ghi chú với các tiêu đề và danh mục khác nhau.
Kiểm tra danh sách hiển thị đủ 10 ghi chú.
Nhấn Sao lưu.
Kiểm tra thông báo sao lưu thành công.
Nhấn Xóa hết.
Xác nhận xóa toàn bộ ghi chú.
Kiểm tra danh sách trống.
Nhấn Khôi phục.
Xác nhận khôi phục dữ liệu.
Kiểm tra danh sách đã xuất hiện lại đủ 10 ghi chú.

Kết quả mong đợi: Dữ liệu được sao lưu thành công, sau khi xóa toàn bộ vẫn có thể khôi phục đầy đủ từ tệp notes_backup.json.

8. Công nghệ sử dụng
React Native.
Expo.
JavaScript.
expo-file-system.
FlatList.
React Hooks:
useState.
useEffect.
useMemo.
useRef.
React Native Components:
View.
Text.
TextInput.
TouchableOpacity.
FlatList.
Modal.
Alert.
ScrollView.
Animated.
9. Kết luận

NotebookApp đã xây dựng các chức năng quản lý ghi chú cơ bản, hỗ trợ thêm, sửa, xóa, tìm kiếm và phân loại ghi chú.

Ứng dụng sử dụng FlatList để hiển thị dữ liệu và expo-file-system để đọc, ghi, sao lưu và khôi phục dữ liệu JSON.

Thông qua bài thực hành, em hiểu rõ hơn về cách quản lý dữ liệu cục bộ và thao tác với tệp trong React Native.

10. Repository GitHub
Link GitHub Bt02: https://github.com/DanhNguyen20/React-Native/edit/main/Bai04/Bt02
