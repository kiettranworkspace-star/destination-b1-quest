export const COMM_LESSONS = [
  {
    id: 'comm-1',
    category: 'daily',
    icon: '👋',
    title: 'Chào hỏi & Giới thiệu bản thân',
    subtitle: 'Mở đầu cuộc trò chuyện thân thiện và tự nhiên khi gặp người mới',
    vocab: [
      { word: 'nice to meet you', ipa: '/naɪs tuː miːt juː/', meaning: 'rất vui được gặp bạn' },
      { word: 'come from', ipa: '/kʌm frɒm/', meaning: 'đến từ đâu' },
      { word: 'work as', ipa: '/wɜːk æz/', meaning: 'làm nghề gì' },
      { word: 'call me', ipa: '/kɔːl miː/', meaning: 'gọi mình là' },
      { word: 'first time', ipa: '/fɜːst taɪm/', meaning: 'lần đầu tiên' },
      { word: 'live in', ipa: '/lɪv ɪn/', meaning: 'sống ở đâu' }
    ],
    patterns: [
      { en: "Hi, I'm [Name]. Nice to meet you!", vi: 'Chào bạn, mình là [Tên]. Rất vui được gặp bạn!', note: 'Câu mở đầu thân thiện, dùng được ở hầu hết mọi tình huống.' },
      { en: "I'm from [City], and I live in [City] now.", vi: 'Mình quê ở [Thành phố] và hiện sống ở [Thành phố].', note: 'Phân biệt quê quán (be from) và nơi ở hiện tại (live in).' },
      { en: 'I work as a [Job] at a [Company/Industry] company.', vi: 'Mình làm [Nghề] ở một công ty [Lĩnh vực].', note: 'Nhớ thêm a/an trước tên nghề nghiệp.' },
      { en: 'You can call me [Nickname].', vi: 'Bạn có thể gọi mình là [Tên thân mật].', note: 'Hữu ích khi tên tiếng Việt khó phát âm với người nước ngoài.' },
      { en: 'What do you do for a living?', vi: 'Bạn làm nghề gì vậy?', note: 'Cách hỏi nghề nghiệp tự nhiên và lịch sự.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Hi! I'm Minh. Is this your first time at this event?", vi: 'Chào bạn! Mình là Minh. Đây có phải lần đầu bạn tham dự sự kiện này không?' },
      { speaker: 'B', en: "Yes, it is! I'm Anna. Nice to meet you, Minh.", vi: 'Đúng rồi! Mình là Anna. Rất vui được gặp bạn, Minh.' },
      { speaker: 'A', en: 'Nice to meet you too, Anna! What do you do?', vi: 'Mình cũng rất vui được gặp bạn, Anna! Bạn làm nghề gì vậy?' },
      { speaker: 'B', en: "I work as a designer in Ho Chi Minh City. How about you?", vi: 'Mình làm thiết kế ở TP.HCM. Còn bạn thì sao?' }
    ],
    quiz: [
      { q: 'Khi mới gặp ai đó lần đầu tiên, bạn nói câu nào tự nhiên nhất?', options: ['Nice to meet you!', 'Nice to see you again!', 'See you yesterday!'], answer: 0, explain: 'Dùng "Nice to meet you" cho lần gặp đầu tiên; "see you again" dùng khi đã quen.' },
      { q: 'Câu nào đúng ngữ pháp khi giới thiệu nghề nghiệp?', options: ['I work as teacher.', 'I work as a teacher.', 'I am work as a teacher.'], answer: 1, explain: 'Cấu trúc chuẩn là "work as + a/an + nghề nghiệp".' },
      { q: 'Muốn hỏi nghề nghiệp một cách tự nhiên, bạn hỏi:', options: ['What are you doing now?', 'What do you do?', 'How do you work?'], answer: 1, explain: '"What do you do?" là cách hỏi nghề nghiệp phổ biến nhất trong tiếng Anh.' }
    ]
  },
  {
    id: 'comm-2',
    category: 'office',
    icon: '☕',
    title: 'Chào hỏi đồng nghiệp & Hỏi thăm đầu ngày',
    subtitle: 'Tạo không khí tích cực khi gặp đồng nghiệp buổi sáng tại văn phòng',
    vocab: [
      { word: 'how is it going', ipa: '/haʊ ɪz ɪt ˈɡəʊɪŋ/', meaning: 'dạo này / hôm nay sao rồi' },
      { word: 'weekend', ipa: '/ˌwiːkˈend/', meaning: 'cuối tuần' },
      { word: 'busy day', ipa: '/ˈbɪzi deɪ/', meaning: 'ngày bận rộn' },
      { word: 'grab a coffee', ipa: '/ɡræb ə ˈkɒfi/', meaning: 'đi lấy / uống nhanh ly cà phê' },
      { word: 'catch up', ipa: '/kætʃ ʌp/', meaning: 'trò chuyện cập nhật tình hình' },
      { word: 'traffic', ipa: '/ˈtræfɪk/', meaning: 'giao thông, kẹt xe' }
    ],
    patterns: [
      { en: 'Good morning! How was your weekend?', vi: 'Chào buổi sáng! Cuối tuần của bạn thế nào?', note: 'Câu hỏi thăm kinh điển vào sáng thứ Hai.' },
      { en: "Morning! How's your day going so far?", vi: 'Chào buổi sáng! Hôm nay của bạn tới giờ thế nào rồi?', note: 'Dùng được từ giữa buổi sáng tới đầu chiều.' },
      { en: 'The traffic was terrible this morning.', vi: 'Sáng nay kẹt xe kinh khủng luôn.', note: 'Chủ đề bắt chuyện quen thuộc ở công sở.' },
      { en: 'Do you have a busy day ahead?', vi: 'Hôm nay bạn có bận lắm không?', note: 'Hỏi nhẹ nhàng về lịch trình trong ngày của đồng nghiệp.' },
      { en: "I'm going to grab a coffee. Want anything?", vi: 'Mình đi lấy cà phê đây. Bạn có cần gì không?', note: 'Thể hiện sự thân thiện, dễ tạo thiện cảm với đồng nghiệp.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Good morning, Lan! How was your weekend?', vi: 'Chào buổi sáng Lan! Cuối tuần của bạn thế nào?' },
      { speaker: 'B', en: 'Morning, David! It was really relaxing. How about yours?', vi: 'Chào David! Cuối tuần mình rất thư giãn. Còn bạn thì sao?' },
      { speaker: 'A', en: 'Pretty good, thanks. Do you have a busy day ahead?', vi: 'Khá ổn, cảm ơn bạn. Hôm nay bạn có bận nhiều không?' },
      { speaker: 'B', en: "A bit! I'm going to grab a coffee first before our meeting.", vi: 'Hơi bận chút! Mình đi lấy ly cà phê trước cuộc họp đã.' }
    ],
    quiz: [
      { q: 'Sáng thứ Hai gặp đồng nghiệp, bạn nên hỏi gì?', options: ['How was your weekend?', 'Where were you born?', 'When will you leave?'], answer: 0, explain: '"How was your weekend?" là câu hỏi thăm đầu tuần rất tự nhiên.' },
      { q: 'Cụm "grab a coffee" có nghĩa là gì?', options: ['Làm đổ cà phê', 'Đi mua/lấy nhanh một ly cà phê', 'Pha cà phê cho sếp'], answer: 1, explain: '"Grab" trong giao tiếp hàng ngày nghĩa là lấy/mua nhanh thứ gì đó.' },
      { q: 'Đồng nghiệp hỏi "How is it going?", bạn đáp lại tự nhiên nhất là:', options: ['I go by motorbike.', 'Pretty good, thanks! And you?', 'Yes, I am going now.'], answer: 1, explain: '"How is it going?" = "How are you?", đáp bằng "Pretty good / Not bad, thanks!"' }
    ]
  },
  {
    id: 'comm-3',
    category: 'daily',
    icon: '🍽️',
    title: 'Gọi đồ uống & Đặt món tại quán cà phê / nhà hàng',
    subtitle: 'Tự tin gọi món, tùy chỉnh đồ uống và thanh toán lịch sự',
    vocab: [
      { word: 'menu', ipa: '/ˈmenjuː/', meaning: 'thực đơn' },
      { word: 'recommend', ipa: '/ˌrekəˈmend/', meaning: 'gợi ý, đề xuất' },
      { word: 'less sugar', ipa: '/les ˈʃʊɡə(r)/', meaning: 'ít đường' },
      { word: 'for here or to go', ipa: '/fɔː hɪə ɔː tuː ɡəʊ/', meaning: 'dùng tại chỗ hay mang đi' },
      { word: 'allergic to', ipa: '/əˈlɜːdʒɪk tuː/', meaning: 'dị ứng với' },
      { word: 'the bill / check', ipa: '/ðə bɪl/', meaning: 'hóa đơn thanh toán' }
    ],
    patterns: [
      { en: 'Can I have an iced latte with less sugar, please?', vi: 'Cho mình một ly latte đá ít đường nhé?', note: 'Dùng "Can I have..." hoặc "I\'d like..." thay vì "Give me..." để lịch sự.' },
      { en: 'What do you recommend here?', vi: 'Ở đây bạn gợi ý món nào ngon ạ?', note: 'Rất tiện khi lần đầu vào quán mới.' },
      { en: "I'll have it to go, please.", vi: 'Mình mang đi nhé.', note: 'Ở Anh hay nói "take away", ở Mỹ hay nói "to go".' },
      { en: "I'm allergic to peanuts. Does this dish have any?", vi: 'Mình bị dị ứng đậu phộng. Món này có đậu phộng không?', note: 'Câu cực quan trọng khi ăn uống ở nước ngoài.' },
      { en: 'Excuse me, could we have the bill, please?', vi: 'Xin lỗi, cho tụi mình xin hóa đơn nhé?', note: 'Lịch sự và rõ ràng khi muốn tính tiền.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi! What can I get for you today?', vi: 'Chào bạn! Hôm nay bạn muốn gọi gì ạ?' },
      { speaker: 'B', en: 'Can I have an iced Americano with less ice, please?', vi: 'Cho mình một ly Americano đá ít đá nhé?' },
      { speaker: 'A', en: 'Sure! Is that for here or to go?', vi: 'Vâng ạ! Bạn dùng tại chỗ hay mang đi?' },
      { speaker: 'B', en: 'To go, please. Can I pay by card?', vi: 'Mình mang đi nhé. Mình trả bằng thẻ được không?' }
    ],
    quiz: [
      { q: 'Cách gọi món nào lịch sự và tự nhiên nhất?', options: ['Give me one coffee.', 'I want coffee now.', 'Can I have an iced coffee, please?'], answer: 2, explain: '"Can I have ... please?" lịch sự hơn nhiều so với "Give me" hay "I want".' },
      { q: 'Nhân viên hỏi "For here or to go?", nếu bạn muốn mang về bạn nói:', options: ['To go, please.', 'For go, please.', 'At home, please.'], answer: 0, explain: '"To go" (Mỹ) hoặc "Take away" (Anh) đều nghĩa là mang đi.' },
      { q: 'Khi muốn xin hóa đơn thanh toán, bạn nói:', options: ['Give me money.', 'Could we have the bill, please?', 'How much is the menu?'], answer: 1, explain: '"Could we have the bill/check, please?" là mẫu câu chuẩn để tính tiền.' }
    ]
  },
  {
    id: 'comm-4',
    category: 'office',
    icon: '📧',
    title: 'Viết & trả lời Email cơ bản',
    subtitle: 'Mở đầu chuyên nghiệp, gửi file đính kèm và kết thư lịch sự',
    vocab: [
      { word: 'attach', ipa: '/əˈtætʃ/', meaning: 'đính kèm (tệp tin)' },
      { word: 'regarding', ipa: '/rɪˈɡɑːdɪŋ/', meaning: 'về việc, liên quan đến' },
      { word: 'in advance', ipa: '/ɪn ədˈvɑːns/', meaning: 'trước (cảm ơn trước)' },
      { word: 'let me know', ipa: '/let miː nəʊ/', meaning: 'cho tôi biết nhé' },
      { word: 'as soon as possible', ipa: '/æz suːn æz ˈpɒsəbl/', meaning: 'càng sớm càng tốt' },
      { word: 'best regards', ipa: '/best rɪˈɡɑːdz/', meaning: 'trân trọng' }
    ],
    patterns: [
      { en: 'I hope this email finds you well.', vi: 'Hy vọng bạn đang có một tuần/ngày tốt lành.', note: 'Câu mở đầu email công việc rất phổ biến và lịch sự.' },
      { en: 'I am writing regarding [Topic].', vi: 'Tôi viết email này về việc [Chủ đề].', note: 'Đi thẳng vào mục đích email ngay câu đầu.' },
      { en: 'Please find the attached [file/report] for your review.', vi: 'Vui lòng xem [file/báo cáo] đính kèm để kiểm tra.', note: 'Mẫu câu chuẩn khi gửi file đính kèm.' },
      { en: 'Please let me know if you have any questions.', vi: 'Vui lòng cho tôi biết nếu bạn có bất kỳ câu hỏi nào.', note: 'Câu kết mở, tạo cảm giác sẵn sàng hỗ trợ.' },
      { en: 'Thank you in advance for your help.', vi: 'Cảm ơn bạn trước vì sự hỗ trợ.', note: 'Dùng khi bạn nhờ ai đó xử lý một việc qua email.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi Nam, did you get my email regarding the monthly report?', vi: 'Chào Nam, bạn nhận được email mình gửi về báo cáo tháng chưa?' },
      { speaker: 'B', en: 'Yes, I saw it! Thanks for sending the attached file.', vi: 'Rồi, mình thấy rồi! Cảm ơn bạn đã gửi file đính kèm nhé.' },
      { speaker: 'A', en: 'Great. Please let me know if anything needs to be updated.', vi: 'Tuyệt. Có gì cần cập nhật bạn cứ báo mình biết nhé.' },
      { speaker: 'B', en: "Will do! I'll reply with my feedback before 4 p.m.", vi: 'Ok bạn! Mình sẽ trả lời kèm góp ý trước 4 giờ chiều.' }
    ],
    quiz: [
      { q: 'Mẫu câu nào dùng để báo có file đính kèm trong email?', options: ['Please find the attached file.', 'Please see my pocket file.', 'I put a file in email.'], answer: 0, explain: '"Please find the attached..." là cụm chuẩn trong email công sở.' },
      { q: 'Từ "regarding" trong email có nghĩa là gì?', options: ['Cảm ơn', 'Liên quan đến / Về việc', 'Xin lỗi'], answer: 1, explain: '"Regarding" = "about" nhưng trang trọng hơn, rất hợp viết email.' },
      { q: 'Cụm nào phù hợp để ký tên cuối email công việc?', options: ['See you later!', 'Bye bye!', 'Best regards,'], answer: 2, explain: '"Best regards," hoặc "Kind regards," là cách kết email lịch sự, chuyên nghiệp.' }
    ]
  },
  {
    id: 'comm-5',
    category: 'daily',
    icon: '🗺️',
    title: 'Hỏi đường & Chỉ đường cơ bản',
    subtitle: 'Hỏi vị trí địa điểm và hiểu hướng dẫn rẽ trái, rẽ phải nhanh chóng',
    vocab: [
      { word: 'go straight', ipa: '/ɡəʊ streɪt/', meaning: 'đi thẳng' },
      { word: 'turn left / right', ipa: '/tɜːn left/', meaning: 'rẽ trái / rẽ phải' },
      { word: 'traffic lights', ipa: '/ˈtræfɪk laɪts/', meaning: 'đèn giao thông' },
      { word: 'on the corner', ipa: '/ɒn ðə ˈkɔːnə(r)/', meaning: 'ở góc đường' },
      { word: 'across from', ipa: '/əˈkrɒs frɒm/', meaning: 'đối diện với' },
      { word: 'walking distance', ipa: '/ˈwɔːkɪŋ ˈdɪstəns/', meaning: 'khoảng cách đi bộ được' }
    ],
    patterns: [
      { en: 'Excuse me, how do I get to [Place]?', vi: 'Xin lỗi, cho mình hỏi đường tới [Địa điểm] đi thế nào ạ?', note: 'Luôn bắt đầu bằng "Excuse me" khi hỏi người lạ.' },
      { en: 'Is there a [bank/pharmacy] near here?', vi: 'Gần đây có [ngân hàng/nhà thuốc] nào không ạ?', note: 'Dùng khi cần tìm loại địa điểm nói chung.' },
      { en: 'Go straight for two blocks, then turn right.', vi: 'Đi thẳng 2 dãy nhà rồi rẽ phải.', note: '"Block" là một đoạn phố giữa hai ngã tư.' },
      { en: "It's right next to the post office, on your left.", vi: 'Nó nằm ngay cạnh bưu điện, phía bên trái của bạn.', note: 'Kết hợp mốc dễ thấy giúp người nghe dễ hình dung.' },
      { en: 'How long does it take to walk there?', vi: 'Đi bộ tới đó mất bao lâu ạ?', note: 'Hỏi thời gian di chuyển để biết nên đi bộ hay bắt xe.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Excuse me, how do I get to the nearest subway station?', vi: 'Xin lỗi, cho mình hỏi đường tới ga tàu điện ngầm gần nhất ạ?' },
      { speaker: 'B', en: 'Go straight down this street and turn left at the traffic lights.', vi: 'Bạn cứ đi thẳng con đường này rồi rẽ trái ở đèn giao thông.' },
      { speaker: 'A', en: 'Got it. How long does it take to walk there?', vi: 'Mình hiểu rồi. Đi bộ tới đó mất khoảng bao lâu ạ?' },
      { speaker: 'B', en: "About five minutes. You can't miss it!", vi: 'Khoảng 5 phút thôi. Bạn sẽ thấy ngay, không lạc được đâu!' }
    ],
    quiz: [
      { q: 'Muốn hỏi đường đến bảo tàng, câu nào tự nhiên nhất?', options: ['Tell me museum!', 'Excuse me, how do I get to the museum?', 'Where is walking museum?'], answer: 1, explain: '"Excuse me, how do I get to + địa điểm?" là mẫu câu chuẩn nhất.' },
      { q: 'Câu "You can\'t miss it!" khi chỉ đường có nghĩa là gì?', options: ['Bạn không được nhớ nó', 'Chỗ đó rất dễ thấy, không thể đi lố được', 'Bạn bị trễ rồi'], answer: 1, explain: '"You can\'t miss it" nghĩa là địa điểm đó rất nổi bật, dễ nhận ra.' },
      { q: '"Across from the park" nghĩa là gì?', options: ['Ở trong công viên', 'Sau lưng công viên', 'Đối diện công viên'], answer: 2, explain: '"Across from" = "opposite", nghĩa là ở phía đối diện bên kia đường.' }
    ]
  },
  {
    id: 'comm-6',
    category: 'office',
    icon: '📅',
    title: 'Hẹn lịch họp & Đổi lịch họp lịch sự',
    subtitle: 'Đề xuất khung giờ trống và dời lịch mà vẫn chuyên nghiệp',
    vocab: [
      { word: 'available', ipa: '/əˈveɪləbl/', meaning: 'rảnh, có mặt được' },
      { word: 'reschedule', ipa: '/ˌriːˈʃedjuːl/', meaning: 'dời lịch, sắp xếp lại lịch' },
      { word: 'calendar invite', ipa: '/ˈkælɪndə ˈɪnvaɪt/', meaning: 'lời mời lịch họp' },
      { word: 'conflict', ipa: '/ˈkɒnflɪkt/', meaning: 'trùng lịch, xung đột lịch' },
      { word: 'confirm', ipa: '/kənˈfɜːm/', meaning: 'xác nhận' },
      { word: 'work for you', ipa: '/wɜːk fɔː juː/', meaning: 'phù hợp / tiện cho bạn' }
    ],
    patterns: [
      { en: 'Are you available for a quick meeting tomorrow morning?', vi: 'Sáng mai bạn có rảnh họp nhanh một chút không?', note: '"Quick meeting" nghe nhẹ nhàng, ít áp lực hơn.' },
      { en: 'Does 2 p.m. on Wednesday work for you?', vi: '2 giờ chiều thứ Tư có tiện cho bạn không?', note: 'Cấu trúc "Does [time] work for you?" cực kỳ thông dụng ở công sở.' },
      { en: "I'm afraid I have a conflict at that time.", vi: 'Tiếc quá, giờ đó mình bị trùng lịch mất rồi.', note: 'Dùng "I\'m afraid" để từ chối mềm mỏng, lịch sự.' },
      { en: 'Could we reschedule our meeting to Thursday instead?', vi: 'Mình có thể dời cuộc họp sang thứ Năm được không?', note: 'Khi xin đổi lịch, luôn chủ động đề xuất giờ thay thế.' },
      { en: "I'll send you a calendar invite shortly.", vi: 'Mình sẽ gửi lời mời lịch họp cho bạn ngay nhé.', note: 'Chốt lịch xong nên gửi calendar invite để cả hai không quên.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi Linh, can we meet tomorrow at 10 a.m. to discuss the plan?', vi: 'Chào Linh, sáng mai 10 giờ tụi mình họp bàn kế hoạch được không?' },
      { speaker: 'B', en: "I'm afraid I have a conflict at 10. Could we reschedule to 2 p.m.?", vi: 'Tiếc quá 10 giờ mình bị trùng lịch rồi. Đổi sang 2 giờ chiều được không?' },
      { speaker: 'A', en: '2 p.m. works for me! Should we meet online or in Room B?', vi: '2 giờ chiều tiện với mình luôn! Họp online hay ở phòng B nhé?' },
      { speaker: 'B', en: "Let's do Room B. I'll send a calendar invite right now.", vi: 'Phòng B đi. Mình gửi lời mời lịch họp ngay đây.' }
    ],
    quiz: [
      { q: 'Câu "Does 3 p.m. work for you?" có nghĩa là gì?', options: ['3 giờ chiều bạn có đi làm không?', '3 giờ chiều có tiện cho bạn không?', 'Bạn làm việc lúc 3 giờ phải không?'], answer: 1, explain: '"Work for someone" khi hẹn lịch nghĩa là khung giờ đó phù hợp với họ.' },
      { q: 'Khi muốn xin dời cuộc họp sang ngày khác, bạn dùng động từ nào?', options: ['reschedule', 'remove', 'repeat'], answer: 0, explain: '"Reschedule" = sắp xếp lại lịch họp sang thời điểm khác.' },
      { q: 'Cách nói bị trùng lịch lịch sự nhất là:', options: ['No, I am busy.', 'I have a conflict at that time.', 'I cannot come, sorry bye.'], answer: 1, explain: '"Have a conflict" là cách nói chuẩn công sở khi hai lịch bị chồng chéo.' }
    ]
  },
  {
    id: 'comm-7',
    category: 'daily',
    icon: '🛍️',
    title: 'Mua sắm, hỏi giá & trả giá lịch sự',
    subtitle: 'Thử đồ, hỏi size, hỏi giá và thương lượng tự tin khi đi mua sắm',
    vocab: [
      { word: 'try on', ipa: '/traɪ ɒn/', meaning: 'mặc thử (quần áo, giày)' },
      { word: 'fitting room', ipa: '/ˈfɪtɪŋ ruːm/', meaning: 'phòng thử đồ' },
      { word: 'on sale', ipa: '/ɒn seɪl/', meaning: 'đang giảm giá' },
      { word: 'discount', ipa: '/ˈdɪskaʊnt/', meaning: 'mức giảm giá, chiết khấu' },
      { word: 'receipt', ipa: '/rɪˈsiːt/', meaning: 'biên lai mua hàng' },
      { word: 'exchange', ipa: '/ɪksˈtʃeɪndʒ/', meaning: 'đổi hàng' }
    ],
    patterns: [
      { en: "I'm just looking, thank you.", vi: 'Mình chỉ đang xem qua thôi, cảm ơn bạn.', note: 'Dùng khi nhân viên hỏi thăm mà bạn chưa cần tư vấn.' },
      { en: 'How much is this jacket?', vi: 'Chiếc áo khoác này bao nhiêu tiền vậy?', note: 'Số ít dùng "is this", số nhiều dùng "are these".' },
      { en: 'Do you have this in a medium size?', vi: 'Mẫu này bạn có size M không?', note: 'Thay bằng small / medium / large hoặc màu sắc khác.' },
      { en: 'Can I try this on? Where is the fitting room?', vi: 'Mình mặc thử cái này được không? Phòng thử đồ ở đâu vậy?', note: 'Câu cực kỳ cần khi mua quần áo.' },
      { en: 'Could you give me a small discount if I buy two?', vi: 'Nếu mình mua hai cái thì bạn giảm giá chút được không?', note: 'Trả giá lịch sự ở chợ hoặc cửa hàng nhỏ.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi! Can I help you find anything today?', vi: 'Chào bạn! Hôm nay mình có thể giúp bạn tìm gì không?' },
      { speaker: 'B', en: 'Yes, please. Do you have this shirt in a larger size?', vi: 'Có ạ. Áo sơ mi này bạn có size lớn hơn không?' },
      { speaker: 'A', en: 'Sure, here is a size L. The fitting room is on the right.', vi: 'Có ạ, đây là size L. Phòng thử đồ ở bên tay phải nhé.' },
      { speaker: 'B', en: 'Thanks! Also, is this item on sale today?', vi: 'Cảm ơn bạn! À, món này hôm nay có giảm giá không?' }
    ],
    quiz: [
      { q: 'Khi nhân viên hỏi thăm nhưng bạn chỉ muốn tự xem đồ, bạn nói:', options: ["I'm just looking, thank you.", "Don't talk to me.", 'I have no money.'], answer: 0, explain: '"I\'m just looking, thanks" là cách từ chối nhẹ nhàng, tự nhiên nhất.' },
      { q: 'Từ "receipt" phát âm đúng là gì và có nghĩa gì?', options: ['/rɪˈsiːt/ - biên lai mua hàng', '/rɪˈsaɪt/ - công thức nấu ăn', '/ˈresəpi/ - hóa đơn điện'], answer: 0, explain: 'Chữ "p" trong "receipt" là âm câm: /rɪˈsiːt/.' },
      { q: 'Muốn hỏi xem có thể mặc thử áo không, bạn dùng cụm nào?', options: ['try up', 'try on', 'try out'], answer: 1, explain: '"Try on" chuyên dùng để mặc thử quần áo, giày dép, mũ.' }
    ]
  },
  {
    id: 'comm-8',
    category: 'office',
    icon: '🎙️',
    title: 'Mở đầu cuộc họp & Phát biểu ý kiến ngắn gọn',
    subtitle: 'Bắt đầu buổi họp đúng trọng tâm và chia sẻ quan điểm rõ ràng',
    vocab: [
      { word: 'agenda', ipa: '/əˈdʒendə/', meaning: 'chương trình / nội dung họp' },
      { word: 'get started', ipa: '/ɡet ˈstɑːtɪd/', meaning: 'bắt đầu' },
      { word: 'point of view', ipa: '/pɔɪnt əv vjuː/', meaning: 'quan điểm, góc nhìn' },
      { word: 'suggest', ipa: '/səˈdʒest/', meaning: 'đề xuất' },
      { word: 'agree with', ipa: '/əˈɡriː wɪð/', meaning: 'đồng ý với' },
      { word: 'brief', ipa: '/briːf/', meaning: 'ngắn gọn' }
    ],
    patterns: [
      { en: "Thanks everyone for joining. Let's get started.", vi: 'Cảm ơn mọi người đã tham gia. Chúng ta bắt đầu nhé.', note: 'Câu mở đầu gọn gàng cho cả họp trực tiếp lẫn online.' },
      { en: "Today's agenda has three main points.", vi: 'Nội dung họp hôm nay có 3 điểm chính.', note: 'Giúp người nghe nắm ngay bố cục buổi họp.' },
      { en: 'In my opinion, we should focus on [Option A].', vi: 'Theo ý kiến của tôi, chúng ta nên tập trung vào [Phương án A].', note: 'Trình bày quan điểm rõ ràng, tự tin.' },
      { en: 'I agree with [Name], and I would like to add one point.', vi: 'Tôi đồng ý với [Tên], và tôi muốn bổ sung thêm một ý.', note: 'Cách nối lời tinh tế trong cuộc họp nhóm.' },
      { en: 'Could I jump in with a quick suggestion?', vi: 'Tôi xin phép xen vào góp một đề xuất nhanh được không?', note: 'Lịch sự khi muốn phát biểu giữa buổi thảo luận.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Thanks everyone for joining on time. Let's get started.", vi: 'Cảm ơn mọi người đã tham gia đúng giờ. Mình bắt đầu nhé.' },
      { speaker: 'B', en: 'Before we begin, could I share a quick update on the client?', vi: 'Trước khi bắt đầu, mình chia sẻ nhanh một cập nhật về khách hàng được không?' },
      { speaker: 'A', en: 'Of course, go ahead! That fits right into our first agenda item.', vi: 'Tất nhiên rồi, bạn nói đi! Rất khớp với mục đầu tiên của cuộc họp luôn.' },
      { speaker: 'B', en: 'In my opinion, we should send them a simple demo this Friday.', vi: 'Theo ý mình, tụi mình nên gửi họ một bản demo đơn giản vào thứ Sáu này.' }
    ],
    quiz: [
      { q: 'Từ "agenda" trong cuộc họp có nghĩa là gì?', options: ['Biên bản họp', 'Danh sách các nội dung sẽ bàn trong cuộc họp', 'Danh sách người vắng mặt'], answer: 1, explain: '"Agenda" là chương trình nghị sự / các đầu mục cần thảo luận.' },
      { q: 'Muốn xin phép phát biểu góp ý lịch sự trong cuộc họp, bạn nói:', options: ['Stop talking, my turn!', 'Could I jump in with a quick suggestion?', 'I want to say something now!'], answer: 1, explain: '"Could I jump in..." là cách xin phát biểu rất tự nhiên và lịch sự.' },
      { q: 'Câu nào dùng để bắt đầu cuộc họp chuyên nghiệp?', options: ["Let's get started.", 'We start now.', 'Begin the talk.'], answer: 0, explain: '"Let\'s get started" ngắn gọn, tự nhiên và chuẩn công sở.' }
    ]
  },
  {
    id: 'comm-9',
    category: 'daily',
    icon: '🌤️',
    title: 'Nói về thời tiết & Bắt chuyện (Small talk)',
    subtitle: 'Phá vỡ sự im lặng một cách tự nhiên ở thang máy, quán cà phê hay sự kiện',
    vocab: [
      { word: 'humid', ipa: '/ˈhjuːmɪd/', meaning: 'ẩm ướt, oi bức' },
      { word: 'forecast', ipa: '/ˈfɔːkɑːst/', meaning: 'dự báo thời tiết' },
      { word: 'chilly', ipa: '/ˈtʃɪli/', meaning: 'se lạnh' },
      { word: 'pouring', ipa: '/ˈpɔːrɪŋ/', meaning: 'mưa như trút nước' },
      { word: 'pleasant', ipa: '/ˈpleznt/', meaning: 'dễ chịu, mát mẻ' },
      { word: 'umbrella', ipa: '/ʌmˈbrelə/', meaning: 'cái ô / dù' }
    ],
    patterns: [
      { en: 'Lovely weather today, isn’t it?', vi: 'Hôm nay trời đẹp quá, bạn nhỉ?', note: 'Câu hỏi đuôi (tag question) mời người kia tiếp lời rất tự nhiên.' },
      { en: "It's so hot and humid outside!", vi: 'Ngoài trời nóng và oi bức quá!', note: 'Mô tả rất đúng kiểu thời tiết mùa hè ở Việt Nam.' },
      { en: 'Did you see the weather forecast for this weekend?', vi: 'Bạn có xem dự báo thời tiết cuối tuần này chưa?', note: 'Dễ chuyển mạch sang hỏi kế hoạch cuối tuần.' },
      { en: "It's pouring outside. Good thing I brought an umbrella.", vi: 'Ngoài trời đang mưa như trút. May mà mình có mang dù.', note: '"Good thing..." = "May quá...".' },
      { en: "I can't wait for the cool weather to arrive.", vi: 'Mình mong trời mát nhanh tới quá.', note: 'Thể hiện cảm xúc tự nhiên khi trò chuyện phiếm.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Phew, it is really hot and humid today, isn’t it?', vi: 'Phù, hôm nay trời nóng và oi thật đấy, bạn nhỉ?' },
      { speaker: 'B', en: 'Tell me about it! I heard it might rain later this afternoon.', vi: 'Chuẩn luôn! Mình nghe nói chiều nay có thể sẽ mưa đấy.' },
      { speaker: 'A', en: 'Oh really? Good thing I brought my umbrella with me.', vi: 'Ồ thật à? May quá mình có mang theo dù.' },
      { speaker: 'B', en: 'Smart move! Hopefully it cools things down a bit.', vi: 'Chuẩn bị kỹ quá! Hy vọng mưa xong trời sẽ mát hơn chút.' }
    ],
    quiz: [
      { q: 'Khi trời mưa rất to như trút nước, bạn dùng từ nào?', options: ['It is chilly.', 'It is pouring.', 'It is humid.'], answer: 1, explain: '"Pouring" (mưa như trút) miêu tả mưa lớn rất sinh động.' },
      { q: 'Cụm "Tell me about it!" trong hội thoại small talk nghĩa là gì?', options: ['Hãy kể cho tôi nghe về nó đi', 'Quá đúng luôn / Tôi hoàn toàn đồng cảm!', 'Tôi không biết gì cả'], answer: 1, explain: '"Tell me about it!" là cách đồng tình cực tự nhiên với điều đối phương vừa nói.' },
      { q: 'Từ "chilly" dùng để chỉ thời tiết như thế nào?', options: ['Nắng gắt', 'Se lạnh', 'Nóng ẩm'], answer: 1, explain: '"Chilly" nghĩa là hơi lạnh / se lạnh.' }
    ]
  },
  {
    id: 'comm-10',
    category: 'office',
    icon: '🤝',
    title: 'Yêu cầu hỗ trợ & Nhờ đồng nghiệp giúp đỡ',
    subtitle: 'Nhờ vả khéo léo, nêu rõ mong muốn và thể hiện sự trân trọng',
    vocab: [
      { word: 'give me a hand', ipa: '/ɡɪv miː ə hænd/', meaning: 'giúp tôi một tay' },
      { word: 'have a minute', ipa: '/hæv ə ˈmɪnɪt/', meaning: 'rảnh một phút không' },
      { word: 'take a look at', ipa: '/teɪk ə lʊk æt/', meaning: 'xem qua giúp' },
      { word: 'stuck on', ipa: '/stʌk ɒn/', meaning: 'đang bị bí / kẹt ở phần nào' },
      { word: 'appreciate', ipa: '/əˈpriːʃieɪt/', meaning: 'trân trọng, cảm kích' },
      { word: 'urgent', ipa: '/ˈɜːdʒənt/', meaning: 'gấp, khẩn cấp' }
    ],
    patterns: [
      { en: 'Hey [Name], do you have a minute? I need a quick hand.', vi: 'Này [Tên], bạn rảnh một phút không? Mình nhờ chút việc.', note: 'Hỏi xem đồng nghiệp có đang bận không trước khi nhờ.' },
      { en: 'Could you take a look at this slide when you have time?', vi: 'Khi nào tiện bạn xem qua giúp mình slide này được không?', note: 'Thêm "when you have time" giúp yêu cầu nhẹ nhàng hơn.' },
      { en: "I'm a bit stuck on this Excel formula. Could you help me?", vi: 'Mình hơi bí công thức Excel này. Bạn giúp mình chút được không?', note: 'Nêu rõ điểm đang kẹt để đồng nghiệp hỗ trợ nhanh.' },
      { en: 'No rush at all — anytime before 5 p.m. is fine.', vi: 'Không gấp đâu — lúc nào trước 5 giờ chiều cũng được.', note: 'Cho biết rõ mức độ ưu tiên để đối phương dễ sắp xếp.' },
      { en: 'I really appreciate your help with this!', vi: 'Mình thực sự rất cảm ơn bạn đã giúp việc này!', note: '"Appreciate" nghe chuyên nghiệp và chân thành hơn chỉ nói "Thanks".' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi Tuan, do you have a minute? I need a hand with this chart.', vi: 'Chào Tuấn, bạn rảnh một phút không? Mình nhờ chút phần biểu đồ này.' },
      { speaker: 'B', en: "Sure! I'm free right now. What are you stuck on?", vi: 'Ok luôn! Giờ mình đang rảnh. Bạn đang bị kẹt chỗ nào?' },
      { speaker: 'A', en: 'The numbers keep showing an error when I update the table.', vi: 'Mỗi lần mình cập nhật bảng là số liệu cứ báo lỗi.' },
      { speaker: 'B', en: 'Let me take a look. Oh, we just need to fix this cell range!', vi: 'Để mình xem qua nhé. À, chỉ cần sửa lại vùng ô này thôi!' }
    ],
    quiz: [
      { q: 'Trước khi nhờ đồng nghiệp giúp việc, bạn nên hỏi câu nào?', options: ['Do you have a minute?', 'Help me now!', 'Why are you busy?'], answer: 0, explain: '"Do you have a minute?" thể hiện sự tôn trọng thời gian của đồng nghiệp.' },
      { q: 'Cụm "I\'m stuck on this task" có nghĩa là gì?', options: ['Tôi đã làm xong việc này', 'Tôi đang bị bí / kẹt ở việc này', 'Tôi rất thích việc này'], answer: 1, explain: '"Be stuck on sth" nghĩa là gặp khó khăn, chưa tìm ra cách xử lý.' },
      { q: 'Nếu việc nhờ không quá gấp, bạn nên thêm câu nào cho đồng nghiệp đỡ áp lực?', options: ['Do it immediately.', 'No rush at all.', 'It is very urgent.'], answer: 1, explain: '"No rush" nghĩa là không cần vội, cứ từ từ làm khi tiện.' }
    ]
  },
  {
    id: 'comm-11',
    category: 'daily',
    icon: '🏨',
    title: 'Đặt phòng khách sạn & Check-in / Check-out',
    subtitle: 'Nhận phòng, hỏi tiện ích khách sạn và trả phòng suôn sẻ khi đi du lịch',
    vocab: [
      { word: 'reservation', ipa: '/ˌrezəˈveɪʃn/', meaning: 'đặt phòng / đặt chỗ trước' },
      { word: 'check in / check out', ipa: '/tʃek ɪn/', meaning: 'nhận phòng / trả phòng' },
      { word: 'key card', ipa: '/kiː kɑːd/', meaning: 'thẻ từ mở phòng' },
      { word: 'breakfast included', ipa: '/ˈbrekfəst ɪnˈkluːdɪd/', meaning: 'đã bao gồm bữa sáng' },
      { word: 'late check-out', ipa: '/leɪt ˈtʃekaʊt/', meaning: 'trả phòng muộn' },
      { word: 'store luggage', ipa: '/stɔː ˈlʌɡɪdʒ/', meaning: 'gửi hành lý' }
    ],
    patterns: [
      { en: "Hi, I'd like to check in. I have a reservation under [Name].", vi: 'Chào bạn, mình muốn nhận phòng. Mình có đặt phòng dưới tên [Tên].', note: 'Cấu trúc "under + tên" cực kỳ tự nhiên khi làm thủ tục.' },
      { en: 'Is breakfast included in the room rate?', vi: 'Giá phòng đã bao gồm bữa sáng chưa ạ?', note: 'Hỏi rõ để tránh bị tính phí thêm.' },
      { en: 'What time is check-out tomorrow?', vi: 'Ngày mai mấy giờ phải trả phòng ạ?', note: 'Nên hỏi ngay lúc check-in để chủ động lịch trình.' },
      { en: 'Could I ask for a late check-out at 1 p.m.?', vi: 'Mình có thể xin trả phòng muộn lúc 1 giờ chiều được không?', note: 'Nhiều khách sạn hỗ trợ miễn phí nếu còn phòng trống.' },
      { en: 'Can I store my luggage here until my flight?', vi: 'Mình có thể gửi hành lý ở đây tới giờ bay được không?', note: 'Rất hữu ích khi đã check-out nhưng tối mới ra sân bay.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Hello! I'd like to check in. I have a reservation under Tran Minh.", vi: 'Xin chào! Mình muốn nhận phòng. Mình đặt phòng dưới tên Trần Minh.' },
      { speaker: 'B', en: 'Welcome, Mr. Tran! May I see your passport, please?', vi: 'Chào mừng anh Trần! Cho em xin hộ chiếu của anh ạ.' },
      { speaker: 'A', en: 'Here you go. By the way, is breakfast included?', vi: 'Đây ạ. Nhân tiện, phòng này có kèm bữa sáng không?' },
      { speaker: 'B', en: "Yes, it's served from 6:30 to 10 a.m. Here is your key card for room 504.", vi: 'Có ạ, bữa sáng phục vụ từ 6:30 đến 10 giờ. Đây là thẻ phòng 504 của anh.' }
    ],
    quiz: [
      { q: 'Khi đến quầy lễ tân nhận phòng đã đặt trước, bạn nói:', options: ['I have a reservation under my name.', 'I want to sleep now.', 'Give me room key.'], answer: 0, explain: '"Have a reservation under [Name]" là câu chuẩn khi check-in.' },
      { q: 'Nếu bạn muốn gửi vali lại khách sạn sau khi trả phòng, bạn dùng cụm nào?', options: ['throw my luggage', 'store my luggage', 'sell my luggage'], answer: 1, explain: '"Store luggage" / "leave luggage" nghĩa là gửi hành lý tại quầy lễ tân.' },
      { q: '"Breakfast included" trên xác nhận đặt phòng có nghĩa là gì?', options: ['Không có bữa sáng', 'Bữa sáng tính tiền riêng', 'Giá phòng đã bao gồm bữa sáng'], answer: 2, explain: '"Included" nghĩa là đã được tính gộp trong giá phòng.' }
    ]
  },
  {
    id: 'comm-12',
    category: 'office',
    icon: '📊',
    title: 'Báo cáo tiến độ công việc hằng ngày (Daily stand-up)',
    subtitle: 'Cập nhật nhanh việc đã làm, việc hôm nay và khó khăn gặp phải',
    vocab: [
      { word: 'on track', ipa: '/ɒn træk/', meaning: 'đúng tiến độ' },
      { word: 'wrap up', ipa: '/ræp ʌp/', meaning: 'hoàn tất, chốt lại' },
      { word: 'blocker', ipa: '/ˈblɒkə(r)/', meaning: 'vấn đề gây cản trở / kẹt' },
      { word: 'in progress', ipa: '/ɪn ˈprəʊɡres/', meaning: 'đang thực hiện' },
      { word: 'priority', ipa: '/praɪˈɒrəti/', meaning: 'ưu tiên hàng đầu' },
      { word: 'update', ipa: '/ˈʌpdeɪt/', meaning: 'cập nhật thông tin' }
    ],
    patterns: [
      { en: 'Yesterday, I finished [Task A] and sent it to the team.', vi: 'Hôm qua mình đã làm xong [Việc A] và gửi cho nhóm.', note: 'Cấu trúc Daily Stand-up chuẩn: Quá khứ (Yesterday) → Hiện tại (Today) → Khó khăn (Blocker).' },
      { en: "Today, I'm working on [Task B].", vi: 'Hôm nay mình đang làm [Việc B].', note: 'Dùng thì hiện tại tiếp diễn cho việc đang triển khai.' },
      { en: 'Everything is on track for Friday.', vi: 'Mọi thứ đều đang đúng tiến độ cho thứ Sáu.', note: 'Cụm "on track" rất được ưa chuộng trong báo cáo công việc.' },
      { en: "I have one blocker: I'm waiting for approval from [Team/Name].", vi: 'Mình có một điểm kẹt: mình đang chờ duyệt từ [Nhóm/Tên].', note: 'Nêu rõ blocker giúp quản lý hỗ trợ gỡ vướng nhanh.' },
      { en: 'No blockers on my side. Thanks!', vi: 'Bên mình không có vướng mắc gì. Cảm ơn mọi người!', note: 'Câu kết ngắn gọn, chuyên nghiệp khi kết thúc lượt báo cáo.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Hi Mai, it's your turn for the daily update!", vi: 'Chào Mai, đến lượt bạn báo cáo tiến độ hôm nay nhé!' },
      { speaker: 'B', en: 'Thanks! Yesterday I wrapped up the client slides. Today I am working on the budget sheet.', vi: 'Cảm ơn! Hôm qua mình đã chốt xong slide khách hàng. Hôm nay mình làm bảng ngân sách.' },
      { speaker: 'A', en: 'Awesome. Are you on track for tomorrow afternoon?', vi: 'Tuyệt. Bạn có kịp tiến độ cho chiều mai không?' },
      { speaker: 'B', en: "Yes, everything is on track and no blockers on my side.", vi: 'Có, mọi thứ đang đúng tiến độ và bên mình không có vướng mắc gì.' }
    ],
    quiz: [
      { q: 'Cụm "on track" trong báo cáo công việc có nghĩa là gì?', options: ['Bị trễ hạn', 'Đang đúng tiến độ', 'Đã hủy dự án'], answer: 1, explain: '"On track" nghĩa là mọi việc diễn ra đúng kế hoạch, đúng tiến độ.' },
      { q: 'Trong buổi stand-up, "blocker" chỉ điều gì?', options: ['Người quản lý dự án', 'Vấn đề đang làm bạn bị kẹt, chưa làm tiếp được', 'Lịch nghỉ lễ'], answer: 1, explain: '"Blocker" là rào cản hoặc đầu việc bị tắc cần người khác hỗ trợ.' },
      { q: 'Động từ "wrap up a task" có nghĩa là:', options: ['Bắt đầu một việc mới', 'Trì hoãn công việc', 'Hoàn tất, chốt xong công việc'], answer: 2, explain: '"Wrap up" nghĩa là gói ghém, hoàn thiện phần cuối của một việc.' }
    ]
  },
  {
    id: 'comm-13',
    category: 'daily',
    icon: '✈️',
    title: 'Làm thủ tục sân bay & Hỏi thông tin chuyến bay',
    subtitle: 'Gửi hành lý, chọn chỗ ngồi và hỏi cổng lên máy bay dễ dàng',
    vocab: [
      { word: 'boarding pass', ipa: '/ˈbɔːdɪŋ pɑːs/', meaning: 'thẻ lên máy bay' },
      { word: 'window / aisle seat', ipa: '/ˈwɪndəʊ siːt/', meaning: 'ghế cạnh cửa sổ / ghế lối đi' },
      { word: 'carry-on bag', ipa: '/ˈkæri ɒn bæɡ/', meaning: 'hành lý xách tay' },
      { word: 'check-in luggage', ipa: '/tʃek ɪn ˈlʌɡɪdʒ/', meaning: 'hành lý ký gửi' },
      { word: 'boarding gate', ipa: '/ˈbɔːdɪŋ ɡeɪt/', meaning: 'cổng lên máy bay' },
      { word: 'delayed', ipa: '/dɪˈleɪd/', meaning: 'bị hoãn, trễ chuyến' }
    ],
    patterns: [
      { en: 'Could I have a window seat, please?', vi: 'Cho mình xin ghế cạnh cửa sổ được không ạ?', note: 'Muốn ngồi lối đi thì thay bằng "an aisle seat" (/aɪl/).' },
      { en: 'I only have this carry-on bag.', vi: 'Mình chỉ có túi hành lý xách tay này thôi.', note: 'Nói khi bạn không có hành lý ký gửi.' },
      { en: 'Which gate does flight [VN123] depart from?', vi: 'Chuyến bay [VN123] khởi hành từ cổng nào ạ?', note: 'Dùng khi bảng điện tử chưa rõ hoặc bạn cần kiểm tra lại.' },
      { en: 'What time does boarding start?', vi: 'Mấy giờ bắt đầu lên máy bay ạ?', note: 'Giờ lên máy bay (boarding) luôn sớm hơn giờ cất cánh 30–45 phút.' },
      { en: 'Excuse me, is my flight on time or delayed?', vi: 'Xin lỗi, chuyến bay của mình đúng giờ hay bị trễ vậy ạ?', note: '"On time" = đúng giờ, "delayed" = bị hoãn.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Good morning! Passport and ticket, please. Are you checking any bags?', vi: 'Chào buổi sáng! Cho mình xem hộ chiếu và vé ạ. Bạn có ký gửi hành lý không?' },
      { speaker: 'B', en: 'Just one suitcase. Could I have an aisle seat, please?', vi: 'Chỉ một vali thôi ạ. Cho mình xin ghế cạnh lối đi nhé?' },
      { speaker: 'A', en: 'Sure! Here is your boarding pass. Your flight departs from Gate 14.', vi: 'Được ạ! Đây là thẻ lên máy bay. Chuyến bay khởi hành từ cổng 14.' },
      { speaker: 'B', en: 'Thank you! What time does boarding begin?', vi: 'Cảm ơn bạn! Mấy giờ thì bắt đầu lên máy bay ạ?' }
    ],
    quiz: [
      { q: 'Hành lý xách tay mang lên khoang máy bay gọi là gì?', options: ['carry-on bag', 'heavy box', 'sleeping bag'], answer: 0, explain: '"Carry-on bag" (hoặc hand luggage) là hành lý xách tay.' },
      { q: 'Từ "aisle seat" phát âm thế nào và nghĩa là gì?', options: ['/aɪl siːt/ - ghế cạnh lối đi', '/eɪs siːt/ - ghế hạng thương gia', '/ɔːl siːt/ - ghế hàng đầu'], answer: 0, explain: 'Chữ "s" trong "aisle" là âm câm: /aɪl/.' },
      { q: 'Chuyến bay bị hoãn so với giờ dự kiến gọi là:', options: ['on time', 'delayed', 'landed'], answer: 1, explain: '"Delayed" nghĩa là bị chậm/hoãn chuyến.' }
    ]
  },
  {
    id: 'comm-14',
    category: 'office',
    icon: '🏡',
    title: 'Xin phép nghỉ phép / đi muộn / làm việc từ xa (WFH)',
    subtitle: 'Thông báo rõ ràng, lịch sự và thể hiện trách nhiệm với công việc',
    vocab: [
      { word: 'day off', ipa: '/deɪ ɒf/', meaning: 'ngày nghỉ phép' },
      { word: 'sick leave', ipa: '/sɪk liːv/', meaning: 'nghỉ ốm' },
      { word: 'work from home', ipa: '/wɜːk frɒm həʊm/', meaning: 'làm việc từ xa tại nhà (WFH)' },
      { word: 'running late', ipa: '/ˈrʌnɪŋ leɪt/', meaning: 'đang bị trễ giờ' },
      { word: 'reachable', ipa: '/ˈriːtʃəbl/', meaning: 'có thể liên lạc được' },
      { word: 'hand over', ipa: '/hænd ˈəʊvə(r)/', meaning: 'bàn giao công việc' }
    ],
    patterns: [
      { en: 'Hi [Manager], I’m not feeling well today. Could I take a sick day?', vi: 'Chào anh/chị [Sếp], hôm nay em không được khỏe. Em xin nghỉ ốm hôm nay được không ạ?', note: 'Nên báo sớm trước giờ làm để nhóm chủ động sắp xếp.' },
      { en: "I'd like to request a day off next Friday for personal matters.", vi: 'Em muốn xin nghỉ phép thứ Sáu tuần sau vì việc cá nhân.', note: '"Personal matters" là cách nói lịch sự, không cần kể quá chi tiết.' },
      { en: 'Would it be okay if I work from home tomorrow?', vi: 'Ngày mai em làm việc tại nhà có được không ạ?', note: '"Would it be okay if..." rất lịch sự khi xin phép.' },
      { en: "Sorry, I'm running about 15 minutes late due to heavy traffic.", vi: 'Xin lỗi mọi người, mình bị trễ khoảng 15 phút do kẹt xe.', note: 'Luôn báo rõ dự kiến trễ bao lâu.' },
      { en: "I'll still be reachable on Slack for anything urgent.", vi: 'Mình vẫn online trên Slack nếu có việc gì gấp nhé.', note: 'Tạo sự yên tâm cho sếp và đồng đội khi WFH hoặc nghỉ.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi John, would it be okay if I work from home this Thursday?', vi: 'Chào John, thứ Năm này mình làm việc tại nhà có được không?' },
      { speaker: 'B', en: 'Sure, no problem! Do you have any in-person meetings that day?', vi: 'Được chứ, không vấn đề gì! Hôm đó bạn có cuộc họp trực tiếp nào không?' },
      { speaker: 'A', en: "No, all my calls are online, and I'll be fully reachable on Teams.", vi: 'Không, tất cả cuộc họp đều online và mình sẽ luôn trực trên Teams.' },
      { speaker: 'B', en: 'Sounds great. Thanks for letting me know in advance!', vi: 'Nghe ổn đấy. Cảm ơn bạn đã báo trước nhé!' }
    ],
    quiz: [
      { q: 'Khi bị kẹt xe và sắp đến công ty muộn 10 phút, bạn nhắn:', options: ["I'm running 10 minutes late due to traffic.", 'I run fast 10 minutes.', 'I am lazy today.'], answer: 0, explain: '"Be running late" là cụm tự nhiên nhất để báo đang bị trễ giờ.' },
      { q: 'Muốn nói bạn vẫn liên lạc được qua tin nhắn nếu có việc gấp, bạn dùng từ nào?', options: ['reachable', 'broken', 'hidden'], answer: 0, explain: '"Reachable" nghĩa là có thể liên hệ được.' },
      { q: 'Câu nào lịch sự nhất khi xin làm việc tại nhà?', options: ['I will stay home tomorrow.', 'Would it be okay if I work from home tomorrow?', 'I do not want to go to office.'], answer: 1, explain: '"Would it be okay if..." thể hiện sự tôn trọng và chuyên nghiệp.' }
    ]
  },
  {
    id: 'comm-15',
    category: 'daily',
    icon: '🎸',
    title: 'Nói về sở thích & Kế hoạch cuối tuần',
    subtitle: 'Chia sẻ điều bạn thích làm và rủ bạn bè đi chơi cuối tuần',
    vocab: [
      { word: 'in my free time', ipa: '/ɪn maɪ friː taɪm/', meaning: 'vào thời gian rảnh' },
      { word: 'be into', ipa: '/biː ˈɪntuː/', meaning: 'rất thích, đam mê' },
      { word: 'hang out', ipa: '/hæŋ aʊt/', meaning: 'đi chơi, tụ tập' },
      { word: 'chill out', ipa: '/tʃɪl aʊt/', meaning: 'thư giãn, nghỉ ngơi' },
      { word: 'work out', ipa: '/wɜːk aʊt/', meaning: 'tập thể dục, tập gym' },
      { word: 'plan to', ipa: '/plæn tuː/', meaning: 'dự định làm gì' }
    ],
    patterns: [
      { en: 'In my free time, I love [watching movies / playing badminton].', vi: 'Lúc rảnh mình thích [xem phim / đánh cầu lông].', note: 'Sau love / enjoy / like dùng động từ thêm -ing.' },
      { en: "I'm really into photography these days.", vi: 'Dạo này mình cực kỳ thích chụp ảnh.', note: '"Be really into + N/V-ing" tự nhiên hơn nhiều so với chỉ nói "I like".' },
      { en: 'Do you have any plans for the weekend?', vi: 'Cuối tuần này bạn có kế hoạch gì chưa?', note: 'Câu mở đầu tuyệt vời vào thứ Năm hoặc thứ Sáu.' },
      { en: "I'm planning to hang out with friends and grab dinner.", vi: 'Mình định đi chơi với bạn bè rồi ăn tối.', note: 'Dùng "be planning to" hoặc "be going to" cho dự định.' },
      { en: 'I just want to stay home and chill out.', vi: 'Mình chỉ muốn ở nhà nghỉ ngơi thư giãn thôi.', note: 'Rất hay dùng sau một tuần làm việc căng thẳng.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hey, do you have any plans for this weekend?', vi: 'Này, cuối tuần này bạn có kế hoạch gì chưa?' },
      { speaker: 'B', en: "On Saturday morning I'm going to work out, then hang out at a cafe. You?", vi: 'Sáng thứ Bảy mình đi tập thể dục rồi ra quán cà phê chơi. Còn bạn?' },
      { speaker: 'A', en: "Nothing big! I'm really into cooking lately, so I'll try a new recipe.", vi: 'Không có gì lớn đâu! Dạo này mình mê nấu ăn nên sẽ thử món mới.' },
      { speaker: 'B', en: 'Nice! Send me a photo when you make it!', vi: 'Hay quá! Nấu xong gửi ảnh mình xem với nhé!' }
    ],
    quiz: [
      { q: 'Câu "I\'m really into hiking" có nghĩa là gì?', options: ['Tôi rất ghét leo núi', 'Tôi rất đam mê đi bộ leo núi', 'Tôi chưa từng leo núi'], answer: 1, explain: '"Be into sth" = rất thích, có hứng thú lớn với điều gì.' },
      { q: 'Cụm động từ "hang out with friends" nghĩa là:', options: ['Cãi nhau với bạn', 'Đi chơi, tụ tập với bạn bè', 'Gọi điện cho bạn'], answer: 1, explain: '"Hang out" là từ giao tiếp cực phổ biến nghĩa là đi chơi thư giãn.' },
      { q: 'Hoàn thành câu: "In my free time, I enjoy _____ music."', options: ['listen to', 'listening to', 'to listening'], answer: 1, explain: 'Sau "enjoy" luôn dùng động từ dạng V-ing: "enjoy listening to".' }
    ]
  },
  {
    id: 'comm-16',
    category: 'office',
    icon: '📞',
    title: 'Nghe điện thoại văn phòng & Chuyển máy / Nhắn tin lại',
    subtitle: 'Trả lời điện thoại công việc chuyên nghiệp và ghi lại lời nhắn chính xác',
    vocab: [
      { word: 'speaking', ipa: '/ˈspiːkɪŋ/', meaning: 'tôi đang nghe đây (khi xưng tên)' },
      { word: 'hold on', ipa: '/həʊld ɒn/', meaning: 'giữ máy chờ một lát' },
      { word: 'put through', ipa: '/pʊt θruː/', meaning: 'chuyển máy cho ai' },
      { word: 'leave a message', ipa: '/liːv ə ˈmesɪdʒ/', meaning: 'để lại lời nhắn' },
      { word: 'call back', ipa: '/kɔːl bæk/', meaning: 'gọi lại' },
      { word: 'extension', ipa: '/ɪkˈstenʃn/', meaning: 'số máy lẻ nội bộ' }
    ],
    patterns: [
      { en: 'Hello, [Company Name], [Your Name] speaking. How can I help you?', vi: 'Xin chào, công ty [Tên], tôi là [Tên] đang nghe. Tôi có thể giúp gì cho bạn?', note: 'Mẫu chào điện thoại công sở chuẩn và lịch sự.' },
      { en: 'May I ask who is calling, please?', vi: 'Cho hỏi ai đang gọi đến vậy ạ?', note: 'Lịch sự hơn nhiều so với "Who are you?".' },
      { en: 'Hold on a moment, I will put you through to [Name].', vi: 'Vui lòng giữ máy một chút, tôi sẽ chuyển máy cho [Tên].', note: '"Put someone through" = nối máy/chuyển máy.' },
      { en: "I'm sorry, she is in a meeting right now. Can I take a message?", vi: 'Xin lỗi, chị ấy đang họp lúc này. Tôi có thể ghi lại lời nhắn không?', note: 'Chủ động ghi lại tên, số điện thoại và nội dung nhắn.' },
      { en: 'Could you ask him to call me back when he is free?', vi: 'Bạn nhắn anh ấy gọi lại cho tôi khi rảnh giúp tôi nhé?', note: 'Dùng khi bạn là người gọi và đối phương bận.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Good afternoon, Apex Solutions, Linh speaking. How may I help you?', vi: 'Chào buổi chiều, Apex Solutions, Linh xin nghe. Tôi có thể giúp gì ạ?' },
      { speaker: 'B', en: 'Hi Linh, this is Mark from Bright Tech. Could I speak to Mr. Hung?', vi: 'Chào Linh, mình là Mark từ Bright Tech. Cho mình gặp anh Hùng được không?' },
      { speaker: 'A', en: "I'm sorry, Mr. Hung is in a meeting right now. Would you like to leave a message?", vi: 'Xin lỗi, anh Hùng hiện đang họp. Anh có muốn để lại lời nhắn không ạ?' },
      { speaker: 'B', en: 'Yes, please ask him to call me back about the contract today.', vi: 'Vâng, nhờ bạn nhắn anh ấy gọi lại cho mình về hợp đồng trong hôm nay nhé.' }
    ],
    quiz: [
      { q: 'Khi muốn hỏi tên người gọi đến một cách lịch sự qua điện thoại, bạn nói:', options: ['Who are you?', 'May I ask who is calling, please?', 'What is your name now?'], answer: 1, explain: '"May I ask who is calling?" là cách hỏi chuẩn mực trên điện thoại.' },
      { q: 'Cụm "put you through" khi nghe điện thoại nghĩa là:', options: ['Cúp máy', 'Chuyển máy / nối máy cho người cần gặp', 'Gọi nhầm số'], answer: 1, explain: '"Put someone through to..." nghĩa là nối cuộc gọi tới máy của ai đó.' },
      { q: 'Muốn nhờ người gọi chờ một lát trên điện thoại, bạn nói:', options: ['Hold on a moment, please.', 'Stop talking now.', 'Wait outside, please.'], answer: 0, explain: '"Hold on a moment" / "Please hold" dùng để nhờ khách giữ máy.' }
    ]
  },
  {
    id: 'comm-17',
    category: 'daily',
    icon: '🩺',
    title: 'Đi khám bệnh & Mô tả triệu chứng cơ bản',
    subtitle: 'Nói rõ triệu chứng đau, sốt, ho và hiểu hướng dẫn uống thuốc của bác sĩ',
    vocab: [
      { word: 'symptom', ipa: '/ˈsɪmptəm/', meaning: 'triệu chứng' },
      { word: 'sore throat', ipa: '/sɔː θrəʊt/', meaning: 'đau họng' },
      { word: 'fever', ipa: '/ˈfiːvə(r)/', meaning: 'cơn sốt' },
      { word: 'headache', ipa: '/ˈhedeɪk/', meaning: 'đau đầu' },
      { word: 'prescription', ipa: '/prɪˈskrɪpʃn/', meaning: 'đơn thuốc của bác sĩ' },
      { word: 'pharmacy', ipa: '/ˈfɑːməsi/', meaning: 'hiệu thuốc, nhà thuốc' }
    ],
    patterns: [
      { en: "I'm not feeling well. I have a fever and a sore throat.", vi: 'Tôi thấy trong người không khỏe. Tôi bị sốt và đau họng.', note: 'Dùng "have a + triệu chứng" (a headache, a cough, a cold).' },
      { en: 'It started two days ago.', vi: 'Triệu chứng bắt đầu từ hai ngày trước.', note: 'Bác sĩ luôn hỏi bạn bị từ bao giờ.' },
      { en: 'My stomach hurts when I eat.', vi: 'Bụng tôi bị đau mỗi khi ăn.', note: 'Cấu trúc "[Bộ phận] + hurts" rất dễ dùng để chỉ chỗ đau.' },
      { en: 'How often should I take this medicine?', vi: 'Tôi nên uống thuốc này bao nhiêu lần một ngày ạ?', note: 'Hỏi kỹ liều dùng và uống trước hay sau bữa ăn.' },
      { en: 'Take one tablet twice a day after meals.', vi: 'Uống một viên, ngày hai lần sau bữa ăn.', note: 'Câu hướng dẫn rất hay gặp trên toa thuốc.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hello! What brings you in today?', vi: 'Chào bạn! Hôm nay bạn gặp vấn đề gì về sức khỏe vậy?' },
      { speaker: 'B', en: "I have a bad headache and a sore throat. I think I've caught a cold.", vi: 'Tôi bị đau đầu nặng và đau họng. Tôi nghĩ mình bị cảm rồi.' },
      { speaker: 'A', en: 'How long have you had these symptoms?', vi: 'Bạn bị các triệu chứng này bao lâu rồi?' },
      { speaker: 'B', en: 'Since yesterday evening. Do I need a prescription for medicine?', vi: 'Từ tối hôm qua ạ. Tôi có cần đơn thuốc để mua thuốc không bác sĩ?' }
    ],
    quiz: [
      { q: 'Muốn nói "Tôi bị đau họng", câu nào đúng?', options: ['I have a sore throat.', 'I am throat pain.', 'I have sick neck.'], answer: 0, explain: '"Have a sore throat" là cụm cố định để nói bị đau họng.' },
      { q: 'Từ "prescription" có nghĩa là gì?', options: ['Phòng cấp cứu', 'Đơn thuốc / toa thuốc', 'Bệnh viện'], answer: 1, explain: '"Prescription" là đơn thuốc bác sĩ kê để bạn ra nhà thuốc mua.' },
      { q: '"Take this twice a day after meals" hướng dẫn bạn điều gì?', options: ['Uống 2 viên trước khi ngủ', 'Uống ngày 2 lần sau bữa ăn', 'Uống 1 lần mỗi tuần'], answer: 1, explain: '"Twice a day" = hai lần một ngày, "after meals" = sau bữa ăn.' }
    ]
  },
  {
    id: 'comm-18',
    category: 'office',
    icon: '💻',
    title: 'Giải quyết sự cố kỹ thuật & Báo lỗi IT cơ bản',
    subtitle: 'Mô tả lỗi máy tính, mạng Wi-Fi, tài khoản để bộ phận IT xử lý nhanh',
    vocab: [
      { word: 'frozen', ipa: '/ˈfrəʊzn/', meaning: 'bị đơ, treo màn hình' },
      { word: 'restart', ipa: '/ˌriːˈstɑːt/', meaning: 'khởi động lại' },
      { word: 'error message', ipa: '/ˈerə ˈmesɪdʒ/', meaning: 'thông báo lỗi' },
      { word: 'log in', ipa: '/lɒɡ ɪn/', meaning: 'đăng nhập' },
      { word: 'screenshot', ipa: '/ˈskriːnʃɒt/', meaning: 'ảnh chụp màn hình' },
      { word: 'submit a ticket', ipa: '/səbˈmɪt ə ˈtɪkɪt/', meaning: 'gửi yêu cầu hỗ trợ IT' }
    ],
    patterns: [
      { en: "My laptop keeps freezing whenever I open [App].", vi: 'Laptop của mình cứ bị đơ mỗi khi mở [Ứng dụng].', note: '"Keep + V-ing" diễn tả lỗi xảy ra lặp đi lặp lại.' },
      { en: "I can't log in to my company email. It says invalid password.", vi: 'Mình không đăng nhập được email công ty. Nó báo sai mật khẩu.', note: 'Đọc đúng thông báo lỗi giúp IT xử lý nhanh gấp đôi.' },
      { en: 'Have you tried restarting your computer?', vi: 'Bạn đã thử khởi động lại máy tính chưa?', note: 'Câu hỏi đầu tiên IT nào cũng sẽ hỏi!' },
      { en: "I'll send you a screenshot of the error message.", vi: 'Mình sẽ gửi bạn ảnh chụp màn hình thông báo lỗi nhé.', note: 'Gửi screenshot luôn hiệu quả hơn mô tả bằng lời.' },
      { en: 'The Wi-Fi keeps dropping in Meeting Room 2.', vi: 'Wi-Fi ở phòng họp số 2 cứ bị rớt mạng liên tục.', note: '"Drop" = rớt mạng, mất kết nối.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Hi IT team, I can't connect to the office printer this morning.", vi: 'Chào team IT, sáng nay mình không kết nối được với máy in văn phòng.' },
      { speaker: 'B', en: 'Hi! Are you getting any error message on your screen?', vi: 'Chào bạn! Trên màn hình có hiện thông báo lỗi nào không?' },
      { speaker: 'A', en: "Yes, it says 'printer offline'. I already tried restarting my laptop.", vi: 'Có, nó báo "printer offline". Mình đã thử khởi động lại laptop rồi.' },
      { speaker: 'B', en: 'Got it. Please send me a screenshot and I will fix it remotely in 5 minutes.', vi: 'Mình hiểu rồi. Bạn gửi ảnh chụp màn hình nhé, mình xử lý từ xa trong 5 phút.' }
    ],
    quiz: [
      { q: 'Khi màn hình máy tính bị đứng im, không bấm được gì, bạn nói:', options: ['My screen is frozen.', 'My screen is delicious.', 'My screen is walking.'], answer: 0, explain: '"Frozen" (đóng băng) là từ chuẩn để nói máy tính/ứng dụng bị đơ.' },
      { q: 'Cụm "Wi-Fi keeps dropping" có nghĩa là gì?', options: ['Wi-Fi rất nhanh', 'Wi-Fi cứ bị rớt mạng liên tục', 'Wi-Fi đã đổi mật khẩu'], answer: 1, explain: '"Keep dropping" diễn tả kết nối bị ngắt quãng liên tục.' },
      { q: 'Khi IT bảo "Please submit a ticket", bạn cần làm gì?', options: ['Mua vé xem phim', 'Gửi phiếu yêu cầu hỗ trợ lên hệ thống IT', 'Tắt máy đi về'], answer: 1, explain: '"Ticket" trong công sở là phiếu ghi nhận yêu cầu hỗ trợ kỹ thuật.' }
    ]
  },
  {
    id: 'comm-19',
    category: 'daily',
    icon: '⏰',
    title: 'Hỏi giờ, hẹn gặp bạn bè & Xin lỗi khi đến trễ',
    subtitle: 'Chốt giờ hẹn rõ ràng và xử lý khéo léo nếu lỡ đến muộn',
    vocab: [
      { word: 'meet up', ipa: '/miːt ʌp/', meaning: 'gặp gỡ, hẹn gặp' },
      { word: 'on time', ipa: '/ɒn taɪm/', meaning: 'đúng giờ' },
      { word: 'stuck in traffic', ipa: '/stʌk ɪn ˈtræfɪk/', meaning: 'bị kẹt xe' },
      { word: 'on my way', ipa: '/ɒn maɪ weɪ/', meaning: 'đang trên đường tới' },
      { word: 'make it', ipa: '/meɪk ɪt/', meaning: 'đến được / sắp xếp tham gia được' },
      { word: 'keep you waiting', ipa: '/kiːp juː ˈweɪtɪŋ/', meaning: 'để bạn phải chờ' }
    ],
    patterns: [
      { en: 'What time should we meet up tonight?', vi: 'Tối nay tụi mình gặp nhau lúc mấy giờ nhé?', note: '"Meet up" dùng rất tự nhiên khi hẹn gặp bạn bè.' },
      { en: "Let's meet at 7 p.m. in front of the cinema.", vi: 'Hẹn nhau 7 giờ tối trước rạp chiếu phim nhé.', note: 'Luôn chốt đủ 2 thông tin: giờ + địa điểm.' },
      { en: "I'm on my way! I'll be there in 10 minutes.", vi: 'Mình đang trên đường tới đây! 10 phút nữa có mặt.', note: 'Cụm "on my way" (viết tắt tin nhắn: OMW) cực phổ biến.' },
      { en: "So sorry I'm late! I got stuck in traffic.", vi: 'Xin lỗi nhiều vì đến trễ nhé! Mình bị kẹt xe.', note: 'Xin lỗi chân thành và nêu ngắn gọn lý do.' },
      { en: 'Sorry to keep you waiting! Thanks for waiting for me.', vi: 'Xin lỗi đã để bạn chờ lâu! Cảm ơn bạn đã đợi mình nhé.', note: 'Vừa xin lỗi vừa cảm ơn giúp người chờ thấy dễ chịu hơn.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hey, are you close? I just got to the coffee shop.', vi: 'Này, bạn sắp tới chưa? Mình vừa tới quán cà phê rồi.' },
      { speaker: 'B', en: "I'm on my way! Sorry, I got stuck in traffic near the bridge.", vi: 'Mình đang tới đây! Xin lỗi nhé, mình bị kẹt xe gần cầu.' },
      { speaker: 'A', en: 'No worries! Take your time. Should I order a drink for you?', vi: 'Không sao đâu! Cứ từ từ nhé. Mình gọi sẵn đồ uống cho bạn không?' },
      { speaker: 'B', en: 'That would be awesome! Sorry to keep you waiting — see you in 5!', vi: 'Quá tuyệt luôn! Xin lỗi để bạn chờ nhé — 5 phút nữa gặp!' }
    ],
    quiz: [
      { q: 'Khi đang di chuyển tới chỗ hẹn, bạn nhắn cho bạn mình câu nào?', options: ["I'm on my way!", 'I am on the road walking.', 'I go to you.'], answer: 0, explain: '"I\'m on my way!" là cách nói tự nhiên nhất nghĩa là "Mình đang tới đây!".' },
      { q: 'Câu "Sorry to keep you waiting" dùng trong tình huống nào?', options: ['Khi bạn phải chờ người khác', 'Khi bạn đến trễ và để người khác phải đợi mình', 'Khi bạn muốn hủy hẹn'], answer: 1, explain: '"Keep someone waiting" = khiến ai đó phải chờ đợi.' },
      { q: 'Khi bạn bè nói "No worries! Take your time", ý họ là:', options: ['Nhanh lên không tôi về đấy', 'Không sao đâu, cứ từ từ nhé', 'Đừng tới nữa'], answer: 1, explain: '"Take your time" nghĩa là đừng vội, cứ thong thả.' }
    ]
  },
  {
    id: 'comm-20',
    category: 'office',
    icon: '📌',
    title: 'Xác nhận deadline & Xin gia hạn lịch sự',
    subtitle: 'Làm rõ hạn chót công việc và chủ động thương lượng khi cần thêm thời gian',
    vocab: [
      { word: 'deadline', ipa: '/ˈdedlaɪn/', meaning: 'hạn chót hoàn thành' },
      { word: 'extension', ipa: '/ɪkˈstenʃn/', meaning: 'sự gia hạn thêm thời gian' },
      { word: 'by the end of the day', ipa: '/baɪ ði end əv ðə deɪ/', meaning: 'trước cuối ngày (EOD)' },
      { word: 'realistic', ipa: '/ˌrɪəˈlɪstɪk/', meaning: 'thực tế, khả thi' },
      { word: 'prioritize', ipa: '/praɪˈɒrətaɪz/', meaning: 'sắp xếp ưu tiên' },
      { word: 'deliver', ipa: '/dɪˈlɪvə(r)/', meaning: 'bàn giao kết quả' }
    ],
    patterns: [
      { en: 'Just to confirm, when is the deadline for this report?', vi: 'Cho mình xác nhận lại, hạn chót của báo cáo này là khi nào vậy?', note: 'Luôn xác nhận deadline rõ ràng ngay khi nhận việc.' },
      { en: 'I can have this ready by the end of the day.', vi: 'Mình có thể làm xong việc này trước cuối ngày hôm nay.', note: '"By the end of the day" thường viết tắt là EOD.' },
      { en: 'Would it be possible to extend the deadline by one day?', vi: 'Có thể gia hạn deadline thêm một ngày được không ạ?', note: 'Hỏi xin gia hạn sớm trước khi sát giờ chót.' },
      { en: 'To make sure the quality is high, I need a bit more time.', vi: 'Để đảm bảo chất lượng tốt, mình cần thêm một chút thời gian.', note: 'Gắn lý do xin gia hạn với chất lượng đầu ra.' },
      { en: "I'll definitely deliver it by 10 a.m. tomorrow.", vi: 'Mình chắc chắn sẽ bàn giao trước 10 giờ sáng mai.', note: 'Khi xin gia hạn, luôn cam kết một mốc giờ mới cụ thể.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi Sarah, just to confirm, do you need the design draft by 5 p.m. today?', vi: 'Chào Sarah, cho mình xác nhận lại là bạn cần bản nháp thiết kế trước 5 giờ chiều nay đúng không?' },
      { speaker: 'B', en: 'Ideally yes, so we can review it tomorrow morning. Is that doable?', vi: 'Lý tưởng là vậy để sáng mai mình duyệt. Bạn kịp không?' },
      { speaker: 'A', en: 'I want to make sure the details are accurate. Could I extend it to 9 a.m. tomorrow?', vi: 'Mình muốn chắc chắn các chi tiết đều chuẩn. Mình xin dời tới 9 giờ sáng mai được không?' },
      { speaker: 'B', en: '9 a.m. tomorrow works! Thanks for giving me a heads-up early.', vi: '9 giờ sáng mai cũng ổn! Cảm ơn bạn đã báo trước sớm nhé.' }
    ],
    quiz: [
      { q: 'Cụm "by the end of the day (EOD)" có nghĩa là gì?', options: ['Vào cuối tuần', 'Trước khi kết thúc giờ làm việc hôm nay', 'Vào sáng hôm sau'], answer: 1, explain: '"By the end of the day" (EOD) là hạn chót trước khi hết ngày làm việc.' },
      { q: 'Khi muốn xin gia hạn deadline thêm 1 ngày một cách lịch sự, bạn nói:', options: ['I cannot do it today, wait tomorrow.', 'Would it be possible to extend the deadline by one day?', 'Delete the deadline please.'], answer: 1, explain: '"Would it be possible to extend the deadline..." rất lịch sự và chuyên nghiệp.' },
      { q: 'Cụm "give someone a heads-up" có nghĩa là:', options: ['Báo trước cho ai đó biết', 'Ngẩng đầu lên', 'Hủy cuộc hẹn bất ngờ'], answer: 0, explain: '"Heads-up" là lời báo trước để người khác chủ động sắp xếp.' }
    ]
  },
  {
    id: 'comm-21',
    category: 'daily',
    icon: '👨‍👩‍👧‍👦',
    title: 'Nói về gia đình & Công việc hằng ngày',
    subtitle: 'Giới thiệu thành viên gia đình và chia sẻ nhịp sống mỗi ngày tự nhiên',
    vocab: [
      { word: 'siblings', ipa: '/ˈsɪblɪŋz/', meaning: 'anh chị em ruột' },
      { word: 'only child', ipa: '/ˈəʊnli tʃaɪld/', meaning: 'con một' },
      { word: 'get along with', ipa: '/ɡet əˈlɒŋ wɪð/', meaning: 'hòa hợp, thân thiết với' },
      { word: 'commute', ipa: '/kəˈmjuːt/', meaning: 'đi làm hằng ngày (quãng đường đi làm)' },
      { word: 'daily routine', ipa: '/ˈdeɪli ruːˈtiːn/', meaning: 'thói quen sinh hoạt hằng ngày' },
      { word: 'household chores', ipa: '/ˈhaʊshəʊld tʃɔːz/', meaning: 'việc nhà' }
    ],
    patterns: [
      { en: 'There are four people in my family: my parents, my sister, and me.', vi: 'Nhà mình có 4 người: bố mẹ, chị/em gái và mình.', note: 'Dùng "There are..." để giới thiệu số thành viên trong gia đình.' },
      { en: 'Do you have any siblings?', vi: 'Bạn có anh chị em ruột nào không?', note: 'Cách hỏi gọn hơn thay vì "brothers or sisters".' },
      { en: 'I get along really well with my younger brother.', vi: 'Mình rất hòa hợp với em trai mình.', note: '"Get along well with" = rất hợp cạ, thân thiết.' },
      { en: 'My commute to work takes about 30 minutes by motorbike.', vi: 'Đường đi làm của mình mất khoảng 30 phút đi xe máy.', note: 'Cấu trúc "takes + thời gian" cực hay dùng.' },
      { en: 'On weekdays, I usually get up at 6:30 and cook breakfast.', vi: 'Ngày thường mình hay dậy lúc 6:30 và tự nấu bữa sáng.', note: 'Dùng thì hiện tại đơn cho thói quen hằng ngày.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Do you live with your family or on your own?', vi: 'Bạn sống cùng gia đình hay sống một mình?' },
      { speaker: 'B', en: 'I live with my parents and my older sister. Do you have any siblings?', vi: 'Mình sống với bố mẹ và chị gái. Bạn có anh chị em nào không?' },
      { speaker: 'A', en: "I'm an only child! We are a small family, and we have dinner together every night.", vi: 'Mình là con một! Nhà mình nhỏ thôi, tối nào cũng ăn cơm cùng nhau.' },
      { speaker: 'B', en: 'That sounds lovely! Family dinners are the best part of the day.', vi: 'Nghe ấm cúng quá! Bữa tối gia đình là khoảnh khắc tuyệt nhất trong ngày.' }
    ],
    quiz: [
      { q: 'Từ "siblings" có nghĩa là gì?', options: ['Họ hàng xa', 'Anh chị em ruột', 'Bạn cùng phòng'], answer: 1, explain: '"Siblings" là từ gọi chung cho anh, chị, em ruột.' },
      { q: 'Muốn nói "Tôi rất hòa hợp với đồng nghiệp / anh chị em", bạn dùng cụm:', options: ['get along well with', 'get out of', 'get over'], answer: 0, explain: '"Get along well with someone" nghĩa là có mối quan hệ rất tốt với ai.' },
      { q: 'Từ "commute" dùng để chỉ điều gì?', options: ['Đi du lịch nước ngoài', 'Việc di chuyển đi làm hằng ngày', 'Nấu ăn ở nhà'], answer: 1, explain: '"Commute" là hành trình đi lại hằng ngày giữa nhà và nơi làm việc.' }
    ]
  },
  {
    id: 'comm-22',
    category: 'office',
    icon: '💬',
    title: 'Góp ý lịch sự & Phản hồi công việc (Feedback)',
    subtitle: 'Đưa ra nhận xét mang tính xây dựng và tiếp nhận góp ý chuyên nghiệp',
    vocab: [
      { word: 'constructive', ipa: '/kənˈstrʌktɪv/', meaning: 'mang tính xây dựng' },
      { word: 'overall', ipa: '/ˌəʊvərˈɔːl/', meaning: 'nhìn chung, tổng thể' },
      { word: 'polish', ipa: '/ˈpɒlɪʃ/', meaning: 'trau chuốt, hoàn thiện thêm' },
      { word: 'good point', ipa: '/ɡʊd pɔɪnt/', meaning: 'ý kiến hay, điểm hợp lý' },
      { word: 'improve', ipa: '/ɪmˈpruːv/', meaning: 'cải thiện' },
      { word: 'take on board', ipa: '/teɪk ɒn bɔːd/', meaning: 'ghi nhận, tiếp thu' }
    ],
    patterns: [
      { en: 'Overall, you did a great job on this presentation!', vi: 'Nhìn chung bạn đã làm rất tốt bài thuyết trình này!', note: 'Luôn khen điểm tốt trước khi góp ý điểm cần sửa.' },
      { en: 'One small suggestion: maybe we could make the chart clearer.', vi: 'Một góp ý nhỏ: có lẽ tụi mình có thể làm biểu đồ rõ hơn chút.', note: 'Dùng "One small suggestion" và "maybe we could" để giảm cảm giác chê bai.' },
      { en: 'What do you think about shortening the intro a little?', vi: 'Bạn nghĩ sao về việc rút gọn phần mở đầu một chút?', note: 'Đặt câu hỏi mở để đối phương thấy được tôn trọng.' },
      { en: "That's a really good point. I'll update it right away.", vi: 'Ý đó rất hay. Mình sẽ cập nhật lại ngay nhé.', note: 'Cách đón nhận góp ý tích cực và cầu thị.' },
      { en: 'Thanks for the honest feedback — it really helps!', vi: 'Cảm ơn bạn đã góp ý thẳng thắn — rất hữu ích luôn!', note: 'Thể hiện tinh thần chuyên nghiệp khi nhận feedback.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hey Khoa, did you get a chance to review my proposal?', vi: 'Chào Khoa, bạn đã kịp xem qua bản đề xuất của mình chưa?' },
      { speaker: 'B', en: 'Yes! Overall, the structure is super clear and easy to follow.', vi: 'Rồi! Nhìn chung bố cục cực kỳ rõ ràng và dễ theo dõi.' },
      { speaker: 'A', en: 'Glad to hear that! Is there anything I should improve?', vi: 'Mừng quá! Có chỗ nào mình cần cải thiện thêm không?' },
      { speaker: 'B', en: 'One small suggestion: adding a summary table at the end would make it even stronger.', vi: 'Một góp ý nhỏ: thêm bảng tóm tắt ở cuối sẽ giúp bài thuyết phục hơn nữa.' }
    ],
    quiz: [
      { q: 'Cách mở đầu góp ý nào khéo léo và chuyên nghiệp nhất?', options: ['This is bad, fix it.', 'Overall it looks great; one small suggestion is...', 'You made too many mistakes.'], answer: 1, explain: 'Khen điểm tốt trước rồi mới gợi ý chỉnh sửa giúp người nghe dễ tiếp thu.' },
      { q: 'Khi đồng nghiệp góp ý đúng, bạn đáp lại thế nào cho chuyên nghiệp?', options: ["That's a good point. Thanks for the feedback!", "No, I don't care.", 'Why do you always criticize me?'], answer: 0, explain: '"That\'s a good point" thể hiện sự cởi mở và tôn trọng ý kiến đồng nghiệp.' },
      { q: 'Từ "polish" trong "polish the slides" có nghĩa là gì?', options: ['Xóa bỏ toàn bộ slide', 'Trau chuốt, làm cho chỉn chu hơn', 'In slide ra giấy'], answer: 1, explain: '"Polish" (đánh bóng) dùng trong công việc nghĩa là chỉnh sửa cho mượt mà, đẹp hơn.' }
    ]
  },
  {
    id: 'comm-23',
    category: 'daily',
    icon: '🙏',
    title: 'Nhờ giúp đỡ & Cảm ơn / Đáp lại lời cảm ơn',
    subtitle: 'Nhờ người khác lịch sự và biết nhiều cách cảm ơn, đáp lời tự nhiên',
    vocab: [
      { word: 'favor', ipa: '/ˈfeɪvə(r)/', meaning: 'sự giúp đỡ, đặc ân nhỏ' },
      { word: 'do you mind', ipa: '/duː juː maɪnd/', meaning: 'bạn có phiền không' },
      { word: 'lifesaver', ipa: '/ˈlaɪfseɪvə(r)/', meaning: 'vị cứu tinh (người giúp đúng lúc)' },
      { word: 'no problem', ipa: '/nəʊ ˈprɒbləm/', meaning: 'không có gì đâu' },
      { word: 'my pleasure', ipa: '/maɪ ˈpleʒə(r)/', meaning: 'rất hân hạnh' },
      { word: 'anytime', ipa: '/ˈenitaɪm/', meaning: 'lúc nào cũng sẵn sàng' }
    ],
    patterns: [
      { en: 'Excuse me, could you do me a quick favor?', vi: 'Xin lỗi, bạn có thể giúp mình một việc nhỏ được không?', note: '"Do someone a favor" = giúp ai đó một việc.' },
      { en: 'Would you mind taking a photo for us?', vi: 'Bạn có phiền chụp giúp tụi mình một tấm ảnh không?', note: 'Sau "Would you mind" luôn dùng V-ing!' },
      { en: 'Thank you so much! You are a lifesaver.', vi: 'Cảm ơn bạn nhiều lắm! Bạn đúng là vị cứu tinh.', note: 'Cực kỳ tự nhiên khi ai đó giúp bạn lúc đang bí.' },
      { en: "You're very welcome! Happy to help.", vi: 'Không có gì đâu! Rất vui được giúp bạn.', note: 'Tự nhiên và ấm áp hơn chỉ nói "You\'re welcome".' },
      { en: "Don't mention it! Anytime.", vi: 'Có gì đâu mà cảm ơn! Lúc nào cần cứ nói nhé.', note: 'Cách đáp lời thân thiện giữa bạn bè hoặc đồng nghiệp thân.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Excuse me, would you mind helping me lift this suitcase onto the rack?', vi: 'Xin lỗi, bạn có phiền giúp mình nhấc chiếc vali này lên giá để đồ không?' },
      { speaker: 'B', en: 'Not at all! Here, let me get that side for you.', vi: 'Không phiền chút nào! Để mình nâng bên đó phụ bạn.' },
      { speaker: 'A', en: 'Thank you so much! I really appreciate it.', vi: 'Cảm ơn bạn nhiều lắm! Mình thực sự rất biết ơn.' },
      { speaker: 'B', en: 'No problem at all! Have a great trip.', vi: 'Không có gì đâu! Chúc bạn có chuyến đi vui vẻ nhé.' }
    ],
    quiz: [
      { q: 'Khi ai đó hỏi "Would you mind opening the window?", nếu bạn ĐỒNG Ý giúp, bạn trả lời:', options: ['Yes, I mind!', 'Not at all! (Không phiền chút nào)', 'No, I do not help.'], answer: 1, explain: '"Mind" = phiền. Đồng ý giúp nghĩa là "không phiền" → "Not at all / No problem".' },
      { q: 'Hoàn thành câu đúng ngữ pháp: "Would you mind _____ a photo for us?"', options: ['take', 'to take', 'taking'], answer: 2, explain: 'Cấu trúc cố định: "Would you mind + V-ing?"' },
      { q: 'Câu nào KHÔNG dùng để đáp lại lời cảm ơn?', options: ['My pleasure.', 'Happy to help!', 'Excuse me.'], answer: 2, explain: '"Excuse me" dùng để xin phép / gây chú ý, không dùng đáp lại lời cảm ơn.' }
    ]
  },
  {
    id: 'comm-24',
    category: 'office',
    icon: '🏢',
    title: 'Đón tiếp khách hàng & Dẫn khách vào phòng họp',
    subtitle: 'Tạo ấn tượng chuyên nghiệp ngay từ những phút đầu đón đối tác tại công ty',
    vocab: [
      { word: 'welcome', ipa: '/ˈwelkəm/', meaning: 'chào mừng' },
      { word: 'visitor badge', ipa: '/ˈvɪzɪtə bædʒ/', meaning: 'thẻ khách ra vào công ty' },
      { word: 'follow me', ipa: '/ˈfɒləʊ miː/', meaning: 'mời đi theo tôi' },
      { word: 'refreshments', ipa: '/rɪˈfreʃmənts/', meaning: 'đồ uống nhẹ, trà nước' },
      { word: 'have a seat', ipa: '/hæv ə siːt/', meaning: 'mời ngồi' },
      { word: 'be right with you', ipa: '/biː raɪt wɪð juː/', meaning: 'sẽ ra gặp bạn ngay' }
    ],
    patterns: [
      { en: 'Welcome to [Company Name]! Did you find our office easily?', vi: 'Chào mừng đến với [Công ty]! Bạn tìm văn phòng bên mình có dễ không?', note: 'Câu hỏi thăm đầu tiên tạo sự gần gũi với khách.' },
      { en: 'Right this way, please. Our meeting room is on the 5th floor.', vi: 'Mời đi lối này ạ. Phòng họp của chúng ta ở tầng 5.', note: '"Right this way" lịch sự và tự nhiên hơn "Follow me".' },
      { en: 'Please have a seat and make yourself comfortable.', vi: 'Mời anh/chị ngồi và cứ tự nhiên nhé.', note: 'Tạo cảm giác thoải mái trước khi vào cuộc họp chính.' },
      { en: 'Can I get you anything to drink — coffee, tea, or water?', vi: 'Em có thể mời anh/chị dùng gì không — cà phê, trà hay nước lọc ạ?', note: 'Luôn liệt kê sẵn 2–3 lựa chọn để khách dễ chọn.' },
      { en: '[Name] will be right with you in just a moment.', vi: '[Tên] sẽ ra gặp anh/chị ngay trong giây lát.', note: 'Dùng khi sếp hoặc người chủ trì đang tới.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Good morning! Welcome to VietTech. You must be Ms. Carter.', vi: 'Chào buổi sáng! Chào mừng đến với VietTech. Chắc chị là chị Carter ạ.' },
      { speaker: 'B', en: 'Yes, nice to meet you! Thank you for having me today.', vi: 'Đúng rồi, rất vui được gặp bạn! Cảm ơn đã đón tiếp mình hôm nay.' },
      { speaker: 'A', en: 'Right this way, please. Can I get you some coffee or water before we start?', vi: 'Mời chị đi lối này ạ. Chị có muốn dùng chút cà phê hay nước trước khi bắt đầu không?' },
      { speaker: 'B', en: 'A glass of water would be lovely, thank you!', vi: 'Cho mình một ly nước lọc là tuyệt rồi, cảm ơn bạn!' }
    ],
    quiz: [
      { q: 'Khi dẫn khách hàng vào phòng họp, câu nào lịch sự và tự nhiên nhất?', options: ['Walk behind me.', 'Right this way, please.', 'Go to room 5 yourself.'], answer: 1, explain: '"Right this way, please" là câu dẫn đường chuẩn mực nhất trong tiếp khách.' },
      { q: 'Để mời khách chọn đồ uống, bạn nên nói thế nào?', options: ['Do you want drink?', 'Can I get you anything to drink — coffee, tea, or water?', 'Drink water now.'], answer: 1, explain: '"Can I get you anything to drink?" lịch sự và chuyên nghiệp.' },
      { q: 'Câu "Mr. An will be right with you" có nghĩa là:', options: ['Anh An không có ở công ty', 'Anh An sẽ ra gặp bạn ngay lập tức', 'Anh An đang đi công tác'], answer: 1, explain: '"Be right with you" nghĩa là sẽ có mặt gặp bạn chỉ trong chốc lát.' }
    ]
  },
  {
    id: 'comm-25',
    category: 'daily',
    icon: '🚕',
    title: 'Gọi taxi / Grab & Giao tiếp với tài xế',
    subtitle: 'Xác nhận điểm đón, điểm đến, yêu cầu dừng xe và thanh toán thuận tiện',
    vocab: [
      { word: 'pick-up point', ipa: '/ˈpɪk ʌp pɔɪnt/', meaning: 'điểm đón xe' },
      { word: 'drop off', ipa: '/drɒp ɒf/', meaning: 'thả khách xuống (điểm đến)' },
      { word: 'destination', ipa: '/ˌdestɪˈneɪʃn/', meaning: 'điểm đến' },
      { word: 'turn up / down', ipa: '/tɜːn ʌp/', meaning: 'tăng / giảm (điều hòa, âm lượng)' },
      { word: 'pull over', ipa: '/pʊl ˈəʊvə(r)/', meaning: 'tấp xe vào lề đường' },
      { word: 'keep the change', ipa: '/kiːp ðə tʃeɪndʒ/', meaning: 'cứ giữ tiền thừa nhé' }
    ],
    patterns: [
      { en: 'Hi, could you take me to [Address/Hotel], please?', vi: 'Chào bác tài, chở mình đến [Địa chỉ/Khách sạn] nhé?', note: 'Đưa thêm địa chỉ trên điện thoại nếu tên đường khó đọc.' },
      { en: "I'm waiting right in front of the main entrance.", vi: 'Mình đang đứng chờ ngay trước cổng chính.', note: 'Dùng khi gọi điện/nhắn tin chỉ vị trí cho tài xế.' },
      { en: 'Could you turn down the air conditioning a little bit?', vi: 'Bác giảm điều hòa nhỏ lại chút giúp mình được không?', note: 'Rất hữu ích khi xe quá lạnh (hoặc đổi thành "turn up" nếu nóng).' },
      { en: 'You can drop me off right here by the corner.', vi: 'Bác cho mình xuống ngay góc này là được rồi ạ.', note: '"Drop someone off" = thả khách xuống điểm cần đến.' },
      { en: 'Here is 100,000 dong. Please keep the change!', vi: 'Gửi bác 100 nghìn. Bác cứ giữ tiền thừa nhé!', note: 'Câu ngắn gọn, lịch sự khi thanh toán tiền mặt.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hello! Are you Minh going to Tan Son Nhat Airport?', vi: 'Chào bạn! Bạn là Minh đi sân bay Tân Sơn Nhất đúng không?' },
      { speaker: 'B', en: 'Yes, that’s me! Terminal 2, international departures, please.', vi: 'Đúng rồi ạ! Ga quốc tế T2 nhé bác tài.' },
      { speaker: 'A', en: 'Sure thing. Traffic looks smooth, so we should get there in 25 minutes.', vi: 'Ok luôn. Đường hôm nay thoáng nên chắc khoảng 25 phút là tới.' },
      { speaker: 'B', en: 'Great! Could you also turn up the AC just a little? Thank you!', vi: 'Tuyệt quá! Bác tăng điều hòa lên một chút giúp mình nhé, cảm ơn bác!' }
    ],
    quiz: [
      { q: 'Muốn nhờ tài xế cho mình xuống xe ngay trước tòa nhà, bạn nói:', options: ['You can drop me off right here.', 'Drop me on the road.', 'Throw me out here.'], answer: 0, explain: '"Drop me off" là cụm chuẩn để yêu cầu điểm xuống xe.' },
      { q: 'Cụm "keep the change" khi trả tiền taxi nghĩa là gì?', options: ['Đổi xe khác', 'Giữ lại tiền thừa (như tiền tip)', 'Trả lại tiền thừa cho tôi'], answer: 1, explain: '"Change" ở đây là tiền thối/tiền thừa; "keep the change" = cứ giữ lấy.' },
      { q: '"Pull over" khi nói với tài xế có nghĩa là:', options: ['Chạy nhanh lên', 'Quay đầu xe', 'Tấp xe vào lề đường'], answer: 2, explain: '"Pull over" nghĩa là cho xe tấp vào lề an toàn để dừng lại.' }
    ]
  },
  {
    id: 'comm-26',
    category: 'office',
    icon: '📄',
    title: 'Trao đổi về tài liệu, file báo cáo & Chỉnh sửa',
    subtitle: 'Chia sẻ quyền truy cập, hỏi phiên bản mới nhất và thống nhất chỉnh sửa',
    vocab: [
      { word: 'latest version', ipa: '/ˈleɪtɪst ˈvɜːʃn/', meaning: 'phiên bản mới nhất' },
      { word: 'draft', ipa: '/drɑːft/', meaning: 'bản nháp' },
      { word: 'edit access', ipa: '/ˈedɪt ˈækses/', meaning: 'quyền chỉnh sửa (Google Docs/Sheet)' },
      { word: 'leave a comment', ipa: '/liːv ə ˈkɒment/', meaning: 'để lại bình luận góp ý' },
      { word: 'double-check', ipa: '/ˌdʌbl ˈtʃek/', meaning: 'kiểm tra kỹ lại lần hai' },
      { word: 'finalize', ipa: '/ˈfaɪnəlaɪz/', meaning: 'chốt bản cuối cùng' }
    ],
    patterns: [
      { en: 'Could you share the link to the latest version of the file?', vi: 'Bạn gửi giúp mình link phiên bản mới nhất của file được không?', note: 'Tránh sửa nhầm bản cũ trong công việc nhóm.' },
      { en: "I can't open the document — could you grant me edit access?", vi: 'Mình không mở/sửa được tài liệu — bạn cấp quyền chỉnh sửa cho mình nhé?', note: 'Cực kỳ hay gặp khi làm việc với Google Drive / OneDrive.' },
      { en: 'I left a few comments on page 3 for you to review.', vi: 'Mình có để lại vài ghi chú ở trang 3 để bạn xem qua.', note: '"Leave a comment" chuẩn cho review tài liệu online.' },
      { en: "Let's double-check the numbers before we send it to the client.", vi: 'Tụi mình kiểm tra kỹ lại số liệu trước khi gửi khách hàng nhé.', note: '"Double-check" thể hiện sự cẩn thận.' },
      { en: 'Once everyone approves, I will finalize the PDF.', vi: 'Khi mọi người duyệt xong, mình sẽ chốt bản PDF cuối cùng.', note: '"Finalize" = hoàn thiện bản cuối để phát hành.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi Hoa, I tried opening the Q3 report, but it says I need permission.', vi: 'Chào Hoa, mình mở báo cáo Q3 mà hệ thống báo cần cấp quyền.' },
      { speaker: 'B', en: 'Oops, sorry! I just granted you edit access. Can you try refreshing?', vi: 'Ui xin lỗi nhé! Mình vừa cấp quyền chỉnh sửa cho bạn rồi. Bạn tải lại trang thử xem?' },
      { speaker: 'A', en: 'Got it, it works now! Is this the latest version?', vi: 'Được rồi, mở ngon lành! Đây là bản mới nhất đúng không?' },
      { speaker: 'B', en: 'Yes! Feel free to leave comments, and we will finalize it this afternoon.', vi: 'Đúng rồi! Bạn cứ thoải mái bình luận nhé, chiều nay mình chốt bản cuối.' }
    ],
    quiz: [
      { q: 'Khi file Google Docs bị khóa không cho sửa, bạn nhờ đồng nghiệp:', options: ['Could you grant me edit access?', 'Give me your password.', 'Break the document.'], answer: 0, explain: '"Grant edit access" nghĩa là cấp quyền chỉnh sửa tài liệu.' },
      { q: 'Động từ "double-check" có nghĩa là gì?', options: ['Xóa bỏ hai lần', 'Kiểm tra kỹ lại lần nữa để chắc chắn không sai sót', 'In thành 2 bản'], answer: 1, explain: '"Double-check" = rà soát lại cẩn thận.' },
      { q: '"Finalize the report" nghĩa là:', options: ['Bắt đầu viết bản nháp', 'Chốt bản hoàn chỉnh cuối cùng của báo cáo', 'Hủy báo cáo'], answer: 1, explain: '"Finalize" nghĩa là hoàn tất khâu cuối cùng để chốt tài liệu.' }
    ]
  },
  {
    id: 'comm-27',
    category: 'daily',
    icon: '🌟',
    title: 'Khen ngợi & Phản hồi lời khen tự nhiên',
    subtitle: 'Dành lời khen chân thành và đáp lại lời khen duyên dáng không bị ngại',
    vocab: [
      { word: 'suit you', ipa: '/suːt juː/', meaning: 'rất hợp với bạn' },
      { word: 'impressed', ipa: '/ɪmˈprest/', meaning: 'ấn tượng' },
      { word: 'thoughtful', ipa: '/ˈθɔːtfl/', meaning: 'chu đáo, tinh tế' },
      { word: 'tasty / delicious', ipa: '/ˈteɪsti/', meaning: 'ngon miệng' },
      { word: 'flattered', ipa: '/ˈflætəd/', meaning: 'thấy hãnh diện, vui vì được khen' },
      { word: 'kind of you', ipa: '/kaɪnd əv juː/', meaning: 'bạn thật tử tế' }
    ],
    patterns: [
      { en: 'That color really suits you!', vi: 'Màu đó thực sự rất hợp với bạn đấy!', note: '"Suit someone" dùng khi khen quần áo, màu sắc, kiểu tóc.' },
      { en: 'You did an amazing job with the decorations!', vi: 'Bạn trang trí đẹp xuất sắc luôn!', note: 'Khen cụ thể một chi tiết sẽ nghe chân thành hơn.' },
      { en: 'This dish is delicious! You are such a great cook.', vi: 'Món này ngon quá! Bạn nấu ăn đỉnh thật sự.', note: 'Câu khen khiến bất kỳ chủ nhà nào cũng vui.' },
      { en: "Thank you, that's so kind of you to say!", vi: 'Cảm ơn bạn, bạn nói vậy thật dễ thương quá!', note: 'Cách đáp lời khen duyên dáng và tự tin nhất (không cần chối "No, no").' },
      { en: "I'm glad you like it!", vi: 'Mình rất vui vì bạn thích nó!', note: 'Rất tự nhiên khi ai đó khen món quà hay món ăn bạn làm.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hey, I love your new haircut! It really suits you.', vi: 'Này, mình thích kiểu tóc mới của bạn quá! Trông cực kỳ hợp luôn.' },
      { speaker: 'B', en: "Aww, thank you! That's so kind of you to say.", vi: 'Ôi cảm ơn bạn! Bạn khen làm mình vui quá.' },
      { speaker: 'A', en: 'Seriously, it looks super fresh. Where did you get it done?', vi: 'Thật đấy, trông rất trẻ trung. Bạn cắt ở đâu thế?' },
      { speaker: 'B', en: "At a small salon near my house. I'll send you the address!", vi: 'Ở một tiệm nhỏ gần nhà mình. Để mình gửi địa chỉ cho bạn nhé!' }
    ],
    quiz: [
      { q: 'Khi ai đó khen "Your English is really good!", cách đáp lại tự nhiên nhất trong văn hóa nói tiếng Anh là:', options: ['No, my English is terrible!', "Thank you! That's very kind of you to say.", 'I know, I am the best.'], answer: 1, explain: 'Người nói tiếng Anh thường đón nhận lời khen bằng lời cảm ơn lịch sự thay vì phủ nhận.' },
      { q: 'Câu "That jacket really suits you" có nghĩa là:', options: ['Chiếc áo khoác đó quá đắt', 'Chiếc áo khoác đó rất hợp với bạn', 'Chiếc áo khoác đó bị chật'], answer: 1, explain: '"Suit someone" nghĩa là trông đẹp và hợp với người mặc.' },
      { q: 'Muốn khen ai đó rất chu đáo khi họ nhớ mua quà cho bạn, bạn dùng tính từ:', options: ['thoughtful', 'careless', 'noisy'], answer: 0, explain: '"Thoughtful" = chu đáo, biết nghĩ cho người khác.' }
    ]
  },
  {
    id: 'comm-28',
    category: 'office',
    icon: '🎧',
    title: 'Hỏi lại khi chưa nghe rõ trong cuộc họp online (Zoom/Meet)',
    subtitle: 'Xử lý tình huống mất tiếng, lag mạng và xác nhận lại thông tin tự tin',
    vocab: [
      { word: 'on mute', ipa: '/ɒn mjuːt/', meaning: 'đang tắt mic' },
      { word: 'breaking up', ipa: '/ˈbreɪkɪŋ ʌp/', meaning: 'bị rè, giật tiếng (do mạng yếu)' },
      { word: 'catch that', ipa: '/kætʃ ðæt/', meaning: 'nghe kịp / nắm được ý đó' },
      { word: 'share screen', ipa: '/ʃeə skriːn/', meaning: 'chia sẻ màn hình' },
      { word: 'connection', ipa: '/kəˈnekʃn/', meaning: 'kết nối mạng' },
      { word: 'repeat', ipa: '/rɪˈpiːt/', meaning: 'nhắc lại' }
    ],
    patterns: [
      { en: "Sorry [Name], I think you're on mute.", vi: 'Xin lỗi [Tên], hình như bạn đang tắt mic rồi.', note: 'Câu nói phổ biến nhất mọi thời đại trong họp online!' },
      { en: "Sorry, you're breaking up a bit. Could you repeat the last part?", vi: 'Xin lỗi, tiếng bạn hơi bị giật. Bạn nhắc lại đoạn cuối được không?', note: '"Breaking up" mô tả âm thanh bị đứt quãng do mạng yếu.' },
      { en: "I didn't quite catch that. Could you speak a little slower?", vi: 'Mình chưa nghe rõ đoạn đó. Bạn nói chậm hơn một chút được không?', note: 'Hỏi lại tự tin tốt hơn nhiều so với im lặng đoán mò.' },
      { en: 'Can everyone see my screen clearly?', vi: 'Mọi người có thấy rõ màn hình mình chia sẻ không?', note: 'Luôn kiểm tra trước khi bắt đầu trình bày slide.' },
      { en: 'Just to make sure I understood correctly, we are launching on Monday, right?', vi: 'Để chắc chắn mình hiểu đúng ý, tụi mình sẽ ra mắt vào thứ Hai phải không?', note: 'Cách xác nhận thông tin cực kỳ chuyên nghiệp.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Can everyone hear me okay and see my screen?', vi: 'Mọi người nghe mình nói rõ và thấy màn hình chưa ạ?' },
      { speaker: 'B', en: 'We can see your slides, but your voice is breaking up a little.', vi: 'Tụi mình thấy slide rồi, nhưng giọng bạn hơi bị giật chút.' },
      { speaker: 'A', en: 'Let me turn off my camera to improve the connection. Is it better now?', vi: 'Để mình tắt camera cho mạng ổn định hơn. Giờ rõ hơn chưa?' },
      { speaker: 'B', en: 'Much better! Could you repeat the deadline for the design team?', vi: 'Rõ hơn nhiều rồi! Bạn nhắc lại deadline cho nhóm thiết kế giúp mình nhé?' }
    ],
    quiz: [
      { q: 'Khi thấy đồng nghiệp đang nói nhưng không có tiếng trên Zoom, bạn nhắc:', options: ["I think you're on mute.", 'You are silent forever.', 'Close your mouth.'], answer: 0, explain: '"You\'re on mute" là câu chuẩn để nhắc ai đó bật mic.' },
      { q: 'Cụm "You\'re breaking up" trong cuộc gọi online nghĩa là gì?', options: ['Bạn đang chia tay', 'Tiếng của bạn đang bị đứt quãng / lag mạng', 'Bạn nói quá to'], answer: 1, explain: 'Trong cuộc gọi, "break up" nghĩa là tín hiệu âm thanh bị ngắt quãng.' },
      { q: 'Khi nghe chưa kịp một ý và muốn nhờ nhắc lại lịch sự, bạn nói:', options: ['Say again!', "I didn't quite catch that. Could you repeat it?", 'What? Speak louder!'], answer: 1, explain: '"I didn\'t quite catch that" rất lịch sự và tự nhiên.' }
    ]
  },
  {
    id: 'comm-29',
    category: 'daily',
    icon: '🥗',
    title: 'Nói về thói quen sinh hoạt & Sức khỏe',
    subtitle: 'Trò chuyện về ăn uống lành mạnh, tập thể dục và cân bằng cuộc sống',
    vocab: [
      { word: 'stay in shape', ipa: '/steɪ ɪn ʃeɪp/', meaning: 'giữ dáng, duy trì thể lực' },
      { word: 'balanced diet', ipa: '/ˈbælənst ˈdaɪət/', meaning: 'chế độ ăn cân bằng' },
      { word: 'cut down on', ipa: '/kʌt daʊn ɒn/', meaning: 'cắt giảm (đường, cà phê...)' },
      { word: 'stay up late', ipa: '/steɪ ʌp leɪt/', meaning: 'thức khuya' },
      { word: 'stressed out', ipa: '/strest aʊt/', meaning: 'căng thẳng, áp lực' },
      { word: 'recharge', ipa: '/ˌriːˈtʃɑːdʒ/', meaning: 'nạp lại năng lượng' }
    ],
    patterns: [
      { en: 'I try to work out three times a week to stay in shape.', vi: 'Mình cố gắng tập thể dục 3 lần một tuần để giữ sức khỏe.', note: '"Try to + V" diễn tả nỗ lực duy trì thói quen tốt.' },
      { en: "I'm trying to cut down on sugar and fast food.", vi: 'Mình đang cố cắt giảm đồ ngọt và thức ăn nhanh.', note: '"Cut down on" = giảm bớt lượng tiêu thụ.' },
      { en: 'Getting enough sleep makes a huge difference to my mood.', vi: 'Ngủ đủ giấc tạo ra sự khác biệt rất lớn cho tâm trạng của mình.', note: 'Cấu trúc "make a huge difference" rất tự nhiên ở trình độ B1.' },
      { en: 'I used to stay up late, but now I go to bed before 11.', vi: 'Trước đây mình hay thức khuya, nhưng giờ mình đi ngủ trước 11 giờ.', note: '"Used to + V" dùng để nói thói quen trong quá khứ nay đã bỏ.' },
      { en: 'Going for a walk helps me unwind after a long day.', vi: 'Đi dạo giúp mình thư giãn sau một ngày dài.', note: '"Unwind" = thả lỏng, xả stress.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'You look really energetic lately! What is your secret?', vi: 'Dạo này trông bạn tràn đầy năng lượng thế! Bí quyết là gì vậy?' },
      { speaker: 'B', en: "Thanks! I've started jogging every morning and cutting down on late-night snacks.", vi: 'Cảm ơn! Mình bắt đầu chạy bộ mỗi sáng và bớt ăn khuya rồi.' },
      { speaker: 'A', en: 'That is awesome. I really need to stop staying up so late.', vi: 'Tuyệt quá. Mình cũng phải bỏ thói quen thức khuya mới được.' },
      { speaker: 'B', en: 'Start small! Even a 20-minute walk after dinner helps you sleep better.', vi: 'Bắt đầu từ việc nhỏ thôi! Chỉ cần đi bộ 20 phút sau bữa tối cũng giúp ngủ ngon hơn.' }
    ],
    quiz: [
      { q: 'Cụm "cut down on coffee" có nghĩa là gì?', options: ['Uống thêm nhiều cà phê', 'Cắt giảm bớt lượng cà phê', 'Mua máy pha cà phê'], answer: 1, explain: '"Cut down on sth" = giảm bớt việc tiêu thụ một thứ gì đó.' },
      { q: 'Muốn nói "Trước đây tôi hay thức khuya", câu nào đúng ngữ pháp?', options: ['I used to stay up late.', 'I use to staying up late.', 'I am used to stay up late.'], answer: 0, explain: '"Used to + V nguyên mẫu" diễn tả thói quen đã từng có trong quá khứ.' },
      { q: 'Cụm "stay in shape" dùng để nói về điều gì?', options: ['Ở trong nhà suốt ngày', 'Giữ vóc dáng và thể lực khỏe mạnh', 'Vẽ hình học'], answer: 1, explain: '"Stay in shape" = giữ dáng, duy trì sức khỏe tốt.' }
    ]
  },
  {
    id: 'comm-30',
    category: 'office',
    icon: '🧩',
    title: 'Thảo luận phân công nhiệm vụ trong nhóm (Teamwork)',
    subtitle: 'Chia đầu việc công bằng, nhận trách nhiệm rõ ràng và phối hợp ăn ý',
    vocab: [
      { word: 'in charge of', ipa: '/ɪn tʃɑːdʒ əv/', meaning: 'phụ trách, chịu trách nhiệm' },
      { word: 'divide the tasks', ipa: '/dɪˈvaɪd ðə tɑːsks/', meaning: 'chia đầu việc' },
      { word: 'handle', ipa: '/ˈhændl/', meaning: 'đảm nhận, xử lý' },
      { word: 'collaborate', ipa: '/kəˈlæbəreɪt/', meaning: 'phối hợp, hợp tác' },
      { word: 'workload', ipa: '/ˈwɜːkləʊd/', meaning: 'khối lượng công việc' },
      { word: 'support each other', ipa: '/səˈpɔːt iːtʃ ˈʌðə(r)/', meaning: 'hỗ trợ lẫn nhau' }
    ],
    patterns: [
      { en: "Let's divide the tasks so everyone knows what to focus on.", vi: 'Mình chia đầu việc ra để ai cũng biết rõ cần tập trung vào gì nhé.', note: 'Câu mở đầu rất tốt khi bắt đầu dự án nhóm.' },
      { en: 'I can handle the research part if you want to work on the slides.', vi: 'Mình có thể lo phần nghiên cứu nếu bạn muốn làm phần slide.', note: 'Chủ động đề xuất phân chia rõ ràng.' },
      { en: 'Who will be in charge of contacting the vendor?', vi: 'Ai sẽ phụ trách liên hệ với nhà cung cấp vậy?', note: '"Be in charge of + V-ing/N" = phụ trách mảng nào đó.' },
      { en: 'How is your workload this week? Do you have capacity for this?', vi: 'Khối lượng việc tuần này của bạn thế nào? Bạn có kham thêm việc này được không?', note: 'Hỏi tinh tế trước khi giao thêm việc cho đồng đội.' },
      { en: "Let's sync up on Wednesday to make sure everything fits together.", vi: 'Thứ Tư mình trao đổi nhanh để khớp lại mọi phần với nhau nhé.', note: '"Sync up" = đồng bộ tiến độ giữa các thành viên.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Okay team, let's divide the tasks for next week's product launch.", vi: 'Được rồi cả nhóm, mình chia việc cho buổi ra mắt sản phẩm tuần tới nhé.' },
      { speaker: 'B', en: 'I can handle the social media posts and the email announcement.', vi: 'Mình có thể đảm nhận bài đăng mạng xã hội và email thông báo.' },
      { speaker: 'A', en: 'Awesome! And who will be in charge of preparing the demo video?', vi: 'Tuyệt! Thế ai sẽ phụ trách chuẩn bị video demo nhỉ?' },
      { speaker: 'B', en: 'Minh and I can collaborate on that — we will sync up tomorrow morning.', vi: 'Minh và mình có thể phối hợp làm phần đó — sáng mai tụi mình khớp lại nhé.' }
    ],
    quiz: [
      { q: 'Hoàn thành câu: "Lan is in charge _____ managing our client list."', options: ['of', 'to', 'for'], answer: 0, explain: 'Cấu trúc cố định: "be in charge of + V-ing / N".' },
      { q: 'Khi đồng nghiệp hỏi "How is your workload this week?", họ đang hỏi gì?', options: ['Lương tuần này của bạn bao nhiêu?', 'Khối lượng công việc tuần này của bạn có nặng không?', 'Bạn đi làm lúc mấy giờ?'], answer: 1, explain: '"Workload" là tổng khối lượng công việc bạn đang phải xử lý.' },
      { q: 'Cụm "sync up" trong làm việc nhóm có nghĩa là:', options: ['Hủy dự án', 'Họp/trao đổi nhanh để đồng bộ thông tin và tiến độ', 'Tắt máy tính'], answer: 1, explain: '"Sync up" (synchronize) nghĩa là cập nhật, khớp tiến độ với nhau.' }
    ]
  },
  {
    id: 'comm-31',
    category: 'daily',
    icon: '🗓️',
    title: 'Đặt lịch hẹn (cắt tóc, nha sĩ, bàn ăn)',
    subtitle: 'Gọi điện hoặc nhắn tin đặt chỗ, đổi giờ và hủy lịch hẹn lịch sự',
    vocab: [
      { word: 'appointment', ipa: '/əˈpɔɪntmənt/', meaning: 'lịch hẹn (bác sĩ, cắt tóc...)' },
      { word: 'book a table', ipa: '/bʊk ə ˈteɪbl/', meaning: 'đặt bàn ăn' },
      { word: 'slot', ipa: '/slɒt/', meaning: 'khung giờ trống' },
      { word: 'party of four', ipa: '/ˈpɑːti əv fɔː/', meaning: 'nhóm 4 người (khi đặt bàn)' },
      { word: 'cancel', ipa: '/ˈkænsl/', meaning: 'hủy lịch hẹn' },
      { word: 'fully booked', ipa: '/ˈfʊli bʊkt/', meaning: 'đã kín chỗ / hết lịch' }
    ],
    patterns: [
      { en: "Hi, I'd like to make an appointment for a dental check-up.", vi: 'Chào bạn, mình muốn đặt lịch hẹn khám răng.', note: 'Dùng "make an appointment" cho bác sĩ, nha sĩ, salon tóc.' },
      { en: "I'd like to book a table for four at 7 p.m. this Saturday.", vi: 'Mình muốn đặt bàn cho 4 người lúc 7 giờ tối thứ Bảy này.', note: 'Dùng "book a table" / "make a reservation" cho nhà hàng.' },
      { en: 'Do you have any available slots tomorrow afternoon?', vi: 'Chiều mai bên bạn có khung giờ nào trống không?', note: '"Slot" là từ rất tự nhiên để hỏi khung giờ trống.' },
      { en: 'Could I move my appointment from 3 p.m. to 5 p.m.?', vi: 'Mình có thể đổi lịch hẹn từ 3 giờ sang 5 giờ chiều được không?', note: 'Cách xin đổi giờ ngắn gọn, dễ hiểu.' },
      { en: "I'm sorry, I need to cancel my booking for tonight.", vi: 'Xin lỗi, mình cần hủy đặt chỗ tối nay.', note: 'Nên báo hủy sớm để cửa hàng sắp xếp cho khách khác.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Good afternoon, Green Leaf Restaurant. How can I help you?', vi: 'Chào buổi chiều, Nhà hàng Green Leaf xin nghe. Em có thể giúp gì ạ?' },
      { speaker: 'B', en: "Hi, I'd like to book a table for four at 7 p.m. tonight.", vi: 'Chào bạn, mình muốn đặt bàn cho 4 người lúc 7 giờ tối nay.' },
      { speaker: 'A', en: 'We are fully booked at 7, but we have a slot at 7:30. Would that work?', vi: '7 giờ bên em kín bàn rồi ạ, nhưng 7:30 có bàn trống. Anh/chị thấy được không?' },
      { speaker: 'B', en: '7:30 is fine! Please put it under the name Nguyen Huy.', vi: '7:30 cũng ổn! Bạn đặt dưới tên Nguyễn Huy nhé.' }
    ],
    quiz: [
      { q: 'Khi nhà hàng nói "We are fully booked tonight", điều đó có nghĩa là:', options: ['Hôm nay nhà hàng đóng cửa', 'Tối nay nhà hàng đã kín hết bàn', 'Hôm nay đang giảm giá'], answer: 1, explain: '"Fully booked" nghĩa là đã hết chỗ / kín lịch hoàn toàn.' },
      { q: 'Để đặt lịch hẹn với nha sĩ hoặc tiệm cắt tóc, bạn dùng cụm nào?', options: ['make an appointment', 'do a meeting', 'open a table'], answer: 0, explain: '"Make an appointment" chuyên dùng cho dịch vụ cá nhân (nha sĩ, bác sĩ, salon).' },
      { q: 'Cụm "a table for four" dùng để:', options: ['Mua 4 cái bàn', 'Đặt bàn ăn cho nhóm 4 người', 'Đặt bàn lúc 4 giờ'], answer: 1, explain: '"A table for [số người]" = một bàn cho bao nhiêu khách.' }
    ]
  },
  {
    id: 'comm-32',
    category: 'office',
    icon: '💰',
    title: 'Bàn về ngân sách, chi phí & Thanh toán cơ bản',
    subtitle: 'Trao đổi báo giá, kiểm tra hạn mức ngân sách và xử lý hóa đơn công việc',
    vocab: [
      { word: 'budget', ipa: '/ˈbʌdʒɪt/', meaning: 'ngân sách' },
      { word: 'quote / quotation', ipa: '/kwəʊt/', meaning: 'bảng báo giá' },
      { word: 'invoice', ipa: '/ˈɪnvɔɪs/', meaning: 'hóa đơn thanh toán (B2B)' },
      { word: 'reimburse', ipa: '/ˌriːɪmˈbɜːs/', meaning: 'hoàn ứng, thanh toán lại chi phí' },
      { word: 'within budget', ipa: '/wɪˈðɪn ˈbʌdʒɪt/', meaning: 'nằm trong ngân sách cho phép' },
      { word: 'cost-effective', ipa: '/ˌkɒst ɪˈfektɪv/', meaning: 'tiết kiệm, hiệu quả về chi phí' }
    ],
    patterns: [
      { en: 'What is our total budget for this event?', vi: 'Tổng ngân sách của tụi mình cho sự kiện này là bao nhiêu?', note: 'Hỏi rõ hạn mức trước khi lên kế hoạch chi tiêu.' },
      { en: 'Could you send us a detailed quote by Friday?', vi: 'Bạn có thể gửi cho bên mình bảng báo giá chi tiết trước thứ Sáu không?', note: 'Dùng khi làm việc với nhà cung cấp (vendor).' },
      { en: 'This option is more cost-effective and stays within budget.', vi: 'Phương án này tối ưu chi phí hơn và nằm trong ngân sách.', note: 'Cụm từ ghi điểm lớn khi trình bày đề xuất với sếp.' },
      { en: 'Please send the invoice to our accounting team for payment.', vi: 'Vui lòng gửi hóa đơn cho bộ phận kế toán bên mình để thanh toán.', note: 'Phân biệt "invoice" (hóa đơn yêu cầu thanh toán) và "receipt" (biên lai đã trả).' },
      { en: 'Keep all your receipts so the company can reimburse you.', vi: 'Giữ lại toàn bộ hóa đơn để công ty hoàn tiền công tác phí cho bạn nhé.', note: '"Reimburse" rất hay dùng khi đi công tác hoặc mua đồ cho công ty.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi Binh, did we receive the quote from the printing vendor yet?', vi: 'Chào Bình, bên mình nhận được báo giá từ nhà in chưa?' },
      { speaker: 'B', en: 'Yes, it came in at $800, which is well within our $1,000 budget.', vi: 'Rồi, báo giá là 800 đô, nằm gọn trong ngân sách 1.000 đô của mình.' },
      { speaker: 'A', en: 'Great! That sounds very cost-effective. Let’s go ahead and approve it.', vi: 'Tuyệt! Nghe rất tối ưu chi phí. Mình duyệt triển khai luôn nhé.' },
      { speaker: 'B', en: "Will do! I'll ask them to send the invoice to accounting once it's delivered.", vi: 'Ok luôn! Mình sẽ bảo họ gửi hóa đơn sang kế toán ngay khi giao hàng.' }
    ],
    quiz: [
      { q: 'Nếu chi phí nằm trong mức ngân sách cho phép, ta nói:', options: ['over budget', 'within budget', 'out of budget'], answer: 1, explain: '"Within budget" = trong hạn mức ngân sách; "over budget" = vượt ngân sách.' },
      { q: 'Khi bạn tự ứng tiền mua văn phòng phẩm cho công ty rồi nộp hóa đơn nhận lại tiền, động từ dùng là:', options: ['reimburse', 'borrow', 'lend'], answer: 0, explain: '"Reimburse" = hoàn lại số tiền nhân viên đã chi trả thay công ty.' },
      { q: 'Từ "quote" khi làm việc với nhà cung cấp nghĩa là:', options: ['Câu danh ngôn', 'Bảng báo giá', 'Hợp đồng lao động'], answer: 1, explain: '"Quote" (viết ngắn của quotation) là bảng báo giá dự kiến.' }
    ]
  },
  {
    id: 'comm-33',
    category: 'daily',
    icon: '🆘',
    title: 'Xử lý tình huống khẩn cấp & Báo mất đồ',
    subtitle: 'Bình tĩnh kêu gọi giúp đỡ, mô tả đồ bị mất và xử lý sự cố khi đi xa',
    vocab: [
      { word: 'emergency', ipa: '/ɪˈmɜːdʒənsi/', meaning: 'tình huống khẩn cấp' },
      { word: 'lost and found', ipa: '/lɒst ænd faʊnd/', meaning: 'quầy đồ thất lạc' },
      { word: 'missing', ipa: '/ˈmɪsɪŋ/', meaning: 'bị mất, thất lạc' },
      { word: 'wallet', ipa: '/ˈwɒlɪt/', meaning: 'ví tiền' },
      { word: 'embassy', ipa: '/ˈembəsi/', meaning: 'đại sứ quán' },
      { word: 'police station', ipa: '/pəˈliːs ˈsteɪʃn/', meaning: 'đồn cảnh sát' }
    ],
    patterns: [
      { en: 'Help! Please call an ambulance / the police!', vi: 'Cứu với! Làm ơn gọi xe cấp cứu / cảnh sát giúp tôi!', note: 'Nói to, ngắn gọn và rõ ràng trong tình huống khẩn cấp.' },
      { en: 'Excuse me, I lost my wallet. Where is the lost and found?', vi: 'Xin lỗi, tôi bị mất ví. Quầy đồ thất lạc ở đâu vậy ạ?', note: 'Hỏi ngay nhân viên sân bay, ga tàu hoặc trung tâm thương mại.' },
      { en: 'I think I left my phone on the bus.', vi: 'Tôi nghĩ mình để quên điện thoại trên xe buýt rồi.', note: 'Dùng "leave + đồ vật + ở đâu" (không dùng "forget" khi có địa điểm đi kèm).' },
      { en: "It's a small black backpack with a red keychain.", vi: 'Đó là một chiếc ba lô đen nhỏ có móc khóa màu đỏ.', note: 'Mô tả: kích thước + màu sắc + đặc điểm nhận dạng.' },
      { en: 'My phone battery died. Could I borrow your phone for a quick call?', vi: 'Điện thoại tôi hết pin rồi. Tôi mượn điện thoại bạn gọi nhanh một cuộc được không?', note: 'Rất thực tế khi bị lạc đường và hết pin.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Excuse me! I think I left my passport at the security checkpoint.', vi: 'Xin lỗi! Tôi nghĩ mình để quên hộ chiếu ở cổng kiểm tra an ninh rồi.' },
      { speaker: 'B', en: "Don't panic, let me help you. When did you go through security?", vi: 'Đừng hoảng nhé, để tôi giúp bạn. Bạn đi qua cổng an ninh lúc nào?' },
      { speaker: 'A', en: 'About ten minutes ago. It has a dark blue cover with a sticker on it.', vi: 'Khoảng 10 phút trước ạ. Nó có vỏ bọc màu xanh đậm và dán sticker.' },
      { speaker: 'B', en: "Let's check the lost and found desk right away — I'll walk you there.", vi: 'Mình ra quầy đồ thất lạc kiểm tra ngay nhé — tôi dẫn bạn tới đó.' }
    ],
    quiz: [
      { q: 'Câu nào ĐÚNG ngữ pháp khi nói "Tôi để quên chìa khóa ở nhà"?', options: ['I forgot my keys at home.', 'I left my keys at home.', 'I lost my keys at home yesterday.'], answer: 1, explain: 'Khi nhắc đến địa điểm để quên, tiếng Anh chuẩn dùng "leave" (left), không dùng "forget".' },
      { q: 'Quầy tiếp nhận đồ thất lạc ở sân bay / siêu thị gọi là gì?', options: ['Lost and found', 'Buy and sell', 'Check and go'], answer: 0, explain: '"Lost and found" là quầy giữ đồ nhặt được / báo mất đồ.' },
      { q: 'Khi mất hộ chiếu ở nước ngoài, ngoài cảnh sát bạn cần liên hệ nơi nào?', options: ['The embassy (Đại sứ quán)', 'The pharmacy (Nhà thuốc)', 'The bakery (Tiệm bánh)'], answer: 0, explain: 'Đại sứ quán (embassy) là nơi hỗ trợ cấp lại giấy tờ thông hành khẩn cấp.' }
    ]
  },
  {
    id: 'comm-34',
    category: 'office',
    icon: '🎉',
    title: 'Chúc mừng đồng nghiệp & Giao tiếp tiệc công ty',
    subtitle: 'Chúc mừng thăng chức, sinh nhật và trò chuyện thoải mái trong tiệc nhóm',
    vocab: [
      { word: 'congratulations', ipa: '/kənˌɡrætʃəˈleɪʃnz/', meaning: 'chúc mừng' },
      { word: 'promotion', ipa: '/prəˈməʊʃn/', meaning: 'sự thăng chức' },
      { word: 'well deserved', ipa: '/wel dɪˈzɜːvd/', meaning: 'hoàn toàn xứng đáng' },
      { word: 'make a toast', ipa: '/meɪk ə təʊst/', meaning: 'nâng ly chúc mừng' },
      { word: 'milestone', ipa: '/ˈmaɪlstəʊn/', meaning: 'cột mốc đáng nhớ' },
      { word: 'cheers', ipa: '/tʃɪəz/', meaning: 'cạn ly / chúc mừng!' }
    ],
    patterns: [
      { en: 'Congratulations on your promotion! You totally deserve it!', vi: 'Chúc mừng bạn được thăng chức nhé! Bạn hoàn toàn xứng đáng!', note: 'Cấu trúc "Congratulations on + N/V-ing".' },
      { en: "I'm so happy for you! Wishing you all the best in your new role.", vi: 'Mình mừng cho bạn quá! Chúc bạn mọi điều tốt đẹp ở vị trí mới nhé.', note: 'Ấm áp, chân thành và rất chuyên nghiệp.' },
      { en: "Let's make a toast to our team's hard work this quarter!", vi: 'Cùng nâng ly chúc mừng sự nỗ lực của cả nhóm quý này nào!', note: 'Câu nâng ly ngắn gọn, dễ thuộc trong tiệc công ty.' },
      { en: "It's so nice to finally chat outside of work!", vi: 'Thật vui vì cuối cùng cũng được trò chuyện ngoài công việc!', note: 'Mở đầu trò chuyện rất tự nhiên trong tiệc team building.' },
      { en: 'Have you tried the food over there? It is amazing!', vi: 'Bạn đã thử đồ ăn bên kia chưa? Ngon tuyệt luôn!', note: 'Cách bắt chuyện dễ nhất với đồng nghiệp phòng ban khác.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hey Trang! Congratulations on your promotion to Team Lead!', vi: 'Chào Trang! Chúc mừng bạn lên chức Trưởng nhóm nhé!' },
      { speaker: 'B', en: 'Thank you so much, Duc! I really appreciate your support all year.', vi: 'Cảm ơn Đức nhiều lắm! Mình thực sự biết ơn sự hỗ trợ của bạn suốt năm qua.' },
      { speaker: 'A', en: 'It is well deserved! Are you excited about the new project?', vi: 'Hoàn toàn xứng đáng luôn! Bạn có háo hức với dự án mới không?' },
      { speaker: 'B', en: "Definitely! Come on, let's grab a drink and celebrate with the team. Cheers!", vi: 'Chắc chắn rồi! Nào, lấy đồ uống rồi ăn mừng cùng cả nhóm thôi. Cạn ly!' }
    ],
    quiz: [
      { q: 'Hoàn thành câu chúc mừng: "Congratulations _____ winning the award!"', options: ['for', 'on', 'about'], answer: 1, explain: 'Giới từ đi với "congratulations" luôn là "on": Congratulations on sth.' },
      { q: 'Cụm "It is well deserved!" có nghĩa là gì?', options: ['Thật là may mắn tình cờ', 'Hoàn toàn xứng đáng với công sức bỏ ra', 'Không có gì đặc biệt'], answer: 1, explain: '"Well deserved" = hoàn toàn xứng đáng.' },
      { q: 'Khi muốn mời mọi người nâng ly chúc mừng trong tiệc, bạn nói:', options: ["Let's make a toast!", "Let's make a bread!", "Let's cook dinner!"], answer: 0, explain: '"Make a toast (to sth)" nghĩa là nâng ly chúc mừng.' }
    ]
  },
  {
    id: 'comm-35',
    category: 'daily',
    icon: '🤔',
    title: 'Hỏi ý kiến, đồng ý & Từ chối lịch sự',
    subtitle: 'Trao đổi quan điểm thoải mái và nói "không" khéo léo mà không làm mất lòng',
    vocab: [
      { word: 'up to you', ipa: '/ʌp tuː juː/', meaning: 'tùy bạn quyết định' },
      { word: 'makes sense', ipa: '/meɪks sens/', meaning: 'nghe có lý đấy' },
      { word: 'rain check', ipa: '/reɪn tʃek/', meaning: 'hẹn dịp khác nhé' },
      { word: 'sounds good', ipa: '/saʊndz ɡʊd/', meaning: 'nghe hay đấy' },
      { word: 'to be honest', ipa: '/tuː biː ˈɒnɪst/', meaning: 'thành thật mà nói' },
      { word: 'pass on', ipa: '/pɑːs ɒn/', meaning: 'xin phép bỏ qua / không tham gia' }
    ],
    patterns: [
      { en: 'What do you think about going to Da Lat next month?', vi: 'Bạn nghĩ sao về việc đi Đà Lạt tháng sau?', note: 'Hỏi ý kiến mở để cùng bàn bạc.' },
      { en: 'That makes total sense! I totally agree with you.', vi: 'Nghe quá hợp lý luôn! Mình hoàn toàn đồng ý với bạn.', note: '"Makes sense" rất tự nhiên khi đồng tình với lập luận của ai đó.' },
      { en: "Sounds good to me! I'm in.", vi: 'Nghe ổn áp đấy! Mình tham gia luôn.', note: '"I\'m in" = "Mình chơi/tham gia nhé!" (rất hay dùng khi rủ đi chơi).' },
      { en: "I'd love to, but I already have plans tonight.", vi: 'Mình rất muốn đi, nhưng tối nay mình có kế hoạch mất rồi.', note: 'Công thức từ chối vàng: Thể hiện thiện chí ("I\'d love to") + Lý do ngắn.' },
      { en: 'Thanks for inviting me! Can I take a rain check?', vi: 'Cảm ơn đã rủ mình nhé! Để dịp khác nha?', note: '"Take a rain check" = hẹn lần sau nhé, cực kỳ lịch sự.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hey, a few of us are going bowling tonight. Want to join?', vi: 'Này, tụi mình mấy đứa tối nay đi chơi bowling. Bạn đi cùng không?' },
      { speaker: 'B', en: "Oh, I'd love to, but I'm super tired after work today. Can I take a rain check?", vi: 'Ôi mình thích lắm nhưng hôm nay đi làm về mệt quá. Hẹn dịp khác nhé?' },
      { speaker: 'A', en: 'Of course! Get some rest. How about coffee this Sunday instead?', vi: 'Tất nhiên rồi! Nghỉ ngơi đi nhé. Hay Chủ nhật này đi cà phê nha?' },
      { speaker: 'B', en: "Sounds good to me! I'm definitely in for Sunday.", vi: 'Nghe tuyệt đấy! Chủ nhật thì mình chắc chắn đi.' }
    ],
    quiz: [
      { q: 'Khi muốn từ chối lời mời đi chơi một cách lịch sự và hẹn lần sau, bạn nói:', options: ["I don't like you.", "I'd love to, but I'm busy. Can I take a rain check?", 'Never invite me again.'], answer: 1, explain: '"I\'d love to, but..." + "take a rain check" là cách từ chối tinh tế nhất.' },
      { q: 'Khi bạn đồng ý hào hứng tham gia một kế hoạch bạn bè rủ, bạn nói:', options: ["I'm in!", "I'm out!", "I'm under!"], answer: 0, explain: '"I\'m in!" = Mình tham gia; "Count me in!" cũng có nghĩa tương tự.' },
      { q: 'Câu "That makes sense!" có nghĩa là gì?', options: ['Điều đó vô lý quá', 'Nghe có lý / hợp lý đấy', 'Tôi không hiểu gì cả'], answer: 1, explain: '"Make sense" = có lý, dễ hiểu, hợp logic.' }
    ]
  },
  {
    id: 'comm-36',
    category: 'office',
    icon: '✅',
    title: 'Kết thúc cuộc họp & Tóm tắt việc cần làm (Action items)',
    subtitle: 'Chốt lại quyết định quan trọng, phân rõ đầu việc và gửi biên bản nhanh gọn',
    vocab: [
      { word: 'action item', ipa: '/ˈækʃn ˈaɪtəm/', meaning: 'đầu việc cụ thể cần làm sau họp' },
      { word: 'recap', ipa: '/ˈriːkæp/', meaning: 'tóm tắt lại các ý chính' },
      { word: 'follow up', ipa: '/ˈfɒləʊ ʌp/', meaning: 'theo sát, cập nhật tiếp' },
      { word: 'meeting notes', ipa: '/ˈmiːtɪŋ nəʊts/', meaning: 'ghi chú / biên bản cuộc họp' },
      { word: 'next steps', ipa: '/nekst steps/', meaning: 'các bước tiếp theo' },
      { word: 'wrap up', ipa: '/ræp ʌp/', meaning: 'khép lại, kết thúc cuộc họp' }
    ],
    patterns: [
      { en: 'Before we wrap up, let me quickly recap our action items.', vi: 'Trước khi kết thúc, để mình tóm tắt nhanh các đầu việc cần làm nhé.', note: 'Tóm tắt cuối họp giúp tránh hiểu nhầm và sót việc.' },
      { en: 'So our next steps are: [Name] will do A, and I will do B.', vi: 'Vậy các bước tiếp theo là: [Tên] sẽ làm A, còn mình sẽ làm B.', note: 'Luôn gắn 3 yếu tố: Ai làm + Làm gì + Khi nào xong.' },
      { en: 'Does anyone have any final questions before we close?', vi: 'Có ai còn câu hỏi cuối cùng nào trước khi mình kết thúc không?', note: 'Đảm bảo mọi người đều đã rõ thông tin.' },
      { en: "I'll share the meeting notes in our group chat right after this.", vi: 'Mình sẽ gửi biên bản họp vào nhóm chat ngay sau cuộc họp này.', note: 'Thể hiện sự chuyên nghiệp và chủ động.' },
      { en: 'Thanks everyone for a productive meeting! Have a great rest of your day.', vi: 'Cảm ơn mọi người vì buổi họp hiệu quả! Chúc mọi người phần còn lại của ngày tốt lành.', note: 'Câu kết tích cực, lịch sự.' }
    ],
    dialogue: [
      { speaker: 'A', en: "We're almost out of time, so let's quickly recap our next steps.", vi: 'Sắp hết giờ rồi, mình tóm tắt nhanh các bước tiếp theo nhé.' },
      { speaker: 'B', en: 'Sure! I will finalize the budget by Thursday, and Nam will email the client.', vi: 'Ok! Mình sẽ chốt ngân sách trước thứ Năm, còn Nam sẽ gửi email cho khách.' },
      { speaker: 'A', en: "Perfect. I'll send the meeting notes and follow up with everyone on Friday.", vi: 'Hoàn hảo. Mình sẽ gửi biên bản họp và cập nhật lại với mọi người vào thứ Sáu.' },
      { speaker: 'B', en: 'Thanks for leading the call! Have a great afternoon, everyone.', vi: 'Cảm ơn bạn đã dẫn dắt cuộc họp! Chúc mọi người buổi chiều tốt lành.' }
    ],
    quiz: [
      { q: 'Trong cuộc họp, "action items" là gì?', options: ['Các bộ phim hành động', 'Danh sách các đầu việc cụ thể cần thực hiện sau cuộc họp', 'Các câu chuyện phiếm đầu giờ'], answer: 1, explain: '"Action items" là các công việc cụ thể được phân công kèm người phụ trách và hạn chót.' },
      { q: 'Động từ "recap" cuối cuộc họp có nghĩa là:', options: ['Hủy cuộc họp', 'Tóm tắt ngắn gọn lại những điểm đã thống nhất', 'Bắt đầu lại từ đầu'], answer: 1, explain: '"Recap" = điểm lại / tóm tắt nhanh những nội dung chính.' },
      { q: 'Cụm "We\'re almost out of time" báo hiệu điều gì?', options: ['Chúng ta còn rất nhiều thời gian', 'Cuộc họp sắp hết giờ rồi', 'Đồng hồ bị hỏng'], answer: 1, explain: '"Out of time" = hết giờ, dùng để nhắc khéo cả nhóm chốt lại nội dung.' }
    ]
  },
  {
    id: 'comm-37',
    category: 'daily',
    icon: '🌍',
    title: 'Giao tiếp du lịch & Kết bạn quốc tế tự tin',
    subtitle: 'Trò chuyện cởi mở với du khách quốc tế, giới thiệu văn hóa Việt Nam và giữ liên lạc',
    vocab: [
      { word: 'must-try', ipa: '/mʌst traɪ/', meaning: 'nhất định phải thử' },
      { word: 'local specialty', ipa: '/ˈləʊkl ˈspeʃəlti/', meaning: 'đặc sản địa phương' },
      { word: 'sightseeing', ipa: '/ˈsaɪtsiːɪŋ/', meaning: 'đi tham quan ngắm cảnh' },
      { word: 'keep in touch', ipa: '/kiːp ɪn tʌtʃ/', meaning: 'giữ liên lạc' },
      { word: 'memorable', ipa: '/ˈmemərəbl/', meaning: 'đáng nhớ' },
      { word: 'safe travels', ipa: '/seɪf ˈtrævlz/', meaning: 'chúc thượng lộ bình an' }
    ],
    patterns: [
      { en: 'How long are you staying in Vietnam?', vi: 'Bạn sẽ ở Việt Nam trong bao lâu?', note: 'Câu hỏi cực dễ mở đầu với du khách nước ngoài.' },
      { en: 'What has been your favorite place so far?', vi: 'Tới giờ nơi bạn thích nhất là ở đâu?', note: 'Hỏi trải nghiệm giúp cuộc trò chuyện kéo dài rất tự nhiên.' },
      { en: 'Pho and Banh Mi are must-try local specialties here!', vi: 'Phở và Bánh mì là những đặc sản địa phương nhất định phải thử ở đây!', note: 'Tự tin giới thiệu ẩm thực và văn hóa Việt Nam.' },
      { en: "It was so great meeting you! Let's keep in touch on Instagram.", vi: 'Rất vui được gặp bạn! Mình giữ liên lạc qua Instagram nhé.', note: 'Chủ động kết nối sau khi trò chuyện hợp cạ.' },
      { en: 'Have a safe flight and enjoy the rest of your trip!', vi: 'Chúc bạn bay bình an và tận hưởng phần còn lại của chuyến đi nhé!', note: 'Lời chào tạm biệt ấm áp và để lại ấn tượng đẹp.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi! Are you traveling around Vietnam? How do you like it so far?', vi: 'Chào bạn! Bạn đang đi du lịch vòng quanh Việt Nam à? Tới giờ bạn thấy thế nào?' },
      { speaker: 'B', en: 'I love it! The people are so friendly, and the street food is incredible.', vi: 'Mình mê lắm! Mọi người cực kỳ thân thiện và đồ ăn đường phố thì tuyệt đỉnh.' },
      { speaker: 'A', en: 'If you go to Hoi An, Cao Lau is a must-try local specialty!', vi: 'Nếu bạn đi Hội An thì Cao lầu là đặc sản nhất định phải thử đấy!' },
      { speaker: 'B', en: "Thanks for the tip! Let's keep in touch — can I add you on Instagram?", vi: 'Cảm ơn gợi ý hay nhé! Mình giữ liên lạc nha — mình kết bạn Instagram được không?' }
    ],
    quiz: [
      { q: 'Khi muốn nói một món ăn địa phương "nhất định phải thử", bạn dùng từ nào?', options: ['must-try', 'never-try', 'must-leave'], answer: 0, explain: '"Must-try" (tính từ ghép) nghĩa là rất ngon/đáng trải nghiệm, không nên bỏ lỡ.' },
      { q: 'Cụm "Let\'s keep in touch!" có nghĩa là gì?', options: ['Đừng chạm vào tôi', 'Hãy giữ liên lạc với nhau nhé!', 'Hẹn gặp lại vào ngày mai lúc 8 giờ'], answer: 1, explain: '"Keep in touch" = giữ liên lạc thường xuyên với bạn mới quen.' },
      { q: 'Lời chúc nào tự nhiên nhất khi tiễn bạn quốc tế tiếp tục hành trình du lịch?', options: ['Safe travels! Enjoy the rest of your trip!', 'Go away quickly!', 'Never come back!'], answer: 0, explain: '"Safe travels!" là lời chúc thượng lộ bình an rất thân thiện và phổ biến.' }
    ]
  }
];
