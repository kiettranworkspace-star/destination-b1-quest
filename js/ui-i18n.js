// HiNo English — Bilingual UI Chrome Switcher (VI <-> EN + subtle Vietnamese subtitle)
// Translates ONLY UI controls, nav tabs, modals, notices, hints & toasts.
// Learning content (flashcards meanings, PDF book, exercises, idioms meanings, dialogues) is strictly untouched.

const STORAGE_KEY = 'hino_ui_lang';

// Exact phrase dictionary (Vietnamese UI chrome -> English UI chrome)
// Preserves leading emoji/icon automatically when matching stripped text.
export const UI_DICT = new Map([
  // Brand & Header
  ['Học mỗi ngày, nói tự tin.', 'Learn daily, speak confidently.'],
  ['Giao diện theo mùa', 'Seasonal Theme'],
  ['Năm Mới', 'New Year'],
  ['Tết Nguyên Đán', 'Lunar New Year'],
  ['Giáng Sinh', 'Christmas'],
  ['Mùa Xuân', 'Spring'],
  ['Mùa Hè', 'Summer'],
  ['Mùa Thu', 'Autumn'],
  ['Mùa Đông', 'Winter'],
  ['Lễ Phục Sinh', 'Easter'],
  ['Lễ Tạ Ơn', 'Thanksgiving'],
  ['Lễ Vu Lan', 'Vu Lan'],
  ['Đăng nhập', 'Sign In'],
  ['Hồ sơ', 'Profile'],
  ['Đổi ảnh', 'Change Photo'],
  ['Xóa', 'Remove'],
  ['Lưu ngay', 'Save Now'],
  ['Hướng dẫn thiết lập', 'Setup Guide'],
  ['API Key, sách PDF & lưu ý nhanh', 'API Key, PDF book & quick tips'],
  ['Đổi mật khẩu', 'Change Password'],
  ['Mật khẩu hiện tại', 'Current Password'],
  ['Mật khẩu mới', 'New Password'],
  ['LỘ TRÌNH', 'ROADMAP'],
  ['KINH NGHIỆM', 'EXPERIENCE'],
  ['ĐÃ THUỘC', 'MASTERED'],
  ['Đăng xuất', 'Sign Out'],
  ['Tài khoản', 'Account'],
  ['Tài khoản học tập HiNo English', 'HiNo English Account'],
  ['Đã thu thập', 'Collected'],
  ['Danh hiệu V1', 'Rank Title'],
  ['Dạng Streak', 'Streak Form'],

  // Main Navigation (Desktop + Mobile)
  ['Lộ trình ngày', 'Daily Roadmap'],
  ['Lộ trình', 'Roadmap'],
  ['Học trang sách', 'Book Pages'],
  ['Trang sách', 'Book PDF'],
  ['Từ vựng', 'Vocabulary'],
  ['Bài tập', 'Exercises'],
  ['Giao tiếp', 'Speaking'],
  ['Tình huống', 'Scenarios'],
  ['Thành ngữ', 'Idioms'],
  ['Thêm', 'More'],

  // Weekdays (compact inline swap)
  ['T2', 'Mon'],
  ['T3', 'Tue'],
  ['T4', 'Wed'],
  ['T5', 'Thu'],
  ['T6', 'Fri'],
  ['T7', 'Sat'],
  ['CN', 'Sun'],

  // Home Overview, Hero & Honor Board
  ['NGÀY', 'DAY'],
  ['CHỦ ĐỀ', 'TOPIC'],
  ['MỞ RỘNG', 'EXTRA'],
  ['NHIỆM VỤ HÔM NAY · DESTINATION B1', "TODAY'S QUEST · DESTINATION B1"],
  ['Luyện bài tập', 'Practice'],
  ['Mục tiêu hôm nay', "Today's Goal"],
  ['TỔNG ĐIỂM XP', 'TOTAL XP'],
  ['LỘ TRÌNH B1', 'B1 ROADMAP'],
  ['DANH HIỆU', 'RANK TITLE'],
  ['BẢNG VÀNG DANH HIỆU', 'HONOR RANK BOARD'],
  ['ĐANG GIỮ', 'CURRENT'],
  ['MỤC TIÊU', 'NEXT GOAL'],
  ['MỤC TIÊU KẾ TIẾP', 'NEXT GOAL'],
  ['ĐỈNH CAO TỐI THƯỢNG', 'SUPREME MASTER'],
  ['Thu gọn ▴', 'Collapse ▴'],
  ['14 mốc ▾', '14 Tiers ▾'],
  ['Lộ trình 14 danh hiệu', '14-Tier Rank Roadmap'],
  ['Đã đạt', 'Unlocked'],
  ['Đang giữ', 'Current'],
  ['Học tiếp', 'Continue'],
  ['Bắt đầu học', 'Start Learning'],
  ['Tiến độ của bạn', 'Your Progress'],
  ['7 ngày gần đây', 'Last 7 Days'],
  ['Tùy chỉnh & Sao lưu', 'Preferences & Backup'],
  ['Tên hiển thị', 'Display Name'],
  ['Mục tiêu XP mỗi ngày', 'Daily XP Goal'],
  ['Xuất JSON', 'Export JSON'],
  ['Nhập JSON', 'Import JSON'],

  // Home Mascot Quotes
  ['"Nhịp vàng: 2 ngày giáo trình (2–3 trang/ngày) + 1 ngày giao tiếp thực chiến!"', '"Golden rhythm: 2 book days (2–3 pages/day) + 1 practical speaking day!"'],
  ['"Trang lý thuyết có ví dụ thực tế tiếng Việt; trang bài tập chỉ cần điền đáp án rồi bấm Chấm!"', '"Theory pages have clear examples; on exercise pages, just fill in and click Grade!"'],
  ['"Sai câu nào, đọc lại lời giải rồi thử một lần nữa nhé!"', '"Missed a question? Read the explanation and try one more time!"'],
  ['"Mở miệng đọc to 5 mẫu câu giao tiếp mỗi 3 ngày để phản xạ tự nhiên nơi công sở!"', '"Speak 5 phrases out loud every 3 days to build natural workplace fluency!"'],

  // Home Shortcuts, Quests, VIP Banners & Roadmap
  ['Học theo kỹ năng', 'Study by Skill'],
  ['Chọn 1 trong 4 chế độ để bắt đầu ngay', 'Pick 1 of 4 core modes to start right away'],
  ['4 chế độ cốt lõi', '4 Core Modes'],
  ['Trang sách B1', 'B1 Book Pages'],
  ['256 trang', '256 pages'],
  ['Lý thuyết & bài tập tự chấm', 'Theory & auto-graded exercises'],
  ['Mở sách', 'Open Book'],
  ['Giao tiếp thực chiến', 'Practical Speaking'],
  ['Đời sống, Văn phòng & Shadowing', 'Daily Life, Office & Shadowing'],
  ['Luyện nói', 'Practice'],
  ['Từ vựng SRS 3D', '3D SRS Flashcards'],
  ['Lật thẻ 3D & nhắc ôn hay quên', '3D flip cards & weak-word review'],
  ['Ôn thẻ', 'Study Cards'],
  ['Thành ngữ bản xứ', 'Native Idioms'],
  ['Nói tự nhiên như người bản xứ', 'Sound natural like a native speaker'],
  ['Xem cụm', 'Explore'],
  ['Tiến độ', 'Progress'],
  ['Huy hiệu & Target ngày', 'Badges & Daily Targets'],
  ['Tích điểm mở khóa rương kho báu', 'Earn points to unlock the treasure chest'],
  ['TỦ HUY HIỆU', 'BADGE VAULT'],
  ['Tủ 20 Huy Hiệu Thành Tích 3D', '3D Achievement Badge Vault'],
  ['Rương kho báu', 'Treasure Chest'],
  ['+50 XP & 1 huy hiệu mới', '+50 XP & 1 new badge'],
  ['Đã nhận', 'Claimed'],
  ['Mở ngay', 'Claim Now'],
  ['Cần 1 target', 'Need 1 target'],
  ['Kiếm 30 XP', 'Earn 30 XP'],
  ['Ôn / thêm từ', 'Review / add words'],
  ['Bài / nói', 'Lesson / speaking'],
  ['8 DẠNG BÀI', '8 MODES'],
  ['Bài tập phản xạ & IELTS / TOEIC', 'Reflex & IELTS / TOEIC Drills'],
  ['Trắc nghiệm, điền từ, nghe chọn, sửa lỗi sai & đề bẫy thi thật.', 'MCQ, cloze, listening, error spotting & real exam traps.'],
  ['Làm bài tập ngay', 'Start Exercises'],
  ['AI TƯƠNG TÁC', 'INTERACTIVE AI'],
  ['6 lượt', '6 turns'],
  ['Phản xạ Tình huống 1-1 với AI', '1-on-1 AI Scenario Roleplay'],
  ['Nói micro hoặc nhập câu — AI đối thoại tự nhiên & chấm điểm.', 'Speak or type — AI roleplays naturally & scores your reply.'],
  ['Bắt đầu đối thoại', 'Start Roleplay'],
  ['2 ngày sách · 1 ngày giao tiếp', '2 book days · 1 speaking day'],
  ['Giáo trình', 'Curriculum'],
  ['Ôn giao tiếp', 'Speaking Review'],
  ['Chưa học', 'To Do'],
  ['Nền tảng A2+', 'A2+ Foundation'],
  ['Tăng tốc B1', 'B1 Accelerator'],
  ['Về đích IELTS 5.0', 'IELTS 5.0 Finish'],
  ['Hiện 5 từ', 'Show 5 words'],
  ['5 từ', '5 words'],

  // Speaking (Comm) Tab
  ['Lọc & Tìm chủ đề giao tiếp', 'Filter & Search Speaking Topics'],
  ['Bắt từ mới (AI)', 'AI Vocab Capture'],
  ['Hằng ngày', 'Daily Life'],
  ['Văn phòng', 'Office'],
  ['Đã xong', 'Done'],
  ['Đã hoàn thành', 'Completed'],
  ['Sẵn sàng luyện nói', 'Ready to speak'],
  ['Ôn lại', 'Review'],
  ['Luyện nói →', 'Practice →'],

  // Scenarios Tab
  ['Luyện phản xạ giao tiếp', 'Speaking Reflex Studio'],
  ['LIVE VIDEO CALL · ĐỐI THOẠI CÙNG CAPY AI', 'LIVE VIDEO CALL · ROLEPLAY WITH CAPY AI'],
  ['AI Đã bật', 'AI Active'],
  ['Bật AI tương tác', 'Enable Live AI'],
  ['Đổi tình huống', 'New Scenario'],
  ['Lưu & Bật AI', 'Save & Enable AI'],
  ['Đang kiểm tra...', 'Checking...'],

  // Idioms Tab
  ['Tất cả', 'All'],
  ['Dễ', 'Easy'],
  ['Trung bình', 'Medium'],
  ['Nâng cao', 'Hard'],
  ['Đã lưu', 'Saved'],
  ['Review đã nhớ', 'Review Learned'],
  ['Đang mở Review', 'Review Open'],
  ['Mọi chủ đề', 'All Topics'],
  ['Đã thuộc', 'Learned'],
  ['Đã nhớ', 'Learned'],
  ['Ghi nhớ', 'Mark Learned'],
  ['Ví dụ & Mẹo', 'Examples & Tips'],
  ['Xáo trộn', 'Shuffle'],
  ['Ẩn đáp án', 'Hide Answer'],
  ['Xem nghĩa & ví dụ', 'Show Meaning & Example'],
  ['Luyện Shadow', 'Shadow Practice'],
  ['Ý NGHĨA THỰC TẾ', 'REAL MEANING'],
  ['VÍ DỤ GIAO TIẾP', 'EXAMPLE IN CONTEXT'],
  ['Nghe câu', 'Listen'],
  ['Mẹo dùng', 'Usage Tip'],
  ['Quên rồi — Đưa lên học lại', 'Forgot — Study Again'],

  // Vocabulary / Flashcards Tab
  ['Mọi trạng thái', 'All Statuses'],
  ['Chưa thuộc', 'Unlearned'],
  ['Đang nhớ', 'Learning'],
  ['Mới nhất → Cũ nhất', 'Newest → Oldest'],
  ['Cũ nhất → Mới nhất', 'Oldest → Newest'],
  ['Trộn thẻ', 'Shuffle'],
  ['Thêm từ mới', 'Add New Word'],
  ['Space: lật · ←/→: chuyển thẻ · 1/2/3: đánh giá · S: nghe', 'Space: flip · ←/→: navigate · 1/2/3: rate · S: listen'],
  ['1 · Chưa thuộc', '1 · Still Learning'],
  ['2 · Hơi nhớ (+5 XP)', '2 · Almost (+5 XP)'],
  ['3 · Thuộc rồi! (+10 XP)', '3 · Mastered! (+10 XP)'],
  ['← Thẻ trước', '← Prev Card'],
  ['Thẻ sau →', 'Next Card →'],
  ['Sửa từ', 'Edit Word'],
  ['Xóa khỏi ôn', 'Remove'],
  ['Nghe phát âm', 'Pronounce'],
  ['Nghe ví dụ', 'Play Example'],
  ['Chạm vào thẻ để lật xem nghĩa & mẹo nhớ', 'Tap card to flip for meaning & memory tip'],
  ['Xem tất cả từ', 'Show All Words'],
  ['STT', '#'],
  ['Nghĩa, Ví dụ & Mẹo nhớ', 'Meaning, Example & Tip'],
  ['Trạng thái & Sửa / Xóa', 'Status & Actions'],

  // Settings Modal (AI & Backup)
  ['Cài đặt AI & Sao lưu', 'AI & Backup Settings'],
  ['Gemini API Key (Capy Coach & Giải thích AI)', 'Gemini API Key (AI Coach & Explanations)'],
  ['Kiểm tra & Lưu Key', 'Verify & Save Key'],
  ['Xóa Key', 'Clear Key'],
  ['Model Gemini (Chọn theo 3 bước gọn gàng)', 'Gemini Model (3-Step Picker)'],
  ['Tải mới', 'Refresh'],
  ['1. Loại', '1. Tier'],
  ['2. Tên model', '2. Model Name'],
  ['3. Ghi chú nhanh', '3. Quick Note'],
  ['Lưu Model', 'Save Model'],
  ['Sao lưu & Khôi phục tiến độ (Nhắc mỗi 7 ngày)', 'Backup & Restore Progress (7-Day Reminder)'],
  ['Xuất file JSON', 'Export JSON'],
  ['Nhập file JSON', 'Import JSON'],
  ['Cài HiNo English ra màn hình chính', 'Install HiNo English App'],
  ['Đã bật chế độ PWA: hỗ trợ cài app và ôn Flashcard khi rớt mạng.', 'PWA enabled: installable app with offline Flashcard review.'],
  ['Đang có Gemini API Key (đồng bộ cùng tài khoản).', 'Gemini API Key active (synced with your account).'],

  // Exercises Modes & Quick Bar
  ['Luyện tập', 'Practice'],
  ['Nghe & Nói', 'Listen & Speak'],
  ['Thi thử', 'Exams'],
  ['Thống kê', 'Stats'],
  ['LUYỆN TẬP & PHẢN XẠ', 'PRACTICE & REFLEX'],
  ['NGHE & NÓI AI', 'AI LISTENING & SPEAKING'],
  ['KIỂM TRA & THI THỬ', 'TESTS & EXAMS'],
  ['Ôn nhanh 5p', 'Quick 5m'],
  ['Tự luận câu', 'Essay Writing'],
  ['Hỗn hợp phản xạ', 'Mixed Reflex'],
  ['Tự luận câu 100%', '100% Essay'],
  ['Đề thi AI (Live)', 'Live AI Exam'],
  ['Ôn nhanh 5p (10 câu)', 'Quick 5m (10 Qs)'],
  ['Thống kê kỹ năng', 'Skill Stats'],
  ['Nghe chép', 'Dictation'],
  ['Đọc nhại', 'Shadowing'],
  ['Thi thử B1', 'Mini B1 Test'],
  ['Link riêng', 'Direct Link'],
  ['Đóng', 'Close'],
  ['Quay lại Hỗn hợp phản xạ', 'Back to Mixed Reflex'],
  ['Xuất Từ hay sai (CSV)', 'Export Weak Words (CSV)'],
  ['Xuất sang Quizlet', 'Export to Quizlet'],

  // Big Update Mode Controls (Buttons & Notices ONLY)
  ['Nghe câu mẫu', 'Play Sample'],
  ['Nghe giọng mẫu', 'Play Model Voice'],
  ['Nghe chậm 0.75x', 'Slow 0.75x'],
  ['Chậm 0.75x', 'Slow 0.75x'],
  ['Gợi ý nghĩa', 'Meaning Hint'],
  ['Ẩn gợi ý', 'Hide Hint'],
  ['Kiểm tra', 'Check'],
  ['Câu tiếp →', 'Next →'],
  ['Câu trước', 'Previous'],
  ['← Câu trước', '← Previous'],
  ['Hoàn thành →', 'Finish →'],
  ['Bấm để đọc nhại', 'Tap to Speak'],
  ['Đang nghe... (bấm để dừng)', 'Listening... (tap to stop)'],
  ['Bắt đầu thi (15:00)', 'Start Exam (15:00)'],
  ['Nộp bài & Chấm điểm', 'Submit & Grade'],
  ['Nộp sớm', 'Submit Early'],
  ['Chọn chặng thi mới', 'Choose New Stage'],
  ['Luyện 8 câu mới', 'Practice 8 New'],
  ['Chọn chặng Review:', 'Select Review Stage:'],
  ['Hoàn thành phiên Nghe chép chính tả!', 'Dictation Session Complete!'],
  ['Hoàn thành phiên Đọc nhại (Shadowing)!', 'Shadowing Session Complete!'],

  // PDF Studio Controls
  ['Trang', 'Page'],
  ['Đổi PDF riêng', 'Custom PDF'],
  ['Trang trước', 'Prev Page'],
  ['Trang sau', 'Next Page'],
  ['Lý thuyết', 'Theory'],
  ['Nhập đáp án', 'Fill Answers'],
  ['Ghi chú', 'Notes'],
  ['Bắt từ', 'Capture'],
  ['Thêm từ nhanh', 'Quick Add Word'],
  ['Đã xong ngày này', 'Day Completed'],
  ['Đánh dấu xong', 'Mark Done'],
  ['Tới Unit 1 (Tr. 6)', 'Go to Unit 1 (P. 6)'],

  // Common Buttons & Statuses
  ['Lưu', 'Save'],
  ['Hủy', 'Cancel'],
  ['Xác nhận', 'Confirm'],
  ['Thử lại', 'Retry'],
  ['Gợi ý nhẹ', 'Quick Hint'],
  ['AI đang chấm...', 'AI Grading...']
]);

// Regex rules for dynamic UI labels (with counts, dates, numbers, etc.)
const DYNAMIC_RULES = [
  { re: /^(\d+)\s*ngày$/i, toEn: (m) => `${m[1]} ${Number(m[1]) === 1 ? 'day' : 'days'}` },
  { re: /^(\d+)\s*\/\s*(\d+)\s*ngày$/i, toEn: (m) => `${m[1]} / ${m[2]} days` },
  { re: /^(\d+)\s*từ$/i, toEn: (m) => `${m[1]} words` },
  { re: /^(\d+)\s*câu$/i, toEn: (m) => `${m[1]} phrases` },
  { re: /^(\d+)\s*bài$/i, toEn: (m) => `${m[1]} lessons` },
  { re: /^(\d+)\s*thẻ$/i, toEn: (m) => `${m[1]} cards` },
  { re: /^(\d+)\s*cụm$/i, toEn: (m) => `${m[1]} idioms` },
  { re: /^(\d+)\s*tình huống$/i, toEn: (m) => `${m[1]} scenarios` },
  { re: /^(\d+)\s*Sửa lỗi$/i, toEn: (m) => `${m[1]} Error Spot` },
  { re: /^5 từ\s*\((\d+\/\d+)\)$/i, toEn: (m) => `5 words (${m[1]})` },
  { re: /^Thành ngữ\s*\((\d+)\)$/i, toEn: (m) => `Idioms (${m[1]})` },
  { re: /^Từ vựng\s*\((\d+)\)$/i, toEn: (m) => `Vocabulary (${m[1]})` },
  { re: /^Từ đã thuộc\s*\((\d+)\)$/i, toEn: (m) => `Mastered (${m[1]})` },
  { re: /^Lật thẻ SRS\s*\((\d+)\)$/i, toEn: (m) => `SRS Flashcards (${m[1]})` },
  { re: /^Danh sách\s*\((\d+)\)$/i, toEn: (m) => `Word List (${m[1]})` },
  { re: /^Từ hay sai\s*\((\d+)\)$/i, toEn: (m) => `Weak Words (${m[1]})` },
  { re: /^Tất cả\s*\((\d+)\)$/i, toEn: (m) => `All (${m[1]})` },
  { re: /^Hằng ngày\s*\((\d+)\)$/i, toEn: (m) => `Daily (${m[1]})` },
  { re: /^Văn phòng\s*\((\d+)\)$/i, toEn: (m) => `Office (${m[1]})` },
  { re: /^Dễ\s*\((\d+)\)$/i, toEn: (m) => `Easy (${m[1]})` },
  { re: /^Trung bình\s*\((\d+)\)$/i, toEn: (m) => `Medium (${m[1]})` },
  { re: /^Nâng cao\s*\((\d+)\)$/i, toEn: (m) => `Hard (${m[1]})` },
  { re: /^Bắt đầu Ngày\s*(\d+)$/i, toEn: (m) => `Start Day ${m[1]}` },
  { re: /^Ôn lại Ngày\s*(\d+)$/i, toEn: (m) => `Review Day ${m[1]}` },
  { re: /^Tiếp tục Ngày\s*(\d+)$/i, toEn: (m) => `Continue Day ${m[1]}` },
  { re: /^Lộ trình\s*(\d+)\s*ngày$/i, toEn: (m) => `${m[1]}-Day Roadmap` },
  { re: /^(\d+)\s*huy hiệu\s*▾$/i, toEn: (m) => `${m[1]} Badges ▾` },
  { re: /^Huy hiệu\s*&\s*Thành tựu\s*(\d+\/\d+)$/i, toEn: (m) => `Badges & Achievements ${m[1]}` },
  { re: /^Huy hiệu\s*\((\d+\/\d+)\)$/i, toEn: (m) => `Badges (${m[1]})` },
  { re: /^Danh hiệu\s*\((\d+\/\d+)\)$/i, toEn: (m) => `Ranks (${m[1]})` },
  { re: /^BST Streak\s*\((\d+\/\d+)\)$/i, toEn: (m) => `Streak Collection (${m[1]})` },
  { re: /^Cấp\s*(\d+)\s*\/\s*(\d+)$/i, toEn: (m) => `Lv ${m[1]}/${m[2]}` },
  { re: /^Còn\s*([\d.,]+)\s*XP\s*thăng hạng$/i, toEn: (m) => `${m[1]} XP to rank up` },
  { re: /^([\d.,]+)\s*XP\s*·\s*(\d+)\s*câu$/i, toEn: (m) => `${m[1]} XP · ${m[2]} Qs` },
  { re: /^Còn học\s*(\d+)$/i, toEn: (m) => `To learn ${m[1]}` },
  { re: /^Đã nhớ\s*(\d+)$/i, toEn: (m) => `Learned ${m[1]}` },
  { re: /^#(\d+)\s*·\s*Dễ\s*·\s*(.+)$/i, toEn: (m) => `#${m[1]} · Easy · ${m[2]}` },
  { re: /^#(\d+)\s*·\s*Trung bình\s*·\s*(.+)$/i, toEn: (m) => `#${m[1]} · Medium · ${m[2]}` },
  { re: /^#(\d+)\s*·\s*Nâng cao\s*·\s*(.+)$/i, toEn: (m) => `#${m[1]} · Hard · ${m[2]}` },
  { re: /^Thẻ\s*(\d+\s*\/\s*\d+)\s*·\s*(.+)$/i, toEn: (m) => `Card ${m[1]} · ${m[2].replace(/^Tự thêm$/i, 'Custom')}` },
  { re: /^Giọng Anh–Mỹ\s*·\s*(.+)$/i, toEn: (m) => `US Accent · ${m[1]}` },
  { re: /^Giọng Anh–Anh\s*·\s*(.+)$/i, toEn: (m) => `UK Accent · ${m[1]}` },
  { re: /^Hiển thị\s*(\d+)\s*từ\s*\((\d+)\s*nghĩa\)$/i, toEn: (m) => `Showing ${m[1]} words (${m[2]} senses)` },
  { re: /^Đã đồng bộ Cloud\s*(.*)$/i, toEn: (m) => `Cloud synced ${m[1].replace('vừa xong', 'just now')}`.trim() },
  { re: /^Đã lưu\s*(.*)$/i, toEn: (m) => (m[1] ? `Saved ${m[1].replace('vừa xong', 'just now')}` : 'Saved!') },
  { re: /^Tự động lưu\s*&\s*đồng bộ cho\s*(.+)$/i, toEn: (m) => `Auto-save & sync for ${m[1]}` },
  { re: /^Trang\s*(\d+)\s*→$/i, toEn: (m) => `Page ${m[1]} →` },
  { re: /^←\s*Trang\s*(\d+)$/i, toEn: (m) => `← Page ${m[1]}` },
  { re: /^Tr\.\s*(\d+)\s*·\s*Lý thuyết$/i, toEn: (m) => `P.${m[1]} · Theory` },
  { re: /^Tr\.\s*(\d+)\s*·\s*Bài tập$/i, toEn: (m) => `P.${m[1]} · Exercise` },
  { re: /^Đã sao lưu gần nhất:\s*(.+)$/i, toEn: (m) => `Last backup: ${m[1]}` },
  { re: /^Cập nhật thời gian thực từ Google API:\s*tìm thấy\s*(\d+)\s*model khả dụng\s*\((.+)\)\.?$/i, toEn: (m) => `Live Google API: ${m[1]} models available (${m[2]}).` },
  { re: /^Dự kiến xong:\s*([0-9/]+)\s*·\s*(.+)$/i, toEn: (m) => `Est. finish: ${m[1]} · ${m[2].replace('Vượt nhịp', 'Ahead').replace('Đúng nhịp', 'On track').replace('Cần tăng tốc', 'Speed up')}` },
  { re: /^Đã sao chép(.+)$/i, toEn: () => 'Copied to clipboard!' },
  { re: /^Chưa thu được giọng nói(.+)$/i, toEn: () => 'No voice detected — check Mic permission.' }
];

// Placeholder translations for search inputs & form fields
const PLACEHOLDER_MAP = new Map([
  ['🔎 Tìm chủ đề giao tiếp, từ vựng, tình huống (VD: siêu thị, thuê nhà, hiệu thuốc, email, họp, sân bay...)', '🔎 Search speaking topics, vocab, situations (e.g. supermarket, rent, pharmacy, email, meeting...)'],
  ['Tìm thành ngữ tiếng Anh hoặc nghĩa tiếng Việt (VD: piece of cake, dễ, công sở, tiền, thời gian...)', 'Search English idioms or meanings (e.g. piece of cake, easy, office, money, time...)'],
  ['🔎 Tìm từ tiếng Anh, nghĩa tiếng Việt...', '🔎 Search English words or meanings...'],
  ['Tên của bạn', 'Your display name'],
  ['Nhập mật khẩu hiện tại', 'Enter current password'],
  ['Dán Gemini API Key (AIza...) vào đây', 'Paste Gemini API Key (AIza...) here']
]);

// Elements that use EN main + subtle VI subtitle stack (ONLY nav tabs, brand tagline & main section headings)
const UI_CHROME_SELECTOR = [
  'header .hino-brand-tagline',
  '#desktop-nav-tabs > button',
  '#mobile-nav-tabs button',
  '#mobile-more-menu > summary',
  '#home-shortcuts-title',
  '#home-quests-title',
  '#home-path-title',
  '#home-progress-title',
  '#scenario-title',
  '#account-auth-title',
  '#settings-hub-modal h3',
  '.bu-panel .bu-summary h3'
].join(', ');

// Compact badges, pills, kickers, stat labels, forecasts, buttons & toolbar controls: clean single-line EN swap
const INLINE_SWAP_SELECTOR = [
  'header .home-season-name',
  'header #header-streak-val',
  'header #header-account-label',
  '.streak-fire > span:not(.streak-caret)',
  '.sday',
  '.home-week-lbl',
  '.home-week-head > span:first-child',
  '.home-week-head > strong',
  '.day-num-badge small',
  '.ticket-kicker > span:first-child',
  '.btn-launch.home-cta',
  '.btn-drill.hero-quick-btn',
  '.hdb-label',
  '#owl-bubble-text',
  '.bstat-tile > div > span:first-child',
  '.bstat-tile > div > strong',
  '.bstat-forecast',
  '.honor-title',
  '.honor-level-pill',
  '.honor-roadmap-btn > span:first-child',
  '.honor-rank-kicker',
  '.honor-meta > span:first-child',
  '.honor-max-pill',
  '.honor-roadmap-panel .pop-head strong',
  '.home-metric-text > span:first-child',
  '.home-settings > summary',
  '.home-settings-fields label',
  '.home-backup-row button',
  '.skill-quad-kicker',
  '.skill-quad-pill',
  '.quad-stat-pill',
  '.quad-title',
  '.quad-sub',
  '.quad-prog-head > span:first-child',
  '.quad-action',
  '.home-quests-kicker',
  '.vault-title',
  '.vault-preview-btn > span:first-child',
  '.home-chest-mini strong',
  '.home-chest-mini small',
  '.home-chest-mini > .badge',
  '.home-quest-task > div > span:first-child',
  '.ex-badge-hot',
  '.ex-badge',
  '.ex-title',
  '.ex-desc',
  '.ex-cta',
  '.hero-tag-hot',
  '.hero-tag-glass',
  '.skill-hero-title',
  '.skill-hero-desc',
  '.hero-cta-btn',
  '.hino-v58-rm-sub',
  '#jump-current-day-btn > span:first-child',
  '.hino-v58-ftab',
  '.hino-v58-zone-hd > span',
  '#margin-shuffle-btn',
  '#margin-toggle-btn',
  '.toolbar-row span',
  '#open-add-word-btn',
  '.segmented .seg-btn',
  '.comm-v95-cat-pill > span',
  '.comm-v95-done-pill',
  '.comm-v114-day-lbl',
  '.comm-v114-day-num.is-txt',
  '.comm-v95-level-hint',
  '.comm-v95-stat',
  '.comm-v95-cta > span',
  '.idiom-lvl-chip-v114 > span:not(.idiom-lvl-cnt)',
  '#idiom-review-toggle-btn > span:not(.idiom-rev-toggle-cnt)',
  '.idiom-stat-pill-v114 > span:not(.idiom-stat-sep)',
  '#idiom-cat-dropdown-toggle > span',
  '.idiom-cat-tray-v117 button > span',
  '.idiom-v98-lvl-pill',
  '.idiom-v98-done-tag',
  '.idiom-v98-btn > span:not([aria-hidden])',
  '.idiom-rev-ghost > span',
  '.idiom-rev-cta-white > span',
  '.idiom-v98-sec-kicker',
  '.idiom-v98-mini-btn',
  '.idiom-v98-tip-badge',
  '.idiom-rev-forget-btn',
  '.fc-voice-pill',
  '#fc-shuffle-btn',
  '#fc-counter-label',
  '.fc-stage-shortcuts',
  '.srs-grid button',
  '#fc-prev-btn',
  '#fc-next-btn',
  '#fc-edit-current-btn',
  '#fc-delete-current-btn',
  '#fc-reset-filter-btn',
  '.vocab-table th',
  '.pdf-step-lbl',
  '.pdf-nav-row button',
  '.capy-rp-kicker',
  '.scenario-header-actions button',
  '.scenario-filter-btn',
  '.capy-v84-lvl-pill',
  '.fc-ex-cat-tab',
  '.fc-ex-mode-btn',
  '.fc-ex-pill',
  '.fc-ex-hub-label',
  '.fc-ex-quick-pill',
  '.bu-panel .bu-audio-row button',
  '.bu-panel .bu-actions button',
  '.bu-panel .bu-stage-row label',
  '.bu-panel .bu-stage-row button',
  '.bu-panel .bu-summary button',
  '#settings-hub-modal label',
  '#settings-hub-modal button',
  '#settings-hub-modal .settings-model-sub-lbl',
  '#settings-hub-modal .settings-hub-hint',
  '#settings-hub-modal .settings-backup-banner',
  '.auth-mini-tab',
  '.auth-pro-actions button',
  '.auth-avatar-actions button',
  '.auth-kpi-lbl',
  '.auth-kpi-val',
  '.auth-pro-sync-note',
  '.auth-pro-meta-row .badge',
  '.auth-guide-reopen-btn strong',
  '.auth-guide-reopen-btn small',
  '.auth-pro-pass-box summary',
  '.auth-bs-chip > span',
  '.auth-coll-pill',
  '#toast',
  '.toast'
].join(', ');

// Containers whose interior learning content must NEVER be modified
const EXCLUDE_ANCESTOR_SELECTOR = [
  '.fc-stage',
  '.fc-card',
  '.flashcard-inner',
  '.pdf-canvas-box',
  '.bu-target-card',
  '.bu-diff-chips',
  '.bu-wrong-review',
  '.comm-chat-log',
  '.idiom-v98-phrase',
  '.idiom-v98-meaning',
  '.situation-card'
].join(', ');

let currentLang = 'vi';
let observer = null;
let rafPending = false;
let isApplying = false;

export function getUiLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
  } catch (__e) {
    globalThis.__hinoDiag?.('ui-i18n', __e);
  }
  return 'vi';
}

export function setUiLang(lang) {
  const next = lang === 'en' ? 'en' : 'vi';
  currentLang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch (__e) {
    globalThis.__hinoDiag?.('ui-i18n', __e);
  }
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.uiLang = next;
    updateLangButtonUi(next);
    applyUiLanguageNow(next);
  }
  return next;
}

export function toggleUiLang() {
  return setUiLang(currentLang === 'en' ? 'vi' : 'en');
}

/**
 * Pure translation lookup: returns { prefix, en, vi } or null if no UI match.
 */
export function translateUiPhrase(rawText) {
  const full = String(rawText || '').replace(/\s+/g, ' ').trim();
  if (!full) return null;

  // Separate leading emoji/symbol prefix if present (e.g. "⚡ Ôn nhanh 5p (10 câu)")
  const mPrefix = full.match(/^([\p{Emoji_Presentation}\p{Extended_Pictographic}✓✕←→▶⚠️⚙️🔑🤖💾📲⚡🔥🎲✍️🧠🎓📊🎧🎙️🏆🔗🔄👁️🗑️💡🙈🚀⏹️📜🌟📘🔎🏠💼🃏📋🇺🇸🇬🇧🆕🔢📷🚪📖🔐🎖️☁️🟡🎯📚💬✏️📥]+\s*)(.+)$/u);
  const prefix = mPrefix ? mPrefix[1] : '';
  const core = mPrefix ? mPrefix[2].trim() : full;

  if (UI_DICT.has(full)) {
    return { prefix: '', en: UI_DICT.get(full), vi: full };
  }
  if (UI_DICT.has(core)) {
    return { prefix, en: UI_DICT.get(core), vi: core };
  }
  for (const rule of DYNAMIC_RULES) {
    const mFull = full.match(rule.re);
    if (mFull) {
      return { prefix: '', en: rule.toEn(mFull), vi: full };
    }
    if (prefix) {
      const mCore = core.match(rule.re);
      if (mCore) {
        return { prefix, en: rule.toEn(mCore), vi: core };
      }
    }
  }
  return null;
}

function escapeI18nHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateLangButtonUi(lang) {
  const btn = document.getElementById('header-lang-btn');
  if (!btn) return;
  const code = btn.querySelector('.hino-lang-code');
  if (code) code.textContent = lang === 'en' ? 'EN' : 'VI';
  btn.classList.toggle('is-en', lang === 'en');
  btn.title = lang === 'en'
    ? 'English UI (with Vietnamese subtitles) · Click for Vietnamese'
    : 'Đổi ngôn ngữ giao diện sang Tiếng Anh (có phụ đề nhỏ Tiếng Việt)';
}

function isInsideTranslatedTree(el) {
  if (!el || el.nodeType !== 1) return true;
  if (el.classList.contains('ui-i18n-stack') || el.classList.contains('ui-en-main') || el.classList.contains('ui-vi-sub') || el.classList.contains('ui-i18n-ico')) {
    return true;
  }
  if (el.closest('.ui-i18n-stack, .ui-en-main, .ui-vi-sub, .ui-i18n-ico')) return true;
  if (el.parentElement && el.parentElement.closest('[data-i18n-applied="en"]')) return true;
  return false;
}

function applyHomeHeroTitle(lang) {
  const h1 = document.getElementById('home-title');
  if (!h1) return;
  if (lang === 'vi') {
    if (h1.dataset.i18nOrigHtml !== undefined) {
      h1.innerHTML = h1.dataset.i18nOrigHtml;
      delete h1.dataset.i18nOrigHtml;
      delete h1.dataset.i18nApplied;
    }
    return;
  }
  if (h1.dataset.i18nApplied === 'en') return;
  h1.dataset.i18nOrigHtml = h1.innerHTML;
  h1.dataset.i18nApplied = 'en';
  h1.innerHTML = `Learn English<br><span class="hero-title-accent">every day.</span><span class="ui-vi-sub hero-title-vi-sub">Học tiếng Anh mỗi ngày.</span>`;
}

function applyToElement(el, lang, mode = 'stack') {
  if (!el || el.id === 'header-lang-btn' || el.closest('#header-lang-btn')) return;
  if (el.closest(EXCLUDE_ANCESTOR_SELECTOR)) return;

  if (lang === 'vi') {
    if (el.dataset.i18nOrigHtml !== undefined) {
      el.innerHTML = el.dataset.i18nOrigHtml;
      delete el.dataset.i18nOrigHtml;
      delete el.dataset.i18nApplied;
      delete el.dataset.i18nEnText;
      el.classList.remove('has-ui-vi-sub');
    }
    return;
  }

  // CRITICAL GUARD: never re-translate inside a translated wrapper; allow re-translating if app dynamically overwrote textContent back to Vietnamese!
  if (isInsideTranslatedTree(el)) return;
  if (el.dataset.i18nApplied === 'en') {
    if (mode === 'stack' && el.querySelector('.ui-vi-sub')) return;
    if (mode === 'inline' && el.dataset.i18nEnText && (el.textContent || '').replace(/\s+/g, ' ').trim() === el.dataset.i18nEnText) return;
  }

  // Preserve leading icon elements (<i>, <svg>, <img>) if present inside buttons/nav items
  const leadingIcons = [];
  const trailingIcons = [];
  const textParts = [];
  let seenText = false;
  for (const node of Array.from(el.childNodes)) {
    if (node.nodeType === 1) {
      const tag = node.tagName;
      if (tag === 'I' || tag === 'SVG' || tag === 'IMG') {
        if (seenText) trailingIcons.push(node.outerHTML);
        else leadingIcons.push(node.outerHTML);
      } else if (!node.classList.contains('ui-vi-sub')) {
        const txt = (node.textContent || '').trim();
        if (txt) {
          seenText = true;
          textParts.push(txt);
        }
      }
    } else if (node.nodeType === 3) {
      const txt = (node.nodeValue || '').trim();
      if (txt) {
        seenText = true;
        textParts.push(txt);
      }
    }
  }

  const rawText = textParts.join(' ').replace(/\s+/g, ' ').trim();
  const translated = translateUiPhrase(rawText);
  if (!translated) return;

  if (el.dataset.i18nOrigHtml === undefined) {
    el.dataset.i18nOrigHtml = el.innerHTML;
  }
  el.dataset.i18nApplied = 'en';

  const leadHtml = leadingIcons.length ? `<span class="ui-i18n-ico">${leadingIcons.join('')}</span>` : '';
  const trailHtml = trailingIcons.length ? `<span class="ui-i18n-ico">${trailingIcons.join('')}</span>` : '';

  if (mode === 'inline') {
    const enOut = translated.prefix + translated.en;
    el.dataset.i18nEnText = enOut.replace(/\s+/g, ' ').trim();
    el.innerHTML = `${leadHtml}${escapeI18nHtml(enOut)}${trailHtml}`;
    return;
  }

  el.classList.add('has-ui-vi-sub');
  el.innerHTML = `${leadHtml}<span class="ui-i18n-stack"><span class="ui-en-main">${escapeI18nHtml(translated.prefix + translated.en)}</span><span class="ui-vi-sub">${escapeI18nHtml(translated.vi)}</span></span>${trailHtml}`;
}

function applySelectOptionsAndPlaceholders(lang) {
  // 1. <select> <option> elements
  const options = document.querySelectorAll('select option');
  for (const opt of options) {
    if (lang === 'vi') {
      if (opt.dataset.i18nOrigText !== undefined) {
        opt.textContent = opt.dataset.i18nOrigText;
        delete opt.dataset.i18nOrigText;
        delete opt.dataset.i18nApplied;
      }
      continue;
    }
    if (opt.dataset.i18nApplied === 'en') continue;
    const raw = (opt.textContent || '').trim();
    const tr = translateUiPhrase(raw);
    if (!tr) continue;
    opt.dataset.i18nOrigText = opt.textContent;
    opt.dataset.i18nApplied = 'en';
    opt.textContent = tr.prefix + tr.en;
  }

  // 2. <input> / <textarea> placeholders
  const inputs = document.querySelectorAll('input[placeholder], textarea[placeholder]');
  for (const inp of inputs) {
    if (lang === 'vi') {
      if (inp.dataset.i18nOrigPlaceholder !== undefined) {
        inp.placeholder = inp.dataset.i18nOrigPlaceholder;
        delete inp.dataset.i18nOrigPlaceholder;
      }
      continue;
    }
    if (inp.dataset.i18nOrigPlaceholder !== undefined) continue;
    const ph = (inp.placeholder || '').trim();
    const enPh = PLACEHOLDER_MAP.get(ph);
    if (enPh) {
      inp.dataset.i18nOrigPlaceholder = inp.placeholder;
      inp.placeholder = enPh;
    }
  }
}

export function applyUiLanguageNow(lang = currentLang) {
  if (typeof document === 'undefined' || isApplying) return;
  isApplying = true;
  try {
    applyHomeHeroTitle(lang);

    if (lang === 'vi') {
      // Restore ALL previously translated elements cleanly
      const allApplied = document.querySelectorAll('[data-i18n-orig-html]');
      for (const el of allApplied) {
        applyToElement(el, 'vi');
      }
    } else {
      const stackNodes = document.querySelectorAll(UI_CHROME_SELECTOR);
      for (const el of stackNodes) {
        applyToElement(el, 'en', 'stack');
      }
      const inlineNodes = document.querySelectorAll(INLINE_SWAP_SELECTOR);
      for (const el of inlineNodes) {
        applyToElement(el, 'en', 'inline');
      }
    }

    applySelectOptionsAndPlaceholders(lang);
  } catch (__e) {
    globalThis.__hinoDiag?.('ui-i18n-apply', __e);
  } finally {
    // Discard mutations caused by our own DOM updates so MutationObserver never loops!
    if (observer && typeof observer.takeRecords === 'function') {
      observer.takeRecords();
    }
    isApplying = false;
  }
}

function scheduleApply() {
  if (currentLang !== 'en' || rafPending || isApplying) return;
  rafPending = true;
  requestAnimationFrame(() => {
    rafPending = false;
    applyUiLanguageNow(currentLang);
  });
}

export function initUiI18n() {
  if (typeof document === 'undefined') return;
  currentLang = getUiLang();
  document.documentElement.dataset.uiLang = currentLang;
  updateLangButtonUi(currentLang);

  const btn = document.getElementById('header-lang-btn');
  if (btn && !btn.dataset.i18nBound) {
    btn.dataset.i18nBound = '1';
    btn.addEventListener('click', () => toggleUiLang());
  }

  if (currentLang === 'en') {
    applyUiLanguageNow('en');
  }

  if (!observer && typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(() => {
      if (currentLang === 'en' && !isApplying) scheduleApply();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
}
