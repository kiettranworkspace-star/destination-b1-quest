# 🦉 Destination B1 Quest — Học Tiếng Anh Tự Do

Ứng dụng web học giáo trình **Destination B1** hoàn toàn công khai, **không cần đăng nhập**, lưu tiến độ tự động ngay trên trình duyệt, thiết kế theo phong cách **Gamified năng động chuẩn Duolingo**.

🔗 **Truy cập trực tiếp (GitHub Pages):** https://kiettranworkspace-star.github.io/destination-b1-quest/

## ✨ Tính năng nổi bật

- **🚀 Mở là học ngay — Không cần tài khoản:** Toàn bộ XP, chuỗi ngày học (Streak), trạng thái từ vựng, tiến độ 42 Units, ghi chú và Sổ lỗi đều được lưu cục bộ trên `localStorage` và có thể sao lưu / chuyển máy bằng file JSON.
- **🃏 Kho 65 từ vựng trọng tâm & Lật thẻ SRS 3D:** Đầy đủ 65 từ cốt lõi (kèm phiên âm IPA, câu ví dụ B1, mẹo nhớ, 3 thẻ đã chuẩn hóa từ lỗi Quizlet `#8 slightly`, `#46 opponent`, `#63 arrive in / arrive at`), phát âm Anh-Anh / Anh-Mỹ, phím tắt (`Space`, `1/2/3`, `S`, `←/→`) và thêm từ mới không giới hạn.
- **🎮 3 Mini-Game luyện phản xạ:**
  - 🎯 **Trắc nghiệm** (Combo streak + lưu nhanh câu sai vào Sổ lỗi)
  - ⌨️ **Gõ đáp án** (Gợi ý từng chữ cái + kiểm tra chính tả)
  - 🧩 **Nối cặp nhanh** (Tính giờ 6 cặp + thưởng XP)
- **🗺️ Lộ trình 90 ngày (42 Units + 14 Reviews + 2 Progress Tests):** Đầy đủ **42/42 bài học tương tác** kèm 3 câu kiểm tra nhanh tại chỗ và bản đồ theo dõi tiến độ theo Tháng 1 / 2 / 3.
- **📖 Sách PDF Offline & 724 câu Bài tập tự chấm chi tiết:** **100% cả 42 Units + 14 Reviews + 2 Progress Tests (58 mục)** đều có bài tập điền đáp án tự chấm chia theo Part A/B/C, gợi ý chữ cái đầu, giải thích tiếng Việt chi tiết từng câu, nút lưu nhanh câu sai vào Sổ lỗi và hỗ trợ nạp file `Destination B1.pdf` cá nhân lưu offline bằng IndexedDB.
- **🛡️ Sổ lỗi & Sao lưu JSON:** Quản lý lỗi sai, đánh dấu đã nhớ (+10 XP) và Xuất / Nhập JSON chuyển thiết bị dễ dàng.
- **🌙 Giao diện tối ưu Desktop & Mobile:** Nút 3D phản hồi, hiệu ứng âm thanh Web Audio API, thanh điều hướng dưới màn hình trên điện thoại và chế độ Sáng / Tối (Dark Mode).

## 🛠️ Chạy cục bộ (Local)

Dự án dùng HTML, CSS và JavaScript ES Modules thuần (không cần build step):

```bash
python -m http.server 8080
```

Sau đó mở `http://localhost:8080` trên trình duyệt.
