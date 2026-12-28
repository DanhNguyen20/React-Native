BÀI TẬP 06 – OFFLINENOTEAPP
1. Thông tin bài tập
Tên ứng dụng: OfflineNoteApp
Tên bài nộp: Bt06
Môn học: Lập trình ứng dụng React Native
Công nghệ: React Native, Expo
GitHub: https://github.com/DanhNguyen20/React-Native/tree/main/Bai03/Bt06
Expo: https://snack.expo.dev/@nguyenthanhdanh/offlinenoteapp
2. Mô tả ứng dụng

OfflineNoteApp là ứng dụng ghi chú ngoại tuyến được xây dựng bằng React Native. Ứng dụng cho phép người dùng quản lý ghi chú, tìm kiếm, phân loại, đánh dấu quan trọng và lưu trữ dữ liệu ngay trên thiết bị.

3. Các chức năng chính
Thêm ghi chú mới.
Chỉnh sửa ghi chú.
Xóa ghi chú và xác nhận trước khi xóa.
Tìm kiếm ghi chú theo tiêu đề và nội dung.
Phân loại ghi chú theo Học tập, Công việc và Cá nhân.
Đánh dấu ghi chú quan trọng.
Vuốt sang trái để xóa ghi chú.
Vuốt sang phải để đánh dấu quan trọng.
Tự động lưu bản nháp khi ứng dụng chuyển sang Background.
Khôi phục bản nháp khi ứng dụng quay lại Foreground.
Sao chép nội dung ghi chú vào Clipboard.
Dán nội dung từ Clipboard vào trình soạn thảo.
Lưu dữ liệu bằng AsyncStorage để không bị mất khi đóng ứng dụng.
4. Công nghệ và API sử dụng
API / Component	Chức năng
AsyncStorage	Lưu và đọc dữ liệu ghi chú
AppState	Theo dõi trạng thái ứng dụng
Clipboard	Sao chép và dán nội dung
Keyboard	Ẩn bàn phím khi cần
PanResponder	Xử lý thao tác vuốt
Alert	Hiển thị hộp thoại xác nhận
useState	Quản lý trạng thái
useEffect	Xử lý vòng đời component
useRef	Lưu dữ liệu tham chiếu
useMemo	Tối ưu tìm kiếm và lọc
5. Các đoạn code quan trọng
5.1. Lưu và đọc dữ liệu bằng AsyncStorage
javascript
const readStorage = async (key) => {
  const val = await AsyncStorage.getItem(key);
  return val;
};

const writeStorage = async (key, value) => {
  await AsyncStorage.setItem(key, value);
};

5.2. Theo dõi trạng thái Background và Foreground
javascript
useEffect(() => {
  const sub = AppState.addEventListener('change', async (nextState) => {
    if (nextState === 'background') {
      const current = draftRef.current;
      await writeStorage(DRAFT_KEY, JSON.stringify(current));
    }
  });

  return () => sub.remove();
}, []);

5.3. Xử lý thêm và sửa ghi chú
javascript
const handleSaveNote = async () => {
  const now = formatClock();

  if (editingId) {
    nextList = notes.map((n) =>
      n.id === editingId
        ? { ...n, title, content, category, updatedAt: now }
        : n
    );
  } else {
    nextList = [
      { id: `${Date.now()}`, title, content, category, important },
      ...notes
    ];
  }

  await persistNotes(nextList);
};

5.4. Xác nhận trước khi xóa
javascript
Alert.alert('Xác nhận xóa', msg, [
  { text: 'Hủy bỏ', style: 'cancel' },
  { text: 'Đồng ý', style: 'destructive', onPress: doRemove },
]);

5.5. Xử lý sao chép Clipboard
javascript
const handleCopyNote = async (note) => {
  const text = `${note.title}\n${note.content}`;
  await ExpoClipboard.setStringAsync(text);
};

5.6. Xử lý vuốt bằng PanResponder
javascript
onPanResponderRelease: (_, g) => {
  if (g.dx <= -75) {
    callbacksRef.current.onDelete(note);
  } else if (g.dx >= 75) {
    callbacksRef.current.onToggleImportant(note.id);
  }
}

5.7. Tìm kiếm và phân loại ghi chú
javascript
const filteredNotes = useMemo(() => {
  const q = search.trim().toLowerCase();

  return notes.filter((n) => {
    const matchFilter =
      activeFilter === 'Tất cả' ||
      (activeFilter === 'Quan trọng'
        ? n.important
        : n.category === activeFilter);

    const matchQuery =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q);

    return matchFilter && matchQuery;
  });
}, [notes, search, activeFilter]);

6. Hình ảnh giao diện ứng dụng

Các ảnh được lưu riêng trong thư mục images/.

STT	Tên ảnh	Nội dung
1	01-home.png	Giao diện chính
2	02-add-note.png	Thêm ghi chú
3	03-edit-note.png	Chỉnh sửa ghi chú
4	04-search-filter.png	Tìm kiếm và phân loại
5	05-important.png	Đánh dấu quan trọng
6	06-delete-confirm.png	Xác nhận xóa
7	07-clipboard.png	Sao chép và dán
8	08-draft-restore.png	Khôi phục bản nháp
7. Kết luận

Qua bài tập này, em đã xây dựng được ứng dụng ghi chú ngoại tuyến bằng React Native và Expo.

Ứng dụng đáp ứng các chức năng quản lý ghi chú, lưu trữ dữ liệu, sử dụng Clipboard, theo dõi trạng thái ứng dụng và xử lý thao tác vuốt bằng PanResponder.

Bài tập: Bt06 – OfflineNoteApp.
