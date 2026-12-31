## v238 (2026-12-31)
- **Thi thử Mini B1 — Hết tràn viền, lột xác giao diện phòng thi & bật đủ phím tắt (`css/exercises-mobile.css`, `js/modules/exercises-ui.js`, `js/app.js`)**:
  - Sửa lỗi `.bu-panel` bị tràn viền phải do `width: 100%` cộng `margin-inline` của `.fc-ex-card` → đổi sang `width: auto; max-width: 100%; box-sizing: border-box; overflow: hidden;`.
  - Lột xác giao diện phòng thi Mini B1 (cả Sáng/Tối & Mobile): thêm thanh HUD chuyên nghiệp, thanh tiến độ gradient, **bản đồ câu hỏi 1 → 15 bấm nhảy trực tiếp**, thẻ câu hỏi có viền nhấn, đáp án thẻ **A / B / C / D** có tick chọn nổi bật, màn hình chọn chặng và bảng kết quả có thanh tiến độ từng kỹ năng.
  - Bổ sung đầy đủ phím tắt trong Thi thử B1: **`Enter`** sang câu tiếp / nộp bài ở câu cuối, **`←` / `→`** lùi / tiến câu, và **`1–4` / `A–D`** chọn nhanh đáp án.

## v237 (2026-12-31)
- **Giọng đọc AI (TTS) lưu vĩnh viễn & ưu tiên tuyệt đối (`js/sound-fx.js`, `js/living-world.js`)**:
  - Xóa 2 tên model ảo `gemini-3.8-flash-lite-tts` / `gemini-3.8-flash-tts` và bỏ lời gọi `saveTtsModel()` ghi đè lúc tải trang — chấm dứt lỗi tự gọi lại API ngầm đốt hạn mức 429 trên chính các từ đã lưu trong IndexedDB.
  - Danh sách dự phòng dùng đúng model thật theo thứ tự ưu tiên cao nhất (`gemini-2.5-flash-preview-tts` → `gemini-2.5-pro-preview-tts` có hạn mức riêng), đồng thời tự động cập nhật model TTS mới hơn trực tiếp từ Google `/v1beta/models`.
  - Lưu vĩnh viễn clip AI trong IndexedDB + chuẩn hóa key (tương thích ngược key cũ) + bổ sung dự phòng phát WAV qua `<audio>` nếu WebAudio gặp lỗi và chặn đóng `AudioContext` giữa chừng — đảm bảo từ đã đọc bằng giọng AI **vĩnh viễn không bao giờ nhảy về giọng hệ thống**.
  - Hợp nhất `js/living-world.js` và `js/app.js` dùng chung 1 phiên bản `sound-fx.js?v=fix-237`, tăng timeout gọi AI TTS lên `12s`.

# HiNo English — Lịch sử phiên bản (CHANGELOG)

## v236 (2026-12-31)
- **Sửa triệt để lỗi xóa từ vựng nhưng bị đồng bộ cloud hồi sinh lại (`js/cloud-auth.js`, `js/app.js`)**:
  - `mergeProgressSnapshots` giờ tôn trọng tuyệt đối `deletedVocabIds` trước khi hợp nhất `customVocab` (không còn gán ID mới làm sống lại từ đã xóa).
  - Đồng bộ ngay lên Firestore (`commitActiveAccountNow`) ngay lúc bấm xóa từ.
- **Sửa lỗi AI tra từ hay rơi sang từ điển dự phòng & bộ đếm "Tra từ & Mẹo nhớ AI" luôn đứng ở 100% (`js/ai-coach.js`, `js/modules/ai-quota-hud.js`, `js/modules/vocab-ui.js`)**:
  - Đưa nhận diện prompt tra từ (`"senses"`, `nghĩa cốt lõi`, `exampleVi`, `IPA`) lên trước nhánh `essay` (trước đó chữ `"Bản dịch tiếng Việt"` trong prompt tra từ bị tính nhầm sang mục Dịch câu).
  - Cho phép `suggestVocabMemoryTip` tự động đảo qua các model Flash dự phòng (`fastLane: false`, `timeoutMs: 13000`) và hiển thị rõ lý do ngắn gọn nếu phải dùng từ điển dự phòng.

## v235 (2026-12-31)
- **Sửa lỗi Thi thử B1 không tạo được đề & bổ sung màn hình chờ đồng nhất với Đề thi AI Live (`js/big-update-modes.js`, `js/modules/exercises-ui.js`, `js/app.js`, `css/styles.css`)**:
  - Sửa `buildMiniB1Exam` và `buildListeningSpeakingPool` đọc đúng trường `card.meaning` (bên cạnh `card.vi`) thay vì lọc rỗng khiến bấm `🚀 Bắt đầu thi (15:00)` bị treo.
  - Bổ sung màn hình chờ `.ai-exam-loading` mượt không đơ UI cho Thi thử B1 và chỉnh nền tối chuẩn Dark Mode cho `.ai-exam-loading`.
- **Tăng tốc tạo Đề thi AI (Live) IELTS/TOEIC (`js/ai-coach.js`)**:
  - Chuyển `generateLiveIeltsToeicExam` sang `taskTier: 'fast'`, `thinkingBudget: 0`, `maxOutputTokens: 1600`, `timeoutMs: 12000` để rút thời gian sinh đề từ 20–40 giây xuống ~2–5 giây.

## v234 (2026-12-31)
- **Sửa lỗi ô nhập bị phình cao 220px và nút "Câu tiếp theo" đè lên phần đáp án khi thu nhỏ tab (`css/exercises-mobile.css`)**:
  - Đặt `flex: 0 0 auto; height: auto;` cho `.fc-ex-fill-row .input-field` / `#fc-ex-input` khi chuyển sang bố cục dọc (`flex-direction: column`) trên màn hình hẹp.
  - Chuyển `.fc-ex-actions` và `.fc-sc-actions` từ `position: sticky` sang `position: static` để nút `Câu tiếp theo →` nằm ngay bên dưới khung đáp án, không bao giờ che khuất câu ví dụ.

## v233 (2026-12-31)
- **Đồng bộ bộ đếm Giọng đọc AI (TTS) & lỗi 429 với Tiến độ học thông minh (`js/sound-fx.js`, `js/modules/ai-quota-hud.js`)**:
  - Gỡ hook đặt nhầm trong `syncRealtimeTtsModels`, gắn đúng bộ đếm cho cả lượt đọc TTS thành công lẫn mã giới hạn `429` từ Google.
  - Đồng bộ mốc tự làm mới 100% theo `00:00 America/Los_Angeles` (**15:00 giờ Việt Nam**) khớp với máy chủ Google; hiển thị ngay mức giảm % khi TTS hoặc tính năng AI bị giới hạn tạm thời.

## v232 (2026-12-31)
- **Sửa lỗi chữ tối bị chìm trong Dark Mode ở mục Ôn thuộc từ 10× (`css/styles.css`)**:
  - Đặt màu sáng tương phản cao (`#f8fafc` / `#cbd5e1`) cho `.fc-drill-prompt-main`, `.fc-drill-ipa`, `.fc-drill-progress-meta`, `.fc-drill-input` và các trạng thái đúng/sai trên nền tối.

## v231 (2026-12-30)
- **Tắt toast thông báo nổi khi trả lời sai (`js/modules/vocab-ui.js`)**: bỏ thông báo nổi `trả lời sai → Đưa về lại cả 2 bên...` trong `resetWordBothSidesOnWrong` để không che khuất thanh công cụ phía trên (logic reset cả 2 bên vẫn giữ nguyên).

## v230 (2026-12-30)
- **Cảnh báo màu vàng cho từ đúng/sát nghĩa nhưng chưa đúng từ cần ôn (`js/modules/vocab-drill-ui.js`, `js/modules/exercises-ui.js`, `css/styles.css`)**:
  - Áp dụng cho biến thể số ít/số nhiều, Anh–Mỹ (`crossroad` ↔ `crossroads`, `colour` ↔ `color`) và nhóm đồng nghĩa sát nghĩa chặt (`crossroad` ↔ `intersection` / `junction`, đồng nghĩa cùng nghĩa Việt trong kho từ vựng).
  - Ô nhập và khung phản hồi chuyển màu **vàng**, hiển thị rõ từ cần học; lùi tiến độ đúng lại **1 bước** (không reset về 0, không đụng bên kia).
  - Với từ đã ở mục **Đã thuộc**: vẫn hiện màu vàng và tăng đếm cảnh báo theo số lần quy định (`MASTERED_MAX_ALLOWED_WRONGS = 3`); vượt quá giới hạn buộc trả về cả 2 bên về lại `0/10` & `0/5`.
- **Bổ sung đầy đủ Từ loại & Câu ví dụ sát nghĩa trong khung đáp án Ôn thuộc từ**:
  - Hiện badge từ loại + câu ví dụ tiếng Anh (kèm nút nghe 🔊 & nghĩa tiếng Việt); tự động hiển thị đầy đủ 2+ câu ví dụ khi từ có 2+ nghĩa.

## v229 (2026-12-30)
- **Sửa lỗi không tắt được bảng Tiến độ học thông minh (`js/modules/ai-quota-hud.js`)**:
  - Xóa dòng `if (expanded)` thừa trước `renderHud()` khiến bấm nút `✕` hoặc icon Capy chỉ mở mà không đóng lại được.
  - Bổ sung đóng nhanh khi bấm ra vùng ngoài bảng hoặc nhấn phím `Esc`; nâng cache-busting `ai-quota-hud.js?v=fix-229`.

## v228 (2026-12-30)
- **Ôn thuộc từ (10×) gọn & mượt hơn (`js/modules/vocab-drill-ui.js`, `css/styles.css`)**:
  - Bỏ khối banner đầu `.fc-drill-head` (nhãn quy tắc + 4 nút chọn chế độ thừa), giữ gọn tổng tiến độ `Đã đạt 10×` trên dòng thanh tiến độ.
  - Bổ sung `.fc-drill-stage` (`padding-bottom: 42vh` trên desktop, `120px` trên mobile) để trang kéo lên mượt giống hệt tab Bài tập và Từ vựng.
- **Sửa lỗi phím Enter khi đang gõ từ (`js/app.js`)**:
  - Đưa bộ bắt phím `Enter` của `#fc-drill-input` lên trước nhánh `if (isTyping) return;` để bấm Enter gửi đáp án ngay khi đang gõ và bấm Enter tiếp để qua câu sau; hỗ trợ phím `1–4` cho câu chọn nghĩa.
- **Tắt khung thoại tự động của Capy tiến độ học thông minh (`js/modules/ai-quota-hud.js`, `css/styles.css`)**:
  - Bỏ hoàn toàn bong bóng thoại và bộ đếm 10 giây; giữ nguyên icon tròn Capy đội mũ robot + vòng % + bấm mở chi tiết từng mục.

## v224 — Vá dứt điểm 10 biến `var` trong `settings-ui.js` & gộp đủ bản vá v223 (30/12/2026)
- **Vá triệt để 10 biến khai báo `var`** (`compactHeaderRaf`, `compactHeaderActive`, `compactHeaderLockUntil`, `lastCloudFocusPullAt`, `cloudPullTimerId`, `LAST_BACKUP_KEY`, `SEVEN_DAYS_MS`, `deferredPwaPrompt`, `cachedGeminiModelCatalog`, `GEMINI_TIER_ORDER`): đưa đủ cả 10 biến vào cầu nối `__hinoAppCtx` và sửa 21 dòng trong `js/modules/settings-ui.js`, dứt điểm 100% lỗi `compactHeaderRaf is not defined` và `lastCloudFocusPullAt is not defined` trên Console.
- **Bao gồm trọn bộ bản vá v223**: sửa đủ 9 lỗi spread thiếu `ctx.` (`...ctx.INITIAL_VOCAB`, `...ctx.state.*`, `...ctx.COLLECTIBLE_STICKERS`), tối ưu `renderNav()` / `applyTheme()` / `updateSoundBtn()` không vẽ lại DOM thừa và tối ưu `renderFlashcards()`.


## v223 — Vá nóng lỗi kẹt chuyển tab Từ vựng & tối ưu phản hồi tức thì (30/12/2026)
- **Vá triệt để 9 lỗi toán tử spread (`...`) thiếu `ctx.`**: Sửa 7 vị trí trong `js/modules/vocab-ui.js` (`...ctx.INITIAL_VOCAB`, `...ctx.state.customVocab`, `...ctx.state.vocabOverrides`, `...ctx.ui.fcOrderIds`) và 2 vị trí trong `js/modules/home-book-ui.js` (`...ctx.COLLECTIBLE_STICKERS`) — nguyên nhân trực tiếp gây lỗi `ReferenceError` khi bấm sang tab **Từ vựng** làm nội dung kẹt ở tab cũ và 2 nút icon header bị trắng.
- **Tối ưu chuyển tab mượt tức thì & hết nháy trống icon**: `renderNav()`, `applyTheme()` và `updateSoundBtn()` trong `js/app.js` chỉ cập nhật class `.active` tại chỗ, không phá hủy/tạo lại DOM thanh điều hướng và nút loa/giao diện trên mỗi lần bấm; `renderFlashcards()` bỏ 2 lượt quét trùng `getAllVocab()` / `expandVocabToSenseItems()`.


## v222 — Tách 5 Module UI, CSS @layer Dọn 99,5% !important & Khớp firestore.rules `hino_users` (30/12/2026)
- **Tách 5 màn hình UI lớn khỏi `js/app.js`**: Rút 155 hàm UI (~6.927 dòng, giảm 52,1% kích thước `js/app.js` từ 13.298 xuống 6.371 dòng) sang 5 module ES độc lập với cầu nối context sống (`__hinoAppCtx`), giữ 100% nguyên vẹn giao diện & trải nghiệm học:
  - `js/modules/comm-ui.js` (20 hàm — Giao tiếp, Tình huống, AI Coach, Luxury Icons)
  - `js/modules/vocab-ui.js` (63 hàm — Từ vựng, Idioms 100, Flashcard, Bảng từ, Sổ lỗi)
  - `js/modules/exercises-ui.js` (27 hàm — Bài tập Từ vựng, Đề thi AI 2 phút, Big Update Modes)
  - `js/modules/settings-ui.js` (26 hàm — Cài đặt & Sao lưu, Modal Tài khoản, Onboarding, Chuỗi Streak)
  - `js/modules/home-book-ui.js` (19 hàm — Lộ trình ngày, Nhiệm vụ, Bản đồ 360, Smart Book Studio)
- **Chuẩn hóa CSS Cascade Layers (`@layer`)**: Chuyển toàn bộ `css/styles.css` (`@layer base`), `css/home.css` (`@layer components`), `css/exercises-mobile.css` (`@layer mobile`) và toàn bộ Dark Mode sang `@layer dark`; hạ tổng số lệnh `!important` từ **4.985 xuống còn 25** (giảm **99,5%**, chỉ giữ lại các quy tắc `.hidden` và `[style*=...]` ghi đè inline-style); giảm dung lượng CSS gốc thêm **102,1 KB** (710,2 KB → 605,6 KB) và lọc bỏ các khối CSS trùng lặp nguyên bản.
- **Khớp 100% `firestore.rules` với `js/cloud-auth.js`**: Sửa collection trong `firestore.rules` từ `users` sang đúng collection thực tế `hino_users/{userId}`, chặn cả `aiConfig.geminiApiKey` lẫn `progress.aiConfig.geminiApiKey`, đồng thời thêm lớp lọc phòng thủ trong `js/cloud-auth.js` trước khi `setDoc` để không bao giờ đẩy API Key lên Cloud.
- **Hoàn thiện PWA Offline & CI/CD**: Cập nhật 5 module UI mới vào `APP_SHELL` trong `sw.js` (tổng 53 tệp cache offline), đồng bộ toàn bộ mã phiên bản sang `fix-222` / `v222`.

Tệp tổng hợp toàn bộ lịch sử cập nhật từ các bản vá trước đây (đã dọn gọn hơn 150 tệp `HUONG_DAN_V*.txt` rời).

## v219 (30/12/2026) — Tái cấu trúc AI 3 giờ, Bảo mật Cloud Key, CI/CD & Dọn nợ kỹ thuật

- **AI Priority Router 4 tầng (ổn định >= 3 giờ học liên tục)**: Tách `light` (`flash-lite -> 2.0-flash -> 2.5-flash`), `balanced` (`flash-lite -> 2.5-flash -> 2.0-flash`), `deep` (`2.5-flash -> 2.5-pro -> 2.0-flash -> flash-lite`), `audio_tts` (RAM/IndexedDB 0ms -> `2.5-flash-preview-tts`); thêm chống gọi trùng in-flight, bộ điều tiết RPM 850ms và cache 500 từ.

- **Bảo mật Cloud Key**: Ngừng lưu `geminiApiKey` dạng văn bản thuần lên Firestore (tự dọn key cũ khỏi Cloud khi đồng bộ), kèm tệp `firestore.rules` khóa quyền đọc/ghi.

- **Offline PWA & Pin Mobile**: Bổ sung 5 module JS tĩnh + 6 module mới vào `APP_SHELL` trong `sw.js`; tạm dừng các `setInterval` nền khi `document.hidden === true`.

- **Kiến trúc & Sự kiện**: Gộp 15 `document.addEventListener('click')` thành 1 bộ định tuyến duy nhất (`js/modules/event-router.js`); tách 6 module dưới `js/modules/`; thêm telemetry bắt lỗi iOS/Android (`js/modules/telemetry.js`).

- **CI/CD & Proxy mở rộng**: Thêm `.github/workflows/deploy.yml`, `scripts/verify-and-build.mjs`, `package.json` (`esbuild` tự nén + tự gắn hash cache) và Cloudflare Worker proxy (`workers/gemini-proxy.js`).

- **Dọn rác & CSS**: Xóa 10 ảnh PNG trùng WebP (giảm 5,66 MB), thêm Design Tokens chuẩn hóa tại `css/styles.css` và khử các khối CSS trùng lặp.

- **HUONG_DAN_V218**: HINO ENGLISH — BAN VA V218 (FIX TRIET DE GOI GEMINI AI KHONG LEN) — 1. Da sua 6 nguyen nhan goc re khien goi Gemini AI (goi y tu vung, cham bai, hoi thoai, de thi) bi loi / treo:

- **HUONG_DAN_V216**: HINO ENGLISH — BAN VA V216 (CHI GOI AI KHI BAM NUT GOI Y — TIET KIEM QUOTA TOI DA) — 1. Tat tu dong goi AI khi dang go chu trong "Them tu vung moi" & "Bat tu PDF" (js/app.js):

- **HUONG_DAN_V215**: HINO ENGLISH — BAN VA V215 (NHAP NGHIA TIENG VIET -> TU NHAY TU TIENG ANH & CHIA COT DONG NGHIA) — 1. Tra nguoc Nghia tieng Viet -> Tu tieng Anh trong "Them tu vung moi" (js/ai-coa

- **HUONG_DAN_V214**: HINO ENGLISH — BAN VA V214 (TIET KIEM TOI DA QUOTA GIONG AI + GOP DU V212-V213) — 1. Khong tu dong doc cau tra loi & tat prefetch ngam (js/app.js):

- **HUONG_DAN_V213**: HINO ENGLISH — BAN VA V213 (GOP DAY DU V212 + TAT TU CHUYEN CAU BAI TAP) — 1. Tat hoan toan tu dong chuyen cau trong Bai tap (js/app.js):

- **HUONG_DAN_V212**: HINO ENGLISH — BAN VA V212 (GOP CHUNG DAY DU 4 LOI TRIET DE) — 1. Sua triet de tieng re re khi trang web o trang thai tinh (js/sound-fx.js):

- **HUONG_DAN_V211**: HINO ENGLISH - BAN VA UI v211 (14 FILES) — ==================================================

- **HUONG_DAN_V210**: HINO ENGLISH - BAN VA UI v210 (14 FILES) — ==================================================

- **HUONG_DAN_V209**: HINO ENGLISH - BAN VA UI v209 (14 FILES) — ==================================================

- **HUONG_DAN_V208**: HINO ENGLISH - BAN VA UI v208 (14 FILES) — ==================================================

- **HUONG_DAN_V207**: HINO ENGLISH - BAN VA UI v207 (14 FILES) — ==================================================

- **HUONG_DAN_V206**: HINO ENGLISH - BAN VA UI v206 (14 FILES) — ==================================================

- **HUONG_DAN_V205**: HINO ENGLISH - BAN VA UI v205 (13 FILES) — ==================================================

- **HUONG_DAN_V204**: HINO ENGLISH - BAN VA UI v204 (13 FILES) — ==================================================

- **HUONG_DAN_V203**: HUONG DAN CAP NHAT HINO ENGLISH V203 (CHI 13 FILE THAY DOI) — 1. Giai nen file fix-ui-v203-only.zip.

- **HUONG_DAN_V202**: HUONG DAN CAP NHAT HINO ENGLISH V202 (CHI 13 FILE THAY DOI) — 1. Giai nen file fix-ui-v202-only.zip.

- **HUONG_DAN_V201**: HUONG DAN CAP NHAT HINO ENGLISH V201 (CHI 12 FILE THAY DOI) — 1. Giai nen file fix-ui-v201-only.zip.

- **HUONG_DAN_V200**: HUONG DAN CAP NHAT HINO ENGLISH V200 (CHI 12 FILE THAY DOI) — 1. Giai nen file fix-ui-v200-only.zip.

- **HUONG_DAN_V199**: HUONG DAN CAP NHAT HINO ENGLISH V199 (CHI 12 FILE THAY DOI) — 1. Giai nen file fix-ui-v199-only.zip.

- **HUONG_DAN_V198**: HUONG DAN CAP NHAT HINO ENGLISH V198 (CHI 12 FILE THAY DOI) — 1. Giai nen file fix-ui-v198-only.zip.

- **HUONG_DAN_V197**: HINO ENGLISH — BAN VA V197 (12 FILE GON NHE) — 1. Dao chieu hieu ung RGB chay tu trai sang phai va khep vong mau 0%->100% (background-size: 200% 100%) de het han vet cat noi mau tr

- **HUONG_DAN_V196**: HINO ENGLISH — BAN VA V196 (12 FILE GON NHE) — 1. Sua dut diem goc vuong thua loi ra o goc bo tron Banner Hero (overflow: hidden + border-radius: inherit).

- **HUONG_DAN_V195**: HINO ENGLISH — BAN VA V195 (12 FILE GON NHE) — 1. Can lai tham my Banner Hero: padding 20px-26px thoang 4 phia (het dinh mep tren), chu "Hoc tieng Anh" dam sac net (#0f172a), xoa s

- **HUONG_DAN_V194**: HINO ENGLISH — BAN VA V194 (12 FILE GON NHE) — 1. Sua dut diem loi thanh nav pill de len chu HiNo English tren Header 1 hang (khoa min-width: max-content cho #brand-home-btn & widt

- **HUONG_DAN_V193**: HINO ENGLISH — BAN VA V193 (12 FILE GON NHE) — 1. Ban do 360 mac dinh zoom can canh 1.55x can giua vao chang dang hoc (giong dung goc nhin mau), keo 360 muot va van thu nho toan ca

- **HUONG_DAN_V192**: HINO ENGLISH — BAN VA V192 (12 FILE GON NHE) — 1. Phong to Capybara/Avatar linh vat len 164x164 px sac net, co dinh khong giat, khong cat dau.

- **HUONG_DAN_V191**: HINO ENGLISH — BAN VA V191 (12 FILE GON NHE) — 1. Header 1 hang kinh mo dong nhat 100% theo mau (Logo Capybara + HiNo English + BIG UPDATE | Thanh 7 tab vien trang bo tron co chu t

- **HUONG_DAN_V190**: HINO ENGLISH — BAN VA V190 (ONLY 12 CHANGED FILES) — 1. H1: Sua keo tha Ban do 360 bang Pointer Events, khung chuan 16:9, zoom theo tam, khong cat mep C6.

- **HUONG_DAN_V189**: HINO ENGLISH — BAN VA V189 (SUA TRIET DE H1 -> H5 + BAN DO 4 VUNG DAT MOI + CHONG GIAT AVATAR) — ===================================================================================

- **HUONG_DAN_V188**: HINO ENGLISH — BIG UPDATE V188 (TRANG CHU 3D + TU VUNG + BAI TAP 4 MUC CAN DOI) — ================================================================================

- **HUONG_DAN_V187**: HINO ENGLISH — BAN VA V187 (CHON LOC: TRANG CHU + TU VUNG + BAI TAP) — =====================================================================

- **HUONG_DAN_V186**: HINO ENGLISH — BIG UPDATE V186 (HOAN CHINH: 3 CUM + PHAN LOAI BAI TAP + ANH/VIET + DONG BO CLOUD DA THIET BI) — ====================================================================

- **HUONG_DAN_V185**: HINO ENGLISH — BIG UPDATE V185 (TRON BO 3 CUM + PHAN LOAI BAI TAP 3 NHOM + ANH/VIET + TINH GON UI) — ===============================================================================

- **HUONG_DAN_V184**: HINO ENGLISH — BIG UPDATE V184 (3 CUM NANG CAP + DOI NGON NGU ANH-VIET + TINH GON UI CAI DAT & HO SO) — ============================================================================

- **HUONG_DAN_V183**: HINO ENGLISH — BAN VA V183 (NEN TANG BIG UPDATE: NEN 100% ANH SANG WEBP + CHUAN HOA Z-INDEX) — =====================================================================================

- **HUONG_DAN_V182**: HINO ENGLISH — BAN VA V182 (DAU NOI LOG CHUAN DOAN + CHUAN HOA LINK /hinoenglish/) — ===================================================================================

- **HUONG_DAN_V181**: HUONG DAN CAP NHAT HINO ENGLISH — BAN VA V181 (?v=fix-181 / hino-english-pwa-v181) — ====================================================================================

- **HUONG_DAN_V180**: HUONG DAN CAP NHAT HINO ENGLISH — BAN VA V180 (?v=fix-180 / hino-english-pwa-v180) — ====================================================================================

- **HUONG_DAN_V179**: HUONG DAN CAP NHAT HINO ENGLISH — BAN VA V179 (?v=fix-179 / hino-english-pwa-v179) — ====================================================================================

- **HUONG_DAN_V178**: HUONG DAN CAP NHAT HINO ENGLISH — BAN VA V178 (?v=fix-178 / hino-english-pwa-v178) — ====================================================================================


*(Còn 110 bản vá cũ hơn đã được lưu trữ gọn.)*
