// Destination B1 Quest — 65 Core Vocabulary Items & Seeded Error Notebook

export const VOCAB_BATCHES = [
  { id: 'all', label: 'Tất cả (65+ từ)' },
  { id: '1', label: 'Lô 1 (#1–12: fence → mental)' },
  { id: '2', label: 'Lô 2 (#13–25: qualification → concentration)' },
  { id: '3', label: 'Lô 3 (#26–38: succeed → reach)' },
  { id: '4', label: 'Lô 4 (#39–51: instruct → article)' },
  { id: '5', label: 'Lô 5 (#52–65: subtract → ask)' },
  { id: 'fixed', label: '3 thẻ đã sửa lỗi Quizlet' },
  { id: 'custom', label: 'Từ bạn tự thêm' }
];

export const INITIAL_VOCAB = [
  // LÔ 1 (#1 - #12)
  {
    id: 1, batch: 1, unit: 'Review U1–9', word: 'fence', pos: 'n', ipa: '/fens/',
    meaning: 'hàng rào, lá chắn',
    example: 'They painted the wooden fence around the garden white.',
    exampleVi: 'Họ đã sơn trắng hàng rào gỗ quanh khu vườn.',
    tip: "Danh từ đếm được; cũng gặp trong thành ngữ 'sit on the fence' (lưỡng lự)."
  },
  {
    id: 2, batch: 1, unit: 'Review U1–9', word: 'afford to', pos: 'v', ipa: '/əˈfɔːd tuː/',
    meaning: 'có đủ khả năng, điều kiện (làm gì)',
    example: 'We cannot afford to buy a new car this year.',
    exampleVi: 'Năm nay chúng tôi không đủ khả năng mua xe hơi mới.',
    tip: 'Thường đi với can/could/be able to + afford + to V hoặc N.'
  },
  {
    id: 3, batch: 1, unit: 'Unit 3', word: 'feel like', pos: 'phr', ipa: '/fiːl laɪk/',
    meaning: 'cảm thấy thích, muốn làm gì',
    example: 'I really feel like eating some hot pho tonight.',
    exampleVi: 'Tối nay tôi thực sự muốn ăn một bát phở nóng.',
    tip: 'Bắt buộc dùng feel like + V-ing / N (KHÔNG dùng to V).'
  },
  {
    id: 4, batch: 1, unit: 'Unit 5', word: 'by the time', pos: 'conj', ipa: '/baɪ ðə taɪm/',
    meaning: 'vào lúc, trước khi',
    example: 'By the time we arrived at the cinema, the film had already started.',
    exampleVi: 'Vào lúc chúng tôi tới rạp chiếu phim thì bộ phim đã bắt đầu rồi.',
    tip: 'Hay đi với thì Quá khứ hoàn thành (had + V3) hoặc Tương lai hoàn thành.'
  },
  {
    id: 5, batch: 1, unit: 'Unit 6', word: 'concentrate', pos: 'v', ipa: '/ˈkɒnsntreɪt/',
    meaning: 'tập trung',
    example: 'Turn off your phone so you can concentrate on your homework.',
    exampleVi: 'Hãy tắt điện thoại để bạn có thể tập trung làm bài tập về nhà.',
    tip: 'Họ từ với #25 concentration (n). Đi với giới từ ON: concentrate on sth.'
  },
  {
    id: 6, batch: 1, unit: 'Unit 6', word: 'consider', pos: 'v', ipa: '/kənˈsɪdə(r)/',
    meaning: 'cân nhắc, xem xét',
    example: 'Have you considered studying English abroad next summer?',
    exampleVi: 'Bạn đã cân nhắc việc đi du học tiếng Anh vào mùa hè tới chưa?',
    tip: 'Consider + V-ing (không dùng to V).'
  },
  {
    id: 7, batch: 1, unit: 'Unit 6', word: 'hesitate', pos: 'v', ipa: '/ˈhezɪteɪt/',
    meaning: 'ngập ngừng, do dự, không nhất quyết',
    example: 'Please do not hesitate to ask if you have any questions.',
    exampleVi: 'Xin đừng ngần ngại hỏi nếu bạn có bất kỳ thắc mắc nào.',
    tip: 'Cấu trúc: hesitate to V (do dự làm gì).'
  },
  {
    id: 8, batch: 1, unit: 'Review U1–9', word: 'slightly', pos: 'adv', ipa: '/ˈslaɪtli/',
    meaning: 'một chút, hơi, nhẹ',
    example: 'Today is slightly colder than yesterday, so bring a light jacket.',
    exampleVi: 'Hôm nay hơi lạnh hơn hôm qua một chút, nên hãy mang theo áo khoác mỏng.',
    tip: 'Đứng trước tính từ/trạng từ để giảm nhẹ mức độ (slightly tired, slightly higher).',
    fixed: true,
    fixNote: "Quizlet gốc ghi nhầm 'mảnh khảnh, mỏng manh' (nghĩa phụ của tính từ slight). Trạng từ slightly = một chút, hơi."
  },
  {
    id: 9, batch: 1, unit: 'Unit 6', word: 'instruction', pos: 'n', ipa: '/ɪnˈstrʌkʃn/',
    meaning: 'sự hướng dẫn, chỉ dẫn',
    example: 'Read the instructions carefully before you start the test.',
    exampleVi: 'Hãy đọc kỹ hướng dẫn trước khi bạn bắt đầu bài kiểm tra.',
    tip: "Họ từ với #39 instruct (v). Thường dùng số nhiều 'instructions' (bảng hướng dẫn)."
  },
  {
    id: 10, batch: 1, unit: 'Unit 6', word: 'make progress', pos: 'phr', ipa: '/meɪk ˈprəʊɡres/',
    meaning: 'tiến bộ',
    example: 'You have made amazing progress in speaking English this month.',
    exampleVi: 'Tháng này bạn đã tiến bộ vượt bậc trong kỹ năng nói tiếng Anh.',
    tip: "Progress là danh từ không đếm được (không viết 'a progress')."
  },
  {
    id: 11, batch: 1, unit: 'Unit 6', word: 'make sure', pos: 'phr', ipa: '/meɪk ʃʊə(r)/',
    meaning: 'đảm bảo, chắc chắn',
    example: 'Make sure you lock the front door before leaving the house.',
    exampleVi: 'Hãy đảm bảo bạn khóa cửa trước khi rời khỏi nhà.',
    tip: 'Cấu trúc: make sure (that) + mệnh đề / make sure of sth.'
  },
  {
    id: 12, batch: 1, unit: 'Unit 6', word: 'mental', pos: 'adj', ipa: '/ˈmentl/',
    meaning: '(thuộc) trí tuệ, trí óc',
    example: 'Regular exercise is great for both physical and mental health.',
    exampleVi: 'Tập thể dục đều đặn rất tốt cho cả sức khỏe thể chất lẫn tinh thần.',
    tip: 'Mental health (sức khỏe tinh thần), mental arithmetic (tính nhẩm).'
  },

  // LÔ 2 (#13 - #25)
  {
    id: 13, batch: 2, unit: 'Unit 6', word: 'qualification', pos: 'n', ipa: '/ˌkwɒlɪfɪˈkeɪʃn/',
    meaning: 'trình độ chuyên môn; bằng cấp chứng nhận',
    example: 'You need good qualifications to apply for that engineering job.',
    exampleVi: 'Bạn cần có bằng cấp chuyên môn tốt để ứng tuyển vào công việc kỹ sư đó.',
    tip: 'Gốc động từ qualify (đủ điều kiện).'
  },
  {
    id: 14, batch: 2, unit: 'Unit 6', word: 'remind', pos: 'v', ipa: '/rɪˈmaɪnd/',
    meaning: 'nhắc nhở, làm nhớ lại',
    example: 'Could you remind me to revise Unit 10 tonight?',
    exampleVi: 'Tối nay bạn nhắc tôi ôn tập Unit 10 được không?',
    tip: 'Remind sb to V (nhắc ai làm gì) / remind sb of sth (làm ai nhớ tới).'
  },
  {
    id: 15, batch: 2, unit: 'Unit 6', word: 'revise', pos: 'v', ipa: '/rɪˈvaɪz/',
    meaning: 'xem lại, ôn tập, duyệt lại',
    example: 'She spent the whole weekend revising for her B1 exam.',
    exampleVi: 'Cô ấy đã dành cả cuối tuần để ôn thi B1.',
    tip: 'Revise for an exam (ôn thi).'
  },
  {
    id: 16, batch: 2, unit: 'Unit 6', word: 'wonder', pos: 'v', ipa: '/ˈwʌndə(r)/',
    meaning: 'tự hỏi',
    example: 'I wonder if the train will arrive on time today.',
    exampleVi: 'Tôi tự hỏi hôm nay tàu có đến đúng giờ không.',
    tip: "Khác với 'wander' (đi lang thang)."
  },
  {
    id: 17, batch: 2, unit: 'Unit 6', word: 'point out', pos: 'phr v', ipa: '/pɔɪnt aʊt/',
    meaning: 'chỉ ra, vạch ra',
    example: 'The teacher pointed out two spelling mistakes in my essay.',
    exampleVi: 'Giáo viên đã chỉ ra hai lỗi chính tả trong bài luận của tôi.',
    tip: 'Phrasal verb Unit 6: chỉ ra một sự thật/lỗi sai.'
  },
  {
    id: 18, batch: 2, unit: 'Unit 6', word: 'tear up = rip up', pos: 'phr v', ipa: '/teə(r) ʌp/',
    meaning: 'xé nát, làm rách thành mảnh',
    example: 'He was so angry that he tore up the letter into tiny pieces.',
    exampleVi: 'Anh ấy giận đến mức xé nát bức thư thành từng mảnh nhỏ.',
    tip: "Bất quy tắc: tear – tore – torn. Kèm 'up' mang nghĩa xé nát."
  },
  {
    id: 19, batch: 2, unit: 'Unit 6', word: 'turn over', pos: 'phr v', ipa: '/tɜːn ˈəʊvə(r)/',
    meaning: 'lật, giở (trang sách/tờ giấy)',
    example: 'You may now turn over your exam paper and begin.',
    exampleVi: 'Bây giờ các em có thể lật đề thi và bắt đầu làm bài.',
    tip: 'Phrasal verb Unit 6: lật mặt bên kia.'
  },
  {
    id: 20, batch: 2, unit: 'Unit 6', word: 'for instance', pos: 'phr', ipa: '/fɔː(r) ˈɪnstəns/',
    meaning: 'ví dụ, chẳng hạn như (= for example)',
    example: 'Many hobbies, for instance chess and reading, improve your memory.',
    exampleVi: 'Nhiều sở thích, chẳng hạn như chơi cờ vua và đọc sách, giúp cải thiện trí nhớ của bạn.',
    tip: "Cụm giới từ Unit 6; dùng thay 'for example' cho tự nhiên hơn."
  },
  {
    id: 21, batch: 2, unit: 'Unit 6', word: 'in conclusion', pos: 'phr', ipa: '/ɪn kənˈkluːʒn/',
    meaning: 'kết luận lại',
    example: 'In conclusion, daily practice is the fastest way to master English.',
    exampleVi: 'Kết luận lại, luyện tập hằng ngày là cách nhanh nhất để thành thạo tiếng Anh.',
    tip: 'Cụm giới từ Unit 6; dùng ở đầu đoạn kết.'
  },
  {
    id: 22, batch: 2, unit: 'Unit 6', word: 'in general', pos: 'phr', ipa: '/ɪn ˈdʒenrəl/',
    meaning: 'nhìn chung',
    example: 'In general, the weather in Da Lat is cool all year round.',
    exampleVi: 'Nhìn chung, thời tiết ở Đà Lạt mát mẻ quanh năm.',
    tip: 'Cụm giới từ Unit 6 (= generally speaking).'
  },
  {
    id: 23, batch: 2, unit: 'Unit 6', word: 'simply', pos: 'adv', ipa: '/ˈsɪmpli/',
    meaning: 'một cách đơn giản, dễ dàng; chỉ là',
    example: 'To join the quiz, simply click the green button below.',
    exampleVi: 'Để tham gia bài trắc nghiệm, chỉ cần nhấn vào nút màu xanh lá bên dưới.',
    tip: 'Họ từ với #24 simplify (v), simple (adj), simplicity (n).'
  },
  {
    id: 24, batch: 2, unit: 'Unit 6', word: 'simplify', pos: 'v', ipa: '/ˈsɪmplɪfaɪ/',
    meaning: 'làm đơn giản, đơn giản hóa',
    example: 'The new app simplifies grammar rules into short visual cards.',
    exampleVi: 'Ứng dụng mới đơn giản hóa các quy tắc ngữ pháp thành những thẻ trực quan ngắn gọn.',
    tip: 'Họ từ với #23 simply (adv).'
  },
  {
    id: 25, batch: 2, unit: 'Unit 6', word: 'concentration', pos: 'n', ipa: '/ˌkɒnsnˈtreɪʃn/',
    meaning: 'sự tập trung',
    example: 'Listening to loud music broke my concentration during the lesson.',
    exampleVi: 'Nghe nhạc lớn đã làm tôi mất tập trung trong buổi học.',
    tip: 'Họ từ với #5 concentrate (v).'
  },

  // LÔ 3 (#26 - #38)
  {
    id: 26, batch: 3, unit: 'Unit 6', word: 'succeed', pos: 'v', ipa: '/səkˈsiːd/',
    meaning: 'thành công; nối tiếp, kế vị',
    example: 'She finally succeeded in passing her driving test on the second try.',
    exampleVi: 'Cuối cùng cô ấy cũng đã thi đỗ bằng lái xe ở lần thử thứ hai.',
    tip: 'Đi với IN: succeed in + V-ing. Họ từ với #27 successful (adj).'
  },
  {
    id: 27, batch: 3, unit: 'Unit 6', word: 'successful', pos: 'adj', ipa: '/səkˈsesfl/',
    meaning: 'thành công, thắng lợi, thành đạt',
    example: 'Our school charity event was extremely successful this year.',
    exampleVi: 'Sự kiện từ thiện của trường chúng tôi năm nay đã thành công rực rỡ.',
    tip: 'Họ từ với #26 succeed (v), success (n).'
  },
  {
    id: 28, batch: 3, unit: 'Unit 9', word: 'accommodation', pos: 'n', ipa: '/əˌkɒməˈdeɪʃn/',
    meaning: 'chỗ ở',
    example: 'The tour price includes flights, meals, and hotel accommodation.',
    exampleVi: 'Giá tour đã bao gồm vé máy bay, các bữa ăn và chỗ ở khách sạn.',
    tip: "Chú ý chính tả: 2 chữ 'c' và 2 chữ 'm' (a-cc-o-mm-odation). Không đếm được!"
  },
  {
    id: 29, batch: 3, unit: 'Unit 9', word: 'destination', pos: 'n', ipa: '/ˌdestɪˈneɪʃn/',
    meaning: 'đích, điểm đến',
    example: 'Phu Quoc Island is a popular holiday destination in Vietnam.',
    exampleVi: 'Đảo Phú Quốc là một điểm đến nghỉ dưỡng nổi tiếng ở Việt Nam.',
    tip: 'Chính là tên quyển giáo trình Destination B1!'
  },
  {
    id: 30, batch: 3, unit: 'Unit 9', word: 'journey', pos: 'n', ipa: '/ˈdʒɜːni/',
    meaning: 'cuộc hành trình (quá trình di chuyển A→B)',
    example: 'The train journey from Hanoi to Hue takes about thirteen hours.',
    exampleVi: 'Hành trình tàu hỏa từ Hà Nội đến Huế mất khoảng mười ba tiếng.',
    tip: 'Phân biệt: journey = chặng đường đi; trip = cả chuyến đi ngắn.'
  },
  {
    id: 31, batch: 3, unit: 'Unit 9', word: 'trip', pos: 'n', ipa: '/trɪp/',
    meaning: 'chuyến đi (ngắn, có mục đích cụ thể)',
    example: 'Our class is going on a weekend trip to the science museum.',
    exampleVi: 'Lớp chúng tôi sẽ đi tham quan bảo tàng khoa học vào cuối tuần.',
    tip: "Hay đi với 'go on a trip' (business trip, school trip)."
  },
  {
    id: 32, batch: 3, unit: 'Unit 9', word: 'cruise', pos: 'n', ipa: '/kruːz/',
    meaning: 'chuyến du lịch bằng du thuyền',
    example: 'My grandparents went on a luxury cruise around Ha Long Bay.',
    exampleVi: 'Ông bà tôi đã đi một chuyến du thuyền sang trọng quanh Vịnh Hạ Long.',
    tip: 'Chuyên dùng cho du lịch trên tàu/du thuyền lớn.'
  },
  {
    id: 33, batch: 3, unit: 'Unit 9', word: 'ferry', pos: 'n', ipa: '/ˈferi/',
    meaning: 'phà, bến phà',
    example: 'We took a ferry across the river with our motorbikes.',
    exampleVi: 'Chúng tôi đã đi phà qua sông cùng với xe máy của mình.',
    tip: 'Phương tiện chở người và xe qua sông/biển.'
  },
  {
    id: 34, batch: 3, unit: 'Unit 9', word: 'crash', pos: 'n, v', ipa: '/kræʃ/',
    meaning: 'sự va chạm; va chạm, đâm',
    example: 'Luckily, nobody was hurt when the bike crashed into the fence.',
    exampleVi: 'May mắn là không ai bị thương khi chiếc xe đạp đâm vào hàng rào.',
    tip: 'Động từ: crash into sth (đâm vào vật gì).'
  },
  {
    id: 35, batch: 3, unit: 'Unit 9', word: 'excursion', pos: 'n', ipa: '/ɪkˈskɜːʃn/',
    meaning: 'chuyến tham quan ngắn (đi về trong ngày/theo đoàn)',
    example: 'The hotel arranged a half-day excursion to the ancient temple.',
    exampleVi: 'Khách sạn đã sắp xếp một chuyến tham quan nửa ngày tới ngôi đền cổ.',
    tip: 'Thường là chuyến đi phụ tổ chức cho nhóm/tour trong kỳ nghỉ.'
  },
  {
    id: 36, batch: 3, unit: 'Unit 9', word: 'harbour', pos: 'n', ipa: '/ˈhɑːbə(r)/',
    meaning: 'bến cảng',
    example: 'Dozens of colourful fishing boats were anchored in the harbour.',
    exampleVi: 'Hàng chục chiếc thuyền đánh cá đầy màu sắc đang neo đậu trong bến cảng.',
    tip: 'Anh-Anh: harbour; Anh-Mỹ: harbor.'
  },
  {
    id: 37, batch: 3, unit: 'Unit 9', word: 'platform', pos: 'n', ipa: '/ˈplætfɔːm/',
    meaning: 'sân ga (tàu hỏa); nền tảng',
    example: 'The express train to London departs from platform 4.',
    exampleVi: 'Chuyến tàu tốc hành đi London khởi hành từ sân ga số 4.',
    tip: 'Nghĩa trong Unit 9 là sân ga; còn mang nghĩa nền tảng (social platform).'
  },
  {
    id: 38, batch: 3, unit: 'Unit 9', word: 'reach', pos: 'v', ipa: '/riːtʃ/',
    meaning: 'đến, đi tới, chạm tới',
    example: 'We finally reached the mountain peak just before sunset.',
    exampleVi: 'Cuối cùng chúng tôi cũng đã lên tới đỉnh núi ngay trước lúc hoàng hôn.',
    tip: "KHÔNG dùng giới từ sau reach (không viết 'reach to/at')."
  },

  // LÔ 4 (#39 - #51)
  {
    id: 39, batch: 4, unit: 'Unit 6', word: 'instruct', pos: 'v', ipa: '/ɪnˈstrʌkt/',
    meaning: 'chỉ thị, hướng dẫn',
    example: 'The coach instructed the players to warm up for ten minutes.',
    exampleVi: 'Huấn luyện viên đã hướng dẫn các cầu thủ khởi động trong mười phút.',
    tip: 'Họ từ với #9 instruction (n), instructor (người hướng dẫn).'
  },
  {
    id: 40, batch: 4, unit: 'Unit 6', word: 'talented', pos: 'adj', ipa: '/ˈtæləntɪd/',
    meaning: 'có tài năng',
    example: 'Minh is a remarkably talented young pianist.',
    exampleVi: 'Minh là một nghệ sĩ dương cầm trẻ vô cùng tài năng.',
    tip: 'Từ gốc: talent (n).'
  },
  {
    id: 41, batch: 4, unit: 'Unit 6', word: 'silence', pos: 'n', ipa: '/ˈsaɪləns/',
    meaning: 'sự im lặng, sự yên tĩnh',
    example: 'The students worked in complete silence during the exam.',
    exampleVi: 'Các học sinh làm bài trong sự im lặng tuyệt đối suốt kỳ thi.',
    tip: 'Tính từ: silent (im lặng).'
  },
  {
    id: 42, batch: 4, unit: 'Unit 6', word: 'capable of', pos: 'adj', ipa: '/ˈkeɪpəbl ɒv/',
    meaning: 'có khả năng (làm gì)',
    example: 'I know you are completely capable of passing the B1 test.',
    exampleVi: 'Tôi biết bạn hoàn toàn có khả năng vượt qua kỳ thi B1.',
    tip: 'Bắt buộc: be capable of + V-ing / N (khác với be able to + V).'
  },
  {
    id: 43, batch: 4, unit: 'Unit 6', word: 'confuse', pos: 'v', ipa: '/kənˈfjuːz/',
    meaning: 'làm lộn xộn, gây bối rối, nhầm lẫn',
    example: 'The complicated timetable confused all the new students.',
    exampleVi: 'Thời khóa biểu phức tạp đã làm tất cả học sinh mới bối rối.',
    tip: 'Họ từ với #44 confuse A with B; confused (bối rối) vs confusing (gây rối).'
  },
  {
    id: 44, batch: 4, unit: 'Unit 6', word: 'confuse A with B', pos: 'phr', ipa: '/kənˈfjuːz/',
    meaning: 'nhầm lẫn A với B',
    example: 'People often confuse Austria with Australia because of their names.',
    exampleVi: 'Mọi người thường nhầm lẫn nước Áo với nước Úc vì tên gọi của chúng.',
    tip: 'Word pattern Unit 6: nhớ giới từ WITH.'
  },
  {
    id: 45, batch: 4, unit: 'Unit 6', word: 'cope with', pos: 'phr v', ipa: '/kəʊp wɪð/',
    meaning: 'đối phó, đương đầu với (khó khăn, áp lực)',
    example: 'Good planning helps you cope with exam stress much better.',
    exampleVi: 'Lập kế hoạch tốt giúp bạn đối phó với áp lực thi cử tốt hơn nhiều.',
    tip: "Word pattern Unit 6: đi với WITH (không dùng 'cope up with')."
  },
  {
    id: 46, batch: 4, unit: 'Unit 3', word: 'opponent', pos: 'n', ipa: '/əˈpəʊnənt/',
    meaning: 'đối thủ',
    example: 'She shook hands with her opponent after the tennis match.',
    exampleVi: 'Cô ấy đã bắt tay đối thủ sau trận đấu quần vợt.',
    tip: 'Chú ý chính tả bắt đầu bằng chữ O (opponent).',
    fixed: true,
    fixNote: "Quizlet gốc viết sai chính tả thành 'apponent'. Đúng phải là 'opponent' (chữ O)."
  },
  {
    id: 47, batch: 4, unit: 'Unit 3', word: 'in favour of', pos: 'phr', ipa: '/ɪn ˈfeɪvə(r) ɒv/',
    meaning: 'ủng hộ, tán thành',
    example: 'Most students are in favour of having more interactive lessons.',
    exampleVi: 'Hầu hết học sinh đều ủng hộ việc có thêm các tiết học tương tác.',
    tip: 'Cụm giới từ Unit 3/6: be in favour of sth/V-ing.'
  },
  {
    id: 48, batch: 4, unit: 'Unit 6', word: 'bravery', pos: 'n', ipa: '/ˈbreɪvəri/',
    meaning: 'sự dũng cảm',
    example: 'The firefighter received a medal for his bravery.',
    exampleVi: 'Người lính cứu hỏa đã nhận được huân chương vì lòng dũng cảm của anh ấy.',
    tip: "Danh từ của tính từ 'brave'."
  },
  {
    id: 49, batch: 4, unit: 'Unit 6', word: 'divide', pos: 'v', ipa: '/dɪˈvaɪd/',
    meaning: 'chia, phân chia, tách rời',
    example: 'Let us divide the vocabulary list into five small batches.',
    exampleVi: 'Hãy chia danh sách từ vựng thành năm lô nhỏ.',
    tip: 'Divide sth into parts (chia thành nhiều phần).'
  },
  {
    id: 50, batch: 4, unit: 'Unit 6', word: 'memorise', pos: 'v', ipa: '/ˈmeməraɪz/',
    meaning: 'ghi nhớ, học thuộc lòng',
    example: 'Using flashcards makes it easier to memorise phrasal verbs.',
    exampleVi: 'Dùng thẻ ghi nhớ giúp việc học thuộc cụm động từ trở nên dễ dàng hơn.',
    tip: 'Họ từ với memory (trí nhớ), #55 memorial (đài tưởng niệm).'
  },
  {
    id: 51, batch: 4, unit: 'Unit 6', word: 'article', pos: 'n', ipa: '/ˈɑːtɪkl/',
    meaning: 'bài báo, đề mục; mạo từ',
    example: 'I read an interesting article about space travel this morning.',
    exampleVi: 'Sáng nay tôi đã đọc một bài báo thú vị về du hành vũ trụ.',
    tip: "Trong ngữ pháp (Unit 14), 'article' còn nghĩa là mạo từ (a/an/the)."
  },

  // LÔ 5 (#52 - #65)
  {
    id: 52, batch: 5, unit: 'Unit 6', word: 'subtract', pos: 'v', ipa: '/səbˈtrækt/',
    meaning: 'trừ đi, lấy đi',
    example: 'If you subtract 7 from 20, you get 13.',
    exampleVi: 'Nếu bạn lấy 20 trừ đi 7, bạn sẽ được 13.',
    tip: 'Subtract A from B (trừ A khỏi B).'
  },
  {
    id: 53, batch: 5, unit: 'Unit 3', word: 'admire', pos: 'v', ipa: '/ədˈmaɪə(r)/',
    meaning: 'khâm phục, thán phục, ngưỡng mộ',
    example: 'I really admire people who study consistently every single day.',
    exampleVi: 'Tôi thực sự ngưỡng mộ những người học tập đều đặn mỗi ngày.',
    tip: 'Danh từ: admiration (sự ngưỡng mộ).'
  },
  {
    id: 54, batch: 5, unit: 'Unit 6', word: 'whisper', pos: 'v, n', ipa: '/ˈwɪspə(r)/',
    meaning: 'nói thì thầm; tiếng thì thầm',
    example: 'She whispered the answer in my ear so no one else could hear.',
    exampleVi: 'Cô ấy thì thầm đáp án vào tai tôi để không ai khác nghe thấy.',
    tip: "Đọc âm 'h' câm: /ˈwɪspər/."
  },
  {
    id: 55, batch: 5, unit: 'Unit 6', word: 'memorial', pos: 'n', ipa: '/məˈmɔːriəl/',
    meaning: 'đài tưởng niệm',
    example: 'Tourists visited the war memorial in the centre of the city.',
    exampleVi: 'Du khách đã đến thăm đài tưởng niệm chiến tranh ở trung tâm thành phố.',
    tip: 'Họ từ với #50 memorise (v) và memory (n).'
  },
  {
    id: 56, batch: 5, unit: 'Unit 9', word: 'abroad', pos: 'adv', ipa: '/əˈbrɔːd/',
    meaning: 'ở, ra nước ngoài',
    example: 'My sister plans to study abroad after finishing high school.',
    exampleVi: 'Chị gái tôi dự định đi du học sau khi tốt nghiệp trung học phổ thông.',
    tip: "Trạng từ nên KHÔNG dùng giới từ 'to' trước abroad (go abroad, KHÔNG 'go to abroad')."
  },
  {
    id: 57, batch: 5, unit: 'Unit 9', word: 'set off', pos: 'phr v', ipa: '/set ɒf/',
    meaning: 'khởi hành',
    example: 'We set off at 6 a.m. to avoid the heavy morning traffic.',
    exampleVi: 'Chúng tôi khởi hành lúc 6 giờ sáng để tránh kẹt xe buổi sáng.',
    tip: 'Bất quy tắc: set – set – set. Phrasal verb Unit 9.'
  },
  {
    id: 58, batch: 5, unit: 'Unit 9', word: 'schedule', pos: 'n', ipa: '/ˈʃedjuːl/',
    meaning: 'lịch trình làm việc, thời gian biểu',
    example: 'Despite the rain, our flight took off right on schedule.',
    exampleVi: 'Mặc dù trời mưa, chuyến bay của chúng tôi vẫn cất cánh đúng lịch trình.',
    tip: 'Cụm hay ra thi: on schedule (đúng tiến độ), ahead of/behind schedule.'
  },
  {
    id: 59, batch: 5, unit: 'Unit 9', word: 'attract', pos: 'v', ipa: '/əˈtrækt/',
    meaning: 'hút, thu hút, hấp dẫn',
    example: 'Hoi An attracts millions of international visitors every year.',
    exampleVi: 'Hội An thu hút hàng triệu du khách quốc tế mỗi năm.',
    tip: 'Tính từ: attractive; danh từ: attraction (điểm tham quan).'
  },
  {
    id: 60, batch: 5, unit: 'Unit 9', word: 'backwards', pos: 'adv', ipa: '/ˈbækwədz/',
    meaning: 'ngược, lùi lại',
    example: 'He took two steps backwards to get a better view of the painting.',
    exampleVi: 'Anh ấy lùi lại hai bước để ngắm bức tranh rõ hơn.',
    tip: 'Trái nghĩa với forwards (tiến về phía trước).'
  },
  {
    id: 61, batch: 5, unit: 'Unit 9', word: 'departure', pos: 'n', ipa: '/dɪˈpɑːtʃə(r)/',
    meaning: 'sự khởi hành',
    example: 'Passengers must check in at least two hours before departure.',
    exampleVi: 'Hành khách phải làm thủ tục ít nhất hai tiếng trước giờ khởi hành.',
    tip: 'Động từ gốc: depart (khởi hành). Trái nghĩa: arrival.'
  },
  {
    id: 62, batch: 5, unit: 'Unit 9', word: 'famous for', pos: 'adj', ipa: '/ˈfeɪməs fɔː(r)/',
    meaning: 'nổi tiếng về (cái gì)',
    example: 'Hue is famous for its royal cuisine and historic citadel.',
    exampleVi: 'Huế nổi tiếng với ẩm thực cung đình và kinh thành cổ kính.',
    tip: 'Word pattern Unit 9: be famous FOR sth.'
  },
  {
    id: 63, batch: 5, unit: 'Unit 9', word: 'arrive in / arrive at', pos: 'v', ipa: '/əˈraɪv ɪn / æt/',
    meaning: 'đến nơi lớn (in: quốc gia/TP) vs nơi nhỏ cụ thể (at: sân bay/khách sạn)',
    example: 'We arrived in Tokyo at noon and arrived at our hotel an hour later.',
    exampleVi: 'Chúng tôi đến Tokyo vào buổi trưa và tới khách sạn một tiếng sau đó.',
    tip: "KHÔNG dùng 'arrive to'. Nhớ: IN = vùng rộng lớn, AT = điểm cụ thể.",
    fixed: true,
    fixNote: 'Quizlet gốc giải thích dễ bị ngược. Chuẩn: arrive IN + nơi lớn (Japan, HCMC), arrive AT + điểm cụ thể (airport, station).'
  },
  {
    id: 64, batch: 5, unit: 'Unit 9', word: 'wait for / wait to', pos: 'v', ipa: '/weɪt fɔː(r) / tuː/',
    meaning: 'đợi ai/cái gì (for) vs đợi để làm gì (to V)',
    example: 'I am waiting for the bus, and I cannot wait to see my family.',
    exampleVi: 'Tôi đang đợi xe buýt, và tôi rất nóng lòng được gặp gia đình mình.',
    tip: 'Word pattern Unit 9: wait FOR + N/O; wait TO + V nguyên mẫu.'
  },
  {
    id: 65, batch: 5, unit: 'Unit 9', word: 'ask about / ask for', pos: 'v', ipa: '/ɑːsk əˈbaʊt / fɔː(r)/',
    meaning: 'hỏi thông tin về (about) vs xin/yêu cầu cái gì (for)',
    example: 'She asked about the bus schedule and asked for a free city map.',
    exampleVi: 'Cô ấy hỏi về lịch trình xe buýt và xin một bản đồ thành phố miễn phí.',
    tip: 'Word pattern Unit 9: ask ABOUT (hỏi thăm thông tin), ask FOR (yêu cầu/xin).'
  }
];

export const SEEDED_ERRORS = [
  {
    id: 'err-seed-1',
    unit: 'Từ vựng #8',
    wrong: 'slightly = mảnh khảnh',
    correct: 'slightly = một chút, hơi (adv)',
    note: 'Lỗi hay nhầm với nghĩa phụ của tính từ slight.',
    resolved: false
  },
  {
    id: 'err-seed-2',
    unit: 'Từ vựng #46',
    wrong: 'apponent',
    correct: 'opponent (đối thủ)',
    note: 'Chính tả bắt đầu bằng chữ O.',
    resolved: false
  },
  {
    id: 'err-seed-3',
    unit: 'Từ vựng #63',
    wrong: 'arrive in = nơi nhỏ / at = nơi lớn',
    correct: 'arrive IN (TP/quốc gia) · arrive AT (sân bay/khách sạn)',
    note: 'Tránh nhầm ngược hai giới từ.',
    resolved: false
  }
];

export const DAILY_QUESTS = [
  {
    id: 'q-vocab',
    title: 'Ôn 10–15 thẻ từ vựng SRS',
    desc: '15 phút đầu ngày · Lật thẻ & nghe phát âm chuẩn',
    xp: 15,
    tab: 'flashcards',
    actionLabel: 'Lật thẻ ngay'
  },
  {
    id: 'q-game',
    title: 'Hoàn thành 1 vòng Mini-Game',
    desc: 'Trắc nghiệm, Gõ đáp án hoặc Nối cặp nhanh',
    xp: 15,
    tab: 'practice',
    actionLabel: 'Chơi ngay'
  },
  {
    id: 'q-unit',
    title: 'Học 1 bài lý thuyết + bài tập sách',
    desc: '40 phút trọng tâm · Đọc kỹ khung Watch out!',
    xp: 15,
    tab: 'curriculum',
    actionLabel: 'Mở 42 Units'
  },
  {
    id: 'q-error',
    title: 'Rà soát & vá ít nhất 1 lỗi sai',
    desc: 'Ghi câu làm sai vào Sổ lỗi để không lặp lại',
    xp: 15,
    tab: 'errors',
    actionLabel: 'Mở Sổ lỗi'
  }
];
