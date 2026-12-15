export const COMM_ENRICH = {
  'comm-1': {
    extraVocab: [
      { word: 'hometown', ipa: '/ˈhəʊmtaʊn/', meaning: 'quê nhà' },
      { word: 'originally', ipa: '/əˈrɪdʒənəli/', meaning: 'vốn dĩ, ban đầu (quê gốc)' },
      { word: 'introduce myself', ipa: '/ˌɪntrəˈdjuːs maɪˈself/', meaning: 'tự giới thiệu bản thân' },
      { word: 'pleasure', ipa: '/ˈpleʒə(r)/', meaning: 'niềm vinh hạnh' },
      { word: 'based in', ipa: '/beɪst ɪn/', meaning: 'làm việc / đặt trụ sở tại' },
      { word: 'stay in touch', ipa: '/steɪ ɪn tʌtʃ/', meaning: 'giữ liên lạc' }
    ],
    extraPatterns: [
      { en: "Let me introduce myself — I'm [Name].", vi: 'Để mình tự giới thiệu nhé — mình là [Tên].', note: 'Lịch sự và tự tin khi bắt chuyện ở sự kiện hoặc buổi gặp mặt.' },
      { en: "I'm originally from [City], but I'm based in [City] now.", vi: 'Mình quê gốc ở [Thành phố], nhưng hiện đang làm việc ở [Thành phố].', note: 'Cách nói tự nhiên hơn khi bạn chuyển lên thành phố lớn làm việc.' },
      { en: "It's a pleasure meeting you! How do you know the host?", vi: 'Rất hân hạnh được gặp bạn! Bạn quen chủ tiệc như thế nào vậy?', note: 'Câu hỏi nối chuyện rất hiệu quả ở tiệc hoặc buổi giao lưu.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "I'm a software engineer, originally from Da Nang but based here now.", vi: 'Mình là kỹ sư phần mềm, quê gốc ở Đà Nẵng nhưng giờ sống ở đây.' },
      { speaker: 'B', en: "Oh nice! Let's stay in touch — it was a real pleasure meeting you, Minh.", vi: 'Ồ tuyệt quá! Giữ liên lạc nhé — rất hân hạnh được gặp bạn, Minh.' }
    ],
    aiScenario: {
      role: 'Người bạn mới gặp tại một buổi giao lưu tiếng Anh',
      turns: [
        { ai: "Hi there! I don't think we've met yet. I'm Alex — what's your name and what do you do?", vi: 'Chào bạn! Hình như chúng ta chưa gặp nhau. Mình là Alex — bạn tên gì và làm nghề gì?', hint: 'Giới thiệu tên và nghề nghiệp: "Hi Alex, I\'m [Name]. I work as a..."' },
        { ai: "That sounds really interesting! Where are you originally from, and how long have you lived here?", vi: 'Nghe thú vị thật đấy! Bạn quê gốc ở đâu và sống ở đây được bao lâu rồi?', hint: 'Dùng "I\'m originally from..." và "I have lived here for..."' },
        { ai: "Nice! Is this your first time coming to an event like this?", vi: 'Tuyệt! Đây có phải lần đầu bạn tham gia một buổi giao lưu như thế này không?', hint: 'Trả lời "Yes, it\'s my first time..." hoặc "No, I have been here a few times..."' },
        { ai: "It was a real pleasure chatting with you! Would you like to stay in touch?", vi: 'Nói chuyện với bạn vui quá! Chúng ta giữ liên lạc nhé?', hint: 'Đồng ý lịch sự: "Sure, I\'d love to! Let\'s exchange..."' }
      ]
    }
  },
  'comm-2': {
    extraVocab: [
      { word: 'commute', ipa: '/kəˈmjuːt/', meaning: 'quãng đường đi làm hằng ngày' },
      { word: 'sleepy', ipa: '/ˈsliːpi/', meaning: 'buồn ngủ' },
      { word: 'packed schedule', ipa: '/pækt ˈʃedjuːl/', meaning: 'lịch trình kín mít' },
      { word: 'caffeine', ipa: '/ˈkæfiːn/', meaning: 'caffeine (chất kích thích tỉnh táo)' },
      { word: 'hang in there', ipa: '/hæŋ ɪn ðeə(r)/', meaning: 'cố lên nhé' },
      { word: 'productive', ipa: '/prəˈdʌktɪv/', meaning: 'năng suất, hiệu quả' }
    ],
    extraPatterns: [
      { en: 'How was your commute this morning?', vi: 'Sáng nay bạn đi làm có thuận lợi không?', note: 'Hỏi thăm nhẹ nhàng về chuyện đi lại sáng sớm.' },
      { en: 'I have a pretty packed schedule today.', vi: 'Hôm nay lịch của mình kín mít luôn.', note: 'Cách nói tự nhiên thay cho "I am very busy".' },
      { en: 'Hope you have a productive day!', vi: 'Chúc bạn một ngày làm việc thật hiệu quả nhé!', note: 'Câu chúc kết thúc lời chào buổi sáng cực kỳ thiện cảm.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Good idea! I definitely need some caffeine too before my packed schedule starts.', vi: 'Ý hay đấy! Mình cũng cần nạp chút caffeine trước khi lịch trình kín mít bắt đầu.' },
      { speaker: 'B', en: "Let's go together then. Hope you have a productive day, David!", vi: 'Vậy đi chung luôn nhé. Chúc bạn một ngày làm việc hiệu quả, David!' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp cùng phòng gặp nhau ở quầy pantry buổi sáng',
      turns: [
        { ai: "Good morning! You're here early today. How was your weekend?", vi: 'Chào buổi sáng! Hôm nay bạn đến sớm thế. Cuối tuần của bạn thế nào?', hint: 'Kể ngắn về cuối tuần: "Morning! It was relaxing / pretty busy. I..."' },
        { ai: "Nice! How was the traffic on your commute this morning?", vi: 'Tuyệt! Sáng nay đường đi làm có kẹt xe không?', hint: 'Nói về giao thông: "The traffic was terrible / smooth today."' },
        { ai: "I feel you! Do you have a packed schedule today, or is it a lighter day?", vi: 'Mình hiểu mà! Hôm nay lịch của bạn có kín không hay cũng nhẹ nhàng?', hint: 'Trả lời "I have a few meetings..." hoặc "It\'s pretty packed today."' },
        { ai: "I'm about to grab a coffee before starting. Want me to get you anything?", vi: 'Mình sắp đi lấy ly cà phê trước khi làm việc. Bạn có muốn mình lấy giúp gì không?', hint: 'Cảm ơn hoặc gọi nhẹ: "Yes please, an iced coffee..." hoặc "No thanks, I\'m good!"' }
      ]
    }
  },
  'comm-3': {
    extraVocab: [
      { word: 'specials', ipa: '/ˈspeʃlz/', meaning: 'món đặc biệt trong ngày' },
      { word: 'vegetarian', ipa: '/ˌvedʒəˈteəriən/', meaning: 'ăn chay' },
      { word: 'spicy', ipa: '/ˈspaɪsi/', meaning: 'cay' },
      { word: 'refill', ipa: '/ˈriːfɪl/', meaning: 'rót thêm, châm thêm nước' },
      { word: 'split the bill', ipa: '/splɪt ðə bɪl/', meaning: 'chia tiền hóa đơn' },
      { word: 'keep the receipt', ipa: '/kiːp ðə rɪˈsiːt/', meaning: 'giữ hóa đơn' }
    ],
    extraPatterns: [
      { en: 'Do you have any vegetarian options?', vi: 'Quán mình có món chay nào không ạ?', note: 'Rất hữu ích khi đi ăn cùng bạn bè hoặc đối tác ăn chay.' },
      { en: 'Could you make it not too spicy, please?', vi: 'Bạn làm giúp mình đừng cay quá nhé?', note: 'Dễ dàng điều chỉnh khẩu vị khi gọi món.' },
      { en: 'Can we split the bill, please?', vi: 'Cho tụi mình chia hóa đơn được không ạ?', note: 'Dùng khi đi ăn nhóm và muốn thanh toán riêng.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Of course! You can tap your card right here. Would you like a receipt?', vi: 'Được ạ! Bạn chạm thẻ ở đây nhé. Bạn có muốn lấy hóa đơn không?' },
      { speaker: 'B', en: 'No receipt needed, thanks. Have a great day!', vi: 'Không cần hóa đơn đâu, cảm ơn bạn. Chúc một ngày tốt lành!' }
    ],
    aiScenario: {
      role: 'Nhân viên phục vụ tại quán cà phê / nhà hàng',
      turns: [
        { ai: "Hi, welcome in! Here is the menu. Can I get you started with a drink?", vi: 'Chào bạn, mời vào! Đây là thực đơn. Bạn muốn gọi đồ uống trước không ạ?', hint: 'Gọi đồ uống: "Can I have an iced latte / orange juice, please?"' },
        { ai: "Sure! Would you like less sugar or less ice with that?", vi: 'Vâng ạ! Bạn có muốn ít đường hay ít đá không?', hint: 'Tùy chỉnh: "Less sugar and less ice, please." hoặc "Normal is fine."' },
        { ai: "Got it. Are you ready to order food, or would you like to hear today's specials?", vi: 'Mình ghi nhận rồi. Bạn sẵn sàng gọi đồ ăn chưa hay muốn nghe món đặc biệt hôm nay?', hint: 'Hỏi gợi ý: "What do you recommend?" hoặc gọi trực tiếp 1 món.' },
        { ai: "Great choice! Is this for here or to go, and how would you like to pay?", vi: 'Lựa chọn tuyệt vời! Bạn dùng tại chỗ hay mang đi, và bạn thanh toán thế nào ạ?', hint: 'Trả lời "For here / To go" và "I\'ll pay by card / cash."' }
      ]
    }
  },
  'comm-4': {
    extraVocab: [
      { word: 'subject line', ipa: '/ˈsʌbdʒɪkt laɪn/', meaning: 'dòng tiêu đề email' },
      { word: 'forward', ipa: '/ˈfɔːwəd/', meaning: 'chuyển tiếp email' },
      { word: 'cc (carbon copy)', ipa: '/ˌsiː ˈsiː/', meaning: 'đồng gửi cho ai đó' },
      { word: 'follow up on', ipa: '/ˈfɒləʊ ʌp ɒn/', meaning: 'hỏi thăm lại tiến độ việc gì' },
      { word: 'clarify', ipa: '/ˈklærəfaɪ/', meaning: 'làm rõ thông tin' },
      { word: 'kind regards', ipa: '/kaɪnd rɪˈɡɑːdz/', meaning: 'trân trọng (lịch sự, ấm áp)' }
    ],
    extraPatterns: [
      { en: 'Just following up on my previous email.', vi: 'Mình nhắn lại để hỏi thăm tiến độ email trước đó.', note: 'Cách nhắc nhẹ nhàng khi đối phương chưa phản hồi.' },
      { en: 'I have CC’d [Name] so she stays in the loop.', vi: 'Mình có CC [Tên] để bạn ấy nắm cùng thông tin.', note: '"Stay in the loop" nghĩa là luôn được cập nhật thông tin.' },
      { en: 'Could you clarify one quick detail in section 2?', vi: 'Bạn làm rõ giúp mình một chi tiết nhỏ ở mục 2 được không?', note: 'Hỏi lại thông tin trong email một cách chuyên nghiệp.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Perfect, thanks! Could you also CC our manager when you reply?", vi: 'Tuyệt, cảm ơn bạn! Lúc trả lời bạn nhớ CC quản lý giúp mình nhé?' },
      { speaker: 'B', en: 'Sure thing, I will keep her in the loop!', vi: 'Chắc chắn rồi, mình sẽ CC để chị ấy cùng nắm thông tin!' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp nước ngoài đang trao đổi về báo cáo qua email',
      turns: [
        { ai: "Hi! I'm just following up on the weekly report — did you have a chance to send the email yet?", vi: 'Chào bạn! Mình hỏi thăm về báo cáo tuần — bạn đã kịp gửi email chưa?', hint: 'Xác nhận đã gửi hoặc sắp gửi: "Yes, I just sent it..." / "I will send it shortly..."' },
        { ai: "Great! Did you attach the updated Excel sheet as well?", vi: 'Tuyệt! Bạn có đính kèm file Excel bản cập nhật luôn không?', hint: 'Dùng "Yes, please find the attached file..." hoặc báo sẽ gửi thêm.' },
        { ai: "Thanks! Should I CC anyone else from your team when I reply with feedback?", vi: 'Cảm ơn! Khi mình trả lời góp ý có cần CC thêm ai trong nhóm bạn không?', hint: 'Nói "Please CC my manager..." hoặc "No need, just reply to me."' },
        { ai: "Got it. When do you need my feedback by so you can finalize it?", vi: 'Mình rõ rồi. Bạn cần góp ý của mình trước khi nào để chốt báo cáo?', hint: 'Nêu mốc thời gian: "Before 4 p.m. today if possible. Thank you in advance!"' }
      ]
    }
  },
  'comm-5': {
    extraVocab: [
      { word: 'intersection', ipa: '/ˌɪntəˈsekʃn/', meaning: 'ngã tư, giao lộ' },
      { word: 'crosswalk', ipa: '/ˈkrɒswɔːk/', meaning: 'vạch sang đường' },
      { word: 'landmark', ipa: '/ˈlændmɑːk/', meaning: 'địa điểm mốc dễ nhận biết' },
      { word: 'dead end', ipa: '/ded end/', meaning: 'đường cụt' },
      { word: 'head north / south', ipa: '/hed nɔːθ/', meaning: 'đi về hướng bắc / nam' },
      { word: 'lost', ipa: '/lɒst/', meaning: 'bị lạc đường' }
    ],
    extraPatterns: [
      { en: "Excuse me, I think I'm a bit lost. Could you point me to [Place]?", vi: 'Xin lỗi, hình như mình hơi bị lạc. Bạn chỉ giúp mình hướng tới [Địa điểm] được không?', note: 'Cách nhờ chỉ đường rất tự nhiên và dễ nhận được sự giúp đỡ.' },
      { en: 'Cross the street at the crosswalk and keep walking.', vi: 'Băng qua đường ở vạch kẻ rồi đi tiếp nhé.', note: 'Hướng dẫn rõ ràng cho người đi bộ.' },
      { en: 'Is it within walking distance, or should I take a bus?', vi: 'Chỗ đó có đi bộ được không hay mình nên bắt xe buýt?', note: 'Hỏi để quyết định phương tiện di chuyển hợp lý.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Awesome, thank you so much! Is there a landmark right next to the entrance?', vi: 'Tuyệt quá, cảm ơn bạn nhiều! Có địa điểm mốc nào ngay cạnh lối vào không ạ?' },
      { speaker: 'B', en: "Yes, there's a big blue coffee shop right on the corner. Have a good one!", vi: 'Có đấy, có một quán cà phê màu xanh lớn ngay góc đường. Chúc bạn đi vui vẻ!' }
    ],
    aiScenario: {
      role: 'Người dân địa phương thân thiện đang đứng trên phố',
      turns: [
        { ai: "Hi there! You look like you're checking your map — are you looking for somewhere?", vi: 'Chào bạn! Trông bạn đang xem bản đồ — bạn đang tìm đường đi đâu à?', hint: 'Hỏi đường: "Excuse me, how do I get to the museum / train station?"' },
        { ai: "Oh, that's easy! Go straight for two blocks and turn right at the traffic lights. Got it so far?", vi: 'Ồ, dễ thôi! Đi thẳng 2 dãy nhà rồi rẽ phải ở đèn giao thông. Bạn nắm được chưa?', hint: 'Xác nhận và hỏi thêm: "Got it! And how long does it take to walk there?"' },
        { ai: "It's about a 10-minute walk, right across from the central park. Would you rather walk or take a bus?", vi: 'Đi bộ khoảng 10 phút, ngay đối diện công viên trung tâm. Bạn thích đi bộ hay đi xe buýt?', hint: 'Trả lời lựa chọn: "I\'ll walk, thanks!" hoặc "Which bus should I take?"' },
        { ai: "You're very welcome! Enjoy your visit — you can't miss the big sign out front!", vi: 'Không có chi! Chúc bạn đi chơi vui — bạn sẽ thấy ngay bảng hiệu lớn phía trước!' , hint: 'Cảm ơn và chào tạm biệt: "Thank you so much for your help! Have a great day!"' }
      ]
    }
  },
  'comm-6': {
    extraVocab: [
      { word: 'time slot', ipa: '/taɪm slɒt/', meaning: 'khung giờ trống' },
      { word: 'push back', ipa: '/pʊʃ bæk/', meaning: 'lùi lịch lại muộn hơn' },
      { word: 'move up', ipa: '/muːv ʌp/', meaning: 'đẩy lịch lên sớm hơn' },
      { word: 'tentative', ipa: '/ˈtentətɪv/', meaning: 'dự kiến, tạm chốt' },
      { word: 'time zone', ipa: '/ˈtaɪm zəʊn/', meaning: 'múi giờ' },
      { word: 'double-booked', ipa: '/ˌdʌbl ˈbʊkt/', meaning: 'bị đặt trùng hai lịch cùng lúc' }
    ],
    extraPatterns: [
      { en: 'Could we push the meeting back by 30 minutes?', vi: 'Tụi mình lùi cuộc họp lại 30 phút được không?', note: '"Push back" = dời muộn hơn; "move up" = dời sớm hơn.' },
      { en: 'Here are two time slots that work for me.', vi: 'Đây là hai khung giờ tiện cho mình.', note: 'Đưa 2 lựa chọn giúp chốt lịch nhanh chỉ trong một tin nhắn.' },
      { en: "Let's keep Friday morning as a tentative slot.", vi: 'Mình cứ tạm giữ sáng thứ Sáu làm lịch dự kiến nhé.', note: 'Dùng khi còn chờ thêm một người nữa xác nhận.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Got the invite, thanks! Just in case, how long should we book the room for?', vi: 'Mình nhận được lời mời rồi, cảm ơn! Phòng hờ thôi, mình nên đặt phòng bao lâu?' },
      { speaker: 'B', en: 'Let’s book it for 45 minutes so we don’t have to rush.', vi: 'Đặt 45 phút đi để tụi mình không phải vội.' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp dự án đang cần hẹn lịch họp với bạn',
      turns: [
        { ai: "Hi! Are you available for a 30-minute meeting tomorrow morning at 9 a.m.?", vi: 'Chào bạn! Sáng mai 9 giờ bạn có rảnh họp 30 phút không?', hint: 'Đồng ý hoặc báo trùng lịch: "I\'m afraid I have a conflict at 9. Could we reschedule?"' },
        { ai: "No problem at all! What time slots work better for you tomorrow afternoon?", vi: 'Không sao đâu! Chiều mai khung giờ nào tiện hơn cho bạn?', hint: 'Đề xuất khung giờ: "Does 2 p.m. or 3:30 p.m. work for you?"' },
        { ai: "2 p.m. works great for me! Would you prefer to meet in person or on Google Meet?", vi: '2 giờ chiều quá tiện cho mình! Bạn muốn họp trực tiếp hay qua Google Meet?', hint: 'Chọn hình thức: "Let\'s do Google Meet / Room A."' },
        { ai: "Perfect! I'll send the calendar invite now. Could you confirm once you receive it?", vi: 'Tuyệt! Mình gửi lời mời lịch họp ngay đây. Nhận được bạn xác nhận giúp mình nhé?', hint: 'Xác nhận: "Sure, I\'ll accept it right away. Thanks!"' }
      ]
    }
  },
  'comm-7': {
    extraVocab: [
      { word: 'price tag', ipa: '/praɪs tæɡ/', meaning: 'nhãn ghi giá' },
      { word: 'out of stock', ipa: '/aʊt əv stɒk/', meaning: 'hết hàng' },
      { word: 'cashier', ipa: '/kæˈʃɪə(r)/', meaning: 'nhân viên thu ngân' },
      { word: 'refund', ipa: '/ˈriːfʌnd/', meaning: 'hoàn tiền' },
      { word: 'loose / tight', ipa: '/luːs / taɪt/', meaning: 'rộng / chật' },
      { word: 'bargain', ipa: '/ˈbɑːɡən/', meaning: 'món hời / mặc cả' }
    ],
    extraPatterns: [
      { en: 'This feels a bit tight. Do you have one size up?', vi: 'Cái này hơi chật chút. Bạn có lớn hơn một size không?', note: '"One size up" = tăng 1 size; "one size down" = giảm 1 size.' },
      { en: 'What is your return or exchange policy?', vi: 'Chính sách đổi trả hàng của cửa hàng thế nào ạ?', note: 'Nên hỏi rõ trước khi thanh toán.' },
      { en: "I'll take this one. Where is the cashier?", vi: 'Mình lấy cái này nhé. Quầy thu ngân ở đâu vậy ạ?', note: '"I\'ll take it" là cách chốt mua cực kỳ tự nhiên.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Yes, it's 20% off today! You can also exchange it within 7 days with the receipt.", vi: 'Có ạ, hôm nay đang giảm 20%! Bạn cũng có thể đổi hàng trong 7 ngày nếu giữ hóa đơn.' },
      { speaker: 'B', en: "That's a great bargain! I'll take it — let me head to the cashier.", vi: 'Hời quá! Mình lấy cái này — để mình ra quầy thu ngân nhé.' }
    ],
    aiScenario: {
      role: 'Nhân viên bán hàng tại shop thời trang',
      turns: [
        { ai: "Welcome to our store! Are you looking for anything specific today, or just browsing?", vi: 'Chào mừng đến cửa hàng! Hôm nay bạn tìm món gì cụ thể hay chỉ xem qua ạ?', hint: 'Nói món muốn tìm: "I\'m looking for a jacket / shirt." hoặc "I\'m just looking, thanks."' },
        { ai: "We have this new style in blue and black! What size do you usually wear?", vi: 'Bên mình có mẫu mới này màu xanh và đen! Bạn thường mặc size gì?', hint: 'Hỏi size và xin thử: "Do you have a medium? Can I try it on?"' },
        { ai: "Sure, the fitting room is right over there! How does it fit?", vi: 'Dạ phòng thử đồ ngay đằng kia! Bạn mặc thấy có vừa không ạ?', hint: 'Nhận xét độ vừa: "It fits great!" hoặc "It\'s a bit tight, do you have a large?"' },
        { ai: "Awesome! It's 15% off today. Would you like to take it, and do you need a gift receipt?", vi: 'Tuyệt! Hôm nay đang giảm 15%. Bạn có lấy chiếc này không và có cần hóa đơn quà tặng không?', hint: 'Chốt mua: "Yes, I\'ll take it! Can I pay by card?"' }
      ]
    }
  },
  'comm-8': {
    extraVocab: [
      { word: 'objective', ipa: '/əbˈdʒektɪv/', meaning: 'mục tiêu chính' },
      { word: 'brainstorm', ipa: '/ˈbreɪnstɔːm/', meaning: 'động não, cùng góp ý tưởng' },
      { word: 'on the same page', ipa: '/ɒn ðə seɪm peɪdʒ/', meaning: 'cùng hiểu thống nhất một vấn đề' },
      { word: 'concern', ipa: '/kənˈsɜːn/', meaning: 'mối lo ngại, điểm băn khoăn' },
      { word: 'pros and cons', ipa: '/prəʊz ænd kɒnz/', meaning: 'ưu và nhược điểm' },
      { word: 'take the floor', ipa: '/teɪk ðə flɔː(r)/', meaning: 'lên tiếng phát biểu' }
    ],
    extraPatterns: [
      { en: 'Our main objective today is to decide on [Topic].', vi: 'Mục tiêu chính hôm nay là chốt phương án cho [Chủ đề].', note: 'Giúp cả nhóm không đi lạc đề trong cuộc họp.' },
      { en: 'Let’s weigh the pros and cons before deciding.', vi: 'Mình cùng cân nhắc ưu và nhược điểm trước khi quyết định nhé.', note: 'Tạo cảm giác phân tích khách quan, chuyên nghiệp.' },
      { en: 'I have one small concern about the timeline.', vi: 'Mình có một băn khoăn nhỏ về tiến độ thời gian.', note: 'Nêu phản biện nhẹ nhàng mà không gây căng thẳng.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "That makes sense. Let's quickly weigh the pros and cons so we're all on the same page.", vi: 'Hợp lý đấy. Mình cân nhắc nhanh ưu nhược điểm để cả nhóm thống nhất nhé.' },
      { speaker: 'B', en: 'Sounds good! My only concern is whether the design team has enough time.', vi: 'Ok luôn! Điểm băn khoăn duy nhất của mình là nhóm thiết kế có đủ thời gian không.' }
    ],
    aiScenario: {
      role: 'Trưởng nhóm đang chủ trì cuộc họp bàn ý tưởng sản phẩm mới',
      turns: [
        { ai: "Thanks everyone for joining! Today's agenda is choosing our launch idea. Would you like to share your first thoughts?", vi: 'Cảm ơn mọi người đã tham gia! Nội dung hôm nay là chọn ý tưởng ra mắt. Bạn muốn chia sẻ suy nghĩ đầu tiên không?', hint: 'Nêu quan điểm: "In my opinion, we should focus on..."' },
        { ai: "Interesting point! What do you think are the main pros and cons of that approach?", vi: 'Ý hay đấy! Bạn nghĩ ưu và nhược điểm chính của hướng đó là gì?', hint: 'Nêu 1 ưu điểm và 1 lưu ý: "The main pro is..., though one concern is..."' },
        { ai: "Another teammate suggested launching two weeks earlier. Do you agree with that, or do you have any concerns?", vi: 'Một bạn khác đề xuất ra mắt sớm hơn 2 tuần. Bạn có đồng ý không hay có băn khoăn gì?', hint: 'Đồng ý hoặc phản biện lịch sự: "I see their point, but I have a small concern about..."' },
        { ai: "Great input! Before we move to the next item, is there any quick suggestion you'd like to add?", vi: 'Góp ý rất chất lượng! Trước khi sang mục tiếp theo, bạn muốn bổ sung đề xuất nhanh nào không?', hint: 'Thêm 1 gợi ý hoặc chốt gọn: "Just one quick suggestion:..." / "No, we\'re all on the same page!"' }
      ]
    }
  },
  'comm-9': {
    extraVocab: [
      { word: 'breeze', ipa: '/briːz/', meaning: 'làn gió nhẹ mát' },
      { word: 'drizzle', ipa: '/ˈdrɪzl/', meaning: 'mưa phùn' },
      { word: 'heatwave', ipa: '/ˈhiːtweɪv/', meaning: 'đợt nắng nóng gay gắt' },
      { word: 'clear up', ipa: '/klɪə(r) ʌp/', meaning: 'trời quang mây tạnh' },
      { word: 'soaked', ipa: '/səʊkt/', meaning: 'ướt sũng' },
      { word: 'mild', ipa: '/maɪld/', meaning: 'ôn hòa, dễ chịu' }
    ],
    extraPatterns: [
      { en: 'There is such a nice breeze today!', vi: 'Hôm nay có gió nhẹ mát thích thật!', note: 'Câu bắt chuyện tích cực khi thời tiết dễ chịu.' },
      { en: 'I got completely soaked on my way here.', vi: 'Mình bị ướt sũng trên đường tới đây luôn.', note: 'Kể chuyện vui/than nhẹ khi gặp mưa bất chợt.' },
      { en: 'Hopefully the sky clears up before evening.', vi: 'Hy vọng trời sẽ tạnh ráo trước buổi tối.', note: '"Clear up" là cụm động từ rất tự nhiên khi nói về thời tiết.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'I hope so too! Last week I forgot my umbrella and got completely soaked.', vi: 'Mình cũng mong thế! Tuần trước mình quên mang dù nên bị ướt sũng luôn.' },
      { speaker: 'B', en: 'Oh no! At least the forecast says the weather will be mild this weekend.', vi: 'Ôi không! Ít ra dự báo nói cuối tuần này trời sẽ mát mẻ dễ chịu.' }
    ],
    aiScenario: {
      role: 'Người hàng xóm thân thiện gặp trong thang máy',
      turns: [
        { ai: "Morning! Lovely weather outside today, isn't it?", vi: 'Chào buổi sáng! Ngoài trời hôm nay đẹp quá, bạn nhỉ?', hint: 'Đồng tình và mô tả thời tiết: "Yes, it\'s so pleasant / breezy today!"' },
        { ai: "Definitely! Though I heard the forecast says it might pour later tonight. Did you bring an umbrella?", vi: 'Đúng thật! Nhưng mình nghe dự báo tối nay có thể mưa to đấy. Bạn có mang dù không?', hint: 'Trả lời: "Good thing I brought one!" hoặc "Oh no, I forgot mine!"' },
        { ai: "Haha, the weather here changes so fast! Do you prefer hot sunny days or chilly rainy weather?", vi: 'Haha, thời tiết ở đây đổi nhanh thật! Bạn thích trời nắng nóng hay trời mưa se lạnh hơn?', hint: 'Chia sẻ sở thích: "I prefer cool/chilly weather because..."' },
        { ai: "Same here! Well, this is my floor. Stay dry out there and have a nice day!", vi: 'Mình cũng vậy! Tới tầng mình rồi. Ra đường nhớ tránh ướt nhé, chúc một ngày vui!', hint: 'Chào lại: "Thanks, you too! Have a great day!"' }
      ]
    }
  },
  'comm-10': {
    extraVocab: [
      { word: 'double-check', ipa: '/ˌdʌbl ˈtʃek/', meaning: 'kiểm tra lại lần nữa' },
      { word: 'walk me through', ipa: '/wɔːk miː θruː/', meaning: 'hướng dẫn mình từng bước' },
      { word: 'second pair of eyes', ipa: '/ˈsekənd peə(r) əv aɪz/', meaning: 'người thứ hai xem góp ý hộ' },
      { word: 'owe you one', ipa: '/əʊ juː wʌn/', meaning: 'nợ bạn một chầu / một lần giúp' },
      { word: 'whenever you are free', ipa: '/wenˈevə juː ɑː friː/', meaning: 'khi nào bạn rảnh cũng được' },
      { word: 'troubleshoot', ipa: '/ˈtrʌblʃuːt/', meaning: 'tìm và xử lý lỗi' }
    ],
    extraPatterns: [
      { en: 'Could you walk me through how to set this up?', vi: 'Bạn chỉ giúp mình từng bước cách cài cái này được không?', note: 'Rất tự nhiên khi nhờ đồng nghiệp hướng dẫn quy trình mới.' },
      { en: 'I could really use a second pair of eyes on this report.', vi: 'Mình rất cần thêm một người xem giúp báo cáo này.', note: 'Cách nhờ rà lỗi nghe chuyên nghiệp và tôn trọng đối phương.' },
      { en: 'Thanks a ton — I owe you a coffee!', vi: 'Cảm ơn bạn rất nhiều — mình nợ bạn một ly cà phê nhé!', note: 'Tạo không khí thân thiện, gắn kết nơi công sở.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Oh wow, that fixed it immediately! I really appreciate your help — I owe you a coffee!', vi: 'Ồ tuyệt, sửa được ngay rồi! Mình cảm ơn nhiều lắm — mình nợ bạn một ly cà phê nhé!' },
      { speaker: 'B', en: 'Anytime! Just ping me whenever you need a second pair of eyes.', vi: 'Lúc nào cũng sẵn sàng! Cứ nhắn mình mỗi khi cần người xem phụ nhé.' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp giàu kinh nghiệm ngồi bàn bên cạnh',
      turns: [
        { ai: "Hey! You look super focused — everything going okay, or do you need a hand?", vi: 'Này! Trông bạn tập trung quá — mọi việc ổn chứ hay cần mình phụ một tay?', hint: 'Nhờ giúp đỡ lịch sự: "Do you have a minute? I\'m a bit stuck on..."' },
        { ai: "Sure, I have a few minutes right now! What exactly is giving you trouble?", vi: 'Ok, giờ mình rảnh mấy phút nè! Chính xác là bạn đang vướng chỗ nào?', hint: 'Mô tả vấn đề cụ thể và nhờ xem qua: "Could you take a look at...?"' },
        { ai: "Aha, I see what happened! Do you want me to walk you through how to fix it step by step?", vi: 'À, mình thấy lỗi rồi! Bạn có muốn mình chỉ từng bước cách sửa không?', hint: 'Đồng ý và hỏi thêm nếu cần: "Yes please, that would be super helpful!"' },
        { ai: "There you go — all fixed! Is it urgent, or do you need me to double-check anything else?", vi: 'Xong rồi đó! Việc này có gấp không hay cần mình kiểm tra thêm gì nữa không?', hint: 'Cảm ơn chân thành: "No rush / All good now. I really appreciate your help! I owe you a coffee!"' }
      ]
    }
  },
  'comm-11': {
    extraVocab: [
      { word: 'front desk', ipa: '/frʌnt desk/', meaning: 'quầy lễ tân' },
      { word: 'room service', ipa: '/ruːm ˈsɜːvɪs/', meaning: 'dịch vụ gọi đồ lên phòng' },
      { word: 'Wi-Fi password', ipa: '/ˈwaɪfaɪ ˈpɑːswɜːd/', meaning: 'mật khẩu Wi-Fi' },
      { word: 'extra towel', ipa: '/ˈekstrə ˈtaʊəl/', meaning: 'khăn tắm thêm' },
      { word: 'deposit', ipa: '/dɪˈpɒzɪt/', meaning: 'tiền đặt cọc' },
      { word: 'upgrade', ipa: '/ˈʌpɡreɪd/', meaning: 'nâng hạng phòng' }
    ],
    extraPatterns: [
      { en: 'What is the Wi-Fi password for guests?', vi: 'Mật khẩu Wi-Fi cho khách là gì vậy ạ?', note: 'Câu hỏi gần như ai cũng cần ngay khi nhận phòng.' },
      { en: 'Could we have two extra towels sent to room 504?', vi: 'Bạn có thể gửi thêm hai chiếc khăn lên phòng 504 được không?', note: 'Gọi xuống quầy lễ tân khi cần thêm đồ dùng trong phòng.' },
      { en: 'Is there a refundable deposit required at check-in?', vi: 'Lúc nhận phòng có cần đặt cọc hoàn lại không ạ?', note: 'Giúp bạn hiểu rõ khoản giữ thẻ tín dụng tại khách sạn quốc tế.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Thank you! Also, what is the Wi-Fi password, and where are the elevators?', vi: 'Cảm ơn bạn! À, mật khẩu Wi-Fi là gì và thang máy ở đâu vậy ạ?' },
      { speaker: 'B', en: "The Wi-Fi password is written inside your key card holder, and the elevators are right around the corner.", vi: 'Mật khẩu Wi-Fi ghi ở bên trong bao thẻ phòng, còn thang máy ở ngay góc rẽ kia ạ.' }
    ],
    aiScenario: {
      role: 'Nhân viên lễ tân khách sạn quốc tế',
      turns: [
        { ai: "Good afternoon and welcome to Horizon Hotel! How may I assist you today?", vi: 'Chào buổi chiều, chào mừng đến khách sạn Horizon! Em có thể hỗ trợ gì cho anh/chị ạ?', hint: 'Nói bạn muốn check-in: "Hi, I\'d like to check in. I have a reservation under [Name]."' },
        { ai: "Thank you! I found your booking for three nights. May I see your passport and a card for the deposit?", vi: 'Cảm ơn ạ! Em thấy đặt phòng 3 đêm của anh/chị rồi. Cho em xin hộ chiếu và thẻ đặt cọc nhé?', hint: 'Đưa giấy tờ và hỏi tiện ích: "Here you go. Is breakfast included?"' },
        { ai: "Yes, breakfast is included from 7 to 10 a.m.! Would you prefer a room on a higher floor?", vi: 'Có ạ, bữa sáng từ 7 đến 10 giờ! Anh/chị có muốn chọn phòng tầng cao không?', hint: 'Chọn tầng và hỏi giờ check-out: "Yes, a quiet high floor please. What time is check-out?"' },
        { ai: "Check-out is at noon, and we can store your luggage after that if needed. Anything else I can help with?", vi: 'Trả phòng lúc 12 giờ trưa, và bên em có giữ hành lý sau đó nếu cần. Anh/chị cần hỏi thêm gì không ạ?', hint: 'Hỏi Wi-Fi hoặc cảm ơn: "Could I get the Wi-Fi password? Thanks so much!"' }
      ]
    }
  },
  'comm-12': {
    extraVocab: [
      { word: 'milestone', ipa: '/ˈmaɪlstəʊn/', meaning: 'cột mốc quan trọng' },
      { word: 'behind schedule', ipa: '/bɪˈhaɪnd ˈʃedjuːl/', meaning: 'chậm tiến độ' },
      { word: 'ahead of schedule', ipa: '/əˈhed əv ˈʃedjuːl/', meaning: 'sớm hơn tiến độ' },
      { word: 'pending', ipa: '/ˈpendɪŋ/', meaning: 'đang chờ xử lý / duyệt' },
      { word: 'estimate', ipa: '/ˈestɪmeɪt/', meaning: 'ước tính thời gian' },
      { word: 'follow-up', ipa: '/ˈfɒləʊ ʌp/', meaning: 'việc cần làm tiếp theo' }
    ],
    extraPatterns: [
      { en: "We're slightly behind schedule, so I'm prioritizing [Task A].", vi: 'Tụi mình hơi chậm tiến độ một chút, nên mình đang ưu tiên [Việc A].', note: 'Báo cáo trung thực kèm giải pháp chủ động.' },
      { en: 'This item is still pending review from the client.', vi: 'Đầu việc này vẫn đang chờ khách hàng duyệt.', note: 'Từ "pending" cực kỳ gọn và chuẩn trong quản lý dự án.' },
      { en: 'My estimate is that it will be ready by 3 p.m.', vi: 'Mình ước tính khoảng 3 giờ chiều sẽ xong.', note: 'Đưa ra ước lượng thời gian rõ ràng cho cả nhóm.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Glad to hear that! Just let us know if anything stays pending after lunch.", vi: 'Nghe mừng quá! Có mục nào vẫn bị treo sau giờ trưa thì báo nhóm nhé.' },
      { speaker: 'B', en: "Will do! I estimate I'll finish the budget sheet by 3 p.m. and share it right away.", vi: 'Ok luôn! Mình ước tính 3 giờ chiều xong bảng ngân sách rồi gửi ngay.' }
    ],
    aiScenario: {
      role: 'Scrum Master / Quản lý dự án trong buổi họp Daily Stand-up',
      turns: [
        { ai: "Good morning! It's your turn for the stand-up — what did you complete yesterday?", vi: 'Chào buổi sáng! Đến lượt bạn báo cáo — hôm qua bạn đã hoàn thành việc gì?', hint: 'Báo việc hôm qua: "Yesterday, I finished / wrapped up..."' },
        { ai: "Nice progress! What's your main priority for today?", vi: 'Tiến độ tốt đấy! Ưu tiên chính hôm nay của bạn là gì?', hint: 'Nói việc hôm nay: "Today, I\'m working on..."' },
        { ai: "Got it. Are you facing any blockers or waiting on anyone right now?", vi: 'Mình rõ rồi. Bạn có gặp vướng mắc nào hay đang chờ ai duyệt không?', hint: 'Báo "No blockers on my side" hoặc nêu 1 blocker ngắn.' },
        { ai: "Thanks! Overall, are we still on track for Friday's milestone?", vi: 'Cảm ơn! Nhìn chung tụi mình vẫn đúng tiến độ cho cột mốc thứ Sáu chứ?', hint: 'Xác nhận tiến độ: "Yes, everything is on track!" hoặc nêu ước tính hoàn thành.' }
      ]
    }
  },
  'comm-13': {
    extraVocab: [
      { word: 'security check', ipa: '/sɪˈkjʊərəti tʃek/', meaning: 'cổng kiểm tra an ninh' },
      { word: 'overhead bin', ipa: '/ˌəʊvəhed bɪn/', meaning: 'hộc để hành lý phía trên ghế' },
      { word: 'connecting flight', ipa: '/kəˈnektɪŋ flaɪt/', meaning: 'chuyến bay nối chuyến' },
      { word: 'baggage claim', ipa: '/ˈbæɡɪdʒ kleɪm/', meaning: 'khu vực nhận hành lý' },
      { word: 'overweight', ipa: '/ˌəʊvəˈweɪt/', meaning: 'quá cân (hành lý)' },
      { word: 'customs', ipa: '/ˈkʌstəmz/', meaning: 'hải quan' }
    ],
    extraPatterns: [
      { en: 'Where is the security check for international flights?', vi: 'Cổng kiểm tra an ninh cho chuyến bay quốc tế ở đâu ạ?', note: 'Hữu ích tại các sân bay lớn có nhiều nhà ga.' },
      { en: 'Do I need to collect my luggage for my connecting flight?', vi: 'Mình có cần lấy hành lý ra cho chuyến nối chuyến không ạ?', note: 'Câu hỏi quan trọng khi bay quá cảnh.' },
      { en: 'Excuse me, which belt is baggage claim for flight [VN123]?', vi: 'Xin lỗi, băng chuyền nhận hành lý của chuyến [VN123] ở đâu ạ?', note: 'Dùng ngay sau khi hạ cánh.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Boarding begins at 9:15 a.m. Please head through security check right away as lines are long.', vi: '9 giờ 15 bắt đầu lên máy bay ạ. Bạn qua cổng an ninh ngay nhé vì đang xếp hàng khá đông.' },
      { speaker: 'B', en: 'Got it, thanks for the heads-up! Have a great shift!', vi: 'Mình hiểu rồi, cảm ơn bạn đã nhắc! Chúc bạn làm việc vui vẻ!' }
    ],
    aiScenario: {
      role: 'Nhân viên làm thủ tục check-in tại sân bay',
      turns: [
        { ai: "Good morning! Where are you flying to today? May I see your passport and booking confirmation?", vi: 'Chào buổi sáng! Hôm nay bạn bay đi đâu ạ? Cho mình xem hộ chiếu và xác nhận vé nhé?', hint: 'Trả lời điểm đến: "Hi, I\'m flying to Tokyo / Singapore. Here is my passport."' },
        { ai: "Thank you! Are you checking any luggage, or do you only have a carry-on bag?", vi: 'Cảm ơn! Bạn có ký gửi hành lý không hay chỉ mang hành lý xách tay?', hint: 'Nói về hành lý: "Just one suitcase to check in" hoặc "I only have a carry-on bag."' },
        { ai: "Got it. Do you have a seat preference — a window seat or an aisle seat?", vi: 'Mình ghi nhận rồi. Bạn thích ghế cạnh cửa sổ hay ghế lối đi?', hint: 'Chọn chỗ ngồi: "Could I have a window / aisle seat, please?"' },
        { ai: "Here is your boarding pass! You'll depart from Gate 12, and boarding starts at 10:20. Any questions?", vi: 'Đây là thẻ lên máy bay! Bạn khởi hành ở cổng 12, lên máy bay lúc 10:20. Bạn có hỏi thêm gì không?', hint: 'Hỏi về cổng an ninh hoặc chuyến bay: "Is the flight on time? Where is the security check?"' }
      ]
    }
  },
  'comm-14': {
    extraVocab: [
      { word: 'annual leave', ipa: '/ˌænjuəl ˈliːv/', meaning: 'phép năm' },
      { word: 'half-day', ipa: '/ˌhɑːf ˈdeɪ/', meaning: 'nửa ngày (nghỉ nửa ngày)' },
      { word: 'cover for me', ipa: '/ˈkʌvə(r) fɔː miː/', meaning: 'hỗ trợ làm thay phần việc giúp mình' },
      { word: 'out of office', ipa: '/aʊt əv ˈɒfɪs/', meaning: 'vắng mặt khỏi văn phòng (OOO)' },
      { word: 'personal errand', ipa: '/ˈpɜːsənl ˈerənd/', meaning: 'việc cá nhân cần đi xử lý' },
      { word: 'make up for', ipa: '/meɪk ʌp fɔː(r)/', meaning: 'làm bù lại' }
    ],
    extraPatterns: [
      { en: 'Could I take a half-day off this Thursday afternoon?', vi: 'Chiều thứ Năm này mình xin nghỉ phép nửa ngày được không?', note: 'Rất rõ ràng khi bạn chỉ cần nghỉ buổi sáng hoặc chiều.' },
      { en: '[Name] has kindly agreed to cover for me while I am out.', vi: '[Tên] đã đồng ý hỗ trợ công việc giúp mình trong lúc mình nghỉ.', note: 'Cho quản lý thấy bạn đã bàn giao chu đáo.' },
      { en: "I'll set my out-of-office reply before logging off.", vi: 'Mình sẽ bật tin nhắn tự động báo vắng mặt trước khi nghỉ.', note: 'Thói quen chuyên nghiệp khi nghỉ phép dài ngày.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Of course! I've also asked Lan to cover for me if anything urgent comes up.", vi: 'Tất nhiên rồi! Mình cũng đã nhờ Lan hỗ trợ nếu có việc gấp phát sinh.' },
      { speaker: 'B', en: 'Awesome, well organized! Take care and we will see you back on Monday.', vi: 'Tuyệt, sắp xếp chu đáo quá! Nghỉ ngơi nhé và hẹn gặp lại bạn thứ Hai.' }
    ],
    aiScenario: {
      role: 'Quản lý trực tiếp đang trao đổi với bạn về đơn xin nghỉ / WFH',
      turns: [
        { ai: "Hi! You mentioned you wanted to talk about your schedule this week — what's up?", vi: 'Chào bạn! Bạn có nhắn muốn trao đổi về lịch tuần này — có chuyện gì thế?', hint: 'Xin nghỉ phép hoặc xin WFH: "I\'d like to request a day off / work from home on..."' },
        { ai: "Sure, I understand! Are there any urgent tasks or meetings we need to hand over while you're away?", vi: 'Ok, mình hiểu! Có việc gấp hay cuộc họp nào cần bàn giao lúc bạn vắng mặt không?', hint: 'Nói về việc bàn giao: "I will finish [Task] before leaving, and [Name] can cover for me."' },
        { ai: "Sounds very responsible! Will you be reachable on chat if an emergency pops up, or completely offline?", vi: 'Rất có trách nhiệm! Bạn có xem tin nhắn nếu có việc khẩn không hay offline hoàn toàn?', hint: 'Nêu rõ mức độ liên lạc: "I\'ll be reachable for anything urgent" hoặc "I\'ll be offline, sorry."' },
        { ai: "No problem at all — please submit the request in our HR system too. Anything else you need?", vi: 'Không vấn đề gì — nhớ gửi đơn trên hệ thống nhân sự nữa nhé. Bạn cần gì thêm không?', hint: 'Cảm ơn quản lý: "Will do! Thank you so much for understanding."' }
      ]
    }
  },
  'comm-15': {
    extraVocab: [
      { word: 'binge-watch', ipa: '/ˈbɪndʒ wɒtʃ/', meaning: 'cày phim liên tục nhiều tập' },
      { word: 'unwind', ipa: '/ˌʌnˈwaɪnd/', meaning: 'thư giãn, xả hơi' },
      { word: 'day trip', ipa: '/deɪ trɪp/', meaning: 'chuyến đi chơi trong ngày' },
      { word: 'catch a movie', ipa: '/kætʃ ə ˈmuːvi/', meaning: 'đi xem phim rạp' },
      { word: 'try out', ipa: '/traɪ aʊt/', meaning: 'thử trải nghiệm (quán mới, món mới)' },
      { word: 'sleep in', ipa: '/sliːp ɪn/', meaning: 'ngủ nướng' }
    ],
    extraPatterns: [
      { en: 'On Sundays, I love to sleep in and take it slow.', vi: 'Chủ nhật mình thích ngủ nướng và sống chậm lại một chút.', note: '"Take it slow" nghĩa là thư thả, không vội vàng.' },
      { en: "We're thinking of taking a quick day trip to the beach.", vi: 'Tụi mình đang tính làm chuyến đi biển trong ngày.', note: '"Thinking of + V-ing" diễn tả kế hoạch còn đang cân nhắc.' },
      { en: 'Nothing beats unwinding with a good book and coffee.', vi: 'Không gì tuyệt bằng thư giãn với một cuốn sách hay và ly cà phê.', note: '"Nothing beats..." = "Không gì tuyệt hơn...".' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Definitely! By the way, are you free on Sunday afternoon to catch a movie?', vi: 'Chắc chắn rồi! À, chiều Chủ nhật bạn có rảnh đi xem phim không?' },
      { speaker: 'B', en: "I'd love to! Let's try out that new coffee shop near the theater afterward.", vi: 'Mình thích lắm! Xem xong mình ghé thử quán cà phê mới gần rạp nhé.' }
    ],
    aiScenario: {
      role: 'Người bạn thân đang rủ bạn lên kế hoạch cuối tuần',
      turns: [
        { ai: "Hey! The week is almost over — what do you usually love doing in your free time?", vi: 'Này! Sắp hết tuần rồi — lúc rảnh rỗi bạn thường thích làm gì nhất?', hint: 'Chia sẻ 1–2 sở thích: "In my free time, I\'m really into..."' },
        { ai: "Oh, that sounds so fun! Do you have any plans for this weekend yet?", vi: 'Ồ nghe vui thế! Cuối tuần này bạn đã có kế hoạch gì chưa?', hint: 'Nói dự định: "I\'m planning to..." hoặc "I just want to sleep in and chill out."' },
        { ai: "Nice! I was thinking of going on a day trip or catching a movie on Saturday. Would you like to join?", vi: 'Tuyệt! Mình đang tính thứ Bảy đi chơi trong ngày hoặc đi xem phim. Bạn có muốn đi cùng không?', hint: 'Đồng ý hoặc đề xuất giờ: "Sounds great! I\'d love to..."' },
        { ai: "Awesome! Should we also try out a new restaurant for dinner afterward?", vi: 'Tuyệt vời! Xong xuôi mình ghé thử một nhà hàng mới ăn tối luôn nhé?', hint: 'Hưởng ứng: "Definitely! Let\'s decide on the place later."' }
      ]
    }
  },
  'comm-16': {
    extraVocab: [
      { word: 'voicemail', ipa: '/ˈvɔɪsmeɪl/', meaning: 'hộp thư thoại' },
      { word: 'hang up', ipa: '/hæŋ ʌp/', meaning: 'cúp máy' },
      { word: 'dial', ipa: '/ˈdaɪəl/', meaning: 'bấm số gọi' },
      { word: 'line is busy', ipa: '/laɪn ɪz ˈbɪzi/', meaning: 'đường dây đang bận' },
      { word: 'spell that', ipa: '/spel ðæt/', meaning: 'đánh vần từ đó' },
      { word: 'return your call', ipa: '/rɪˈtɜːn jɔː kɔːl/', meaning: 'gọi lại cho bạn' }
    ],
    extraPatterns: [
      { en: 'I’m sorry, the line is busy right now. Would you like to hold?', vi: 'Xin lỗi, đường dây hiện đang bận. Bạn có muốn giữ máy chờ không?', note: 'Cách xử lý chuyên nghiệp khi máy nhánh đang có cuộc gọi.' },
      { en: 'Could you spell your last name for me, please?', vi: 'Bạn có thể đánh vần họ của bạn giúp mình được không?', note: 'Rất cần khi ghi lại lời nhắn của khách nước ngoài.' },
      { en: 'I’ll make sure he returns your call as soon as he’s back.', vi: 'Mình sẽ nhắn anh ấy gọi lại cho bạn ngay khi quay lại bàn.', note: 'Tạo sự yên tâm cho người gọi.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Certainly! Could you confirm your phone number and spell your last name just to be sure?', vi: 'Chắc chắn rồi ạ! Bạn xác nhận giúp mình số điện thoại và đánh vần họ cho chính xác nhé?' },
      { speaker: 'B', en: "Sure, it's 090-555-0192, and my last name is Carter — C-A-R-T-E-R. Thank you!", vi: 'Vâng, số là 090-555-0192, họ mình là Carter — C-A-R-T-E-R. Cảm ơn bạn!' }
    ],
    aiScenario: {
      role: 'Khách hàng gọi điện đến văn phòng cần gặp trưởng phòng kinh doanh',
      turns: [
        { ai: "Hello, good morning! May I speak with Mr. Minh in the Sales Department, please?", vi: 'Alo, chào buổi sáng! Cho tôi gặp anh Minh ở phòng Kinh doanh được không ạ?', hint: 'Chào lịch sự và hỏi tên người gọi: "Good morning! May I ask who is calling, please?"' },
        { ai: "This is Sarah from Global Tech. I'm calling regarding our Q3 contract.", vi: 'Tôi là Sarah từ công ty Global Tech. Tôi gọi về hợp đồng quý 3 của chúng ta.', hint: 'Báo anh Minh đang họp và đề nghị ghi lời nhắn: "I\'m sorry, he is in a meeting right now. Can I take a message?"' },
        { ai: "Oh, I see. Yes, could you ask him to call me back before 3 p.m. today?", vi: 'Ồ, tôi hiểu rồi. Vậy nhờ bạn nhắn anh ấy gọi lại cho tôi trước 3 giờ chiều nay nhé?', hint: 'Xác nhận số điện thoại hoặc email: "Sure! Could I take your phone number, please?"' },
        { ai: "It's 091-234-5678. Thanks so much for your help!", vi: 'Số của tôi là 091-234-5678. Cảm ơn bạn rất nhiều!', hint: 'Chốt lời nhắn lịch sự: "Got it! I\'ll make sure he returns your call. Have a great day!"' }
      ]
    }
  },
  'comm-17': {
    extraVocab: [
      { word: 'cough', ipa: '/kɒf/', meaning: 'ho' },
      { word: 'runny nose', ipa: '/ˌrʌni ˈnəʊz/', meaning: 'sổ mũi' },
      { word: 'dizzy', ipa: '/ˈdɪzi/', meaning: 'chóng mặt' },
      { word: 'dosage', ipa: '/ˈdəʊsɪdʒ/', meaning: 'liều lượng thuốc' },
      { word: 'side effect', ipa: '/saɪd ɪˈfekt/', meaning: 'tác dụng phụ' },
      { word: 'check-up', ipa: '/ˈtʃek ʌp/', meaning: 'khám sức khỏe tổng quát' }
    ],
    extraPatterns: [
      { en: 'I have a cough and a runny nose, and I feel a bit dizzy.', vi: 'Mình bị ho, sổ mũi và hơi chóng mặt một chút.', note: 'Ghép nhiều triệu chứng ngắn gọn để bác sĩ chẩn đoán nhanh.' },
      { en: 'Does this medicine have any side effects like drowsiness?', vi: 'Thuốc này có tác dụng phụ nào như gây buồn ngủ không ạ?', note: 'Rất quan trọng nếu bạn phải lái xe hoặc làm việc.' },
      { en: 'Should I take it before or after meals?', vi: 'Mình nên uống thuốc trước hay sau bữa ăn ạ?', note: 'Hỏi rõ cách dùng thuốc ngay tại phòng khám hoặc nhà thuốc.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Yes, I'll write you a prescription. Take one tablet after meals, and drink plenty of water.", vi: 'Có, bác sĩ sẽ kê đơn cho bạn. Uống một viên sau ăn và nhớ uống nhiều nước nhé.' },
      { speaker: 'B', en: 'Thank you, Doctor! Does it cause any side effects like making me sleepy?', vi: 'Cảm ơn bác sĩ! Thuốc có tác dụng phụ nào như làm buồn ngủ không ạ?' }
    ],
    aiScenario: {
      role: 'Bác sĩ tại phòng khám đa khoa quốc tế',
      turns: [
        { ai: "Hello, come in and have a seat! What brings you in today — what symptoms are you having?", vi: 'Chào bạn, mời vào ngồi! Hôm nay bạn thấy khó chịu ở đâu — bạn có những triệu chứng gì?', hint: 'Mô tả triệu chứng: "I\'m not feeling well. I have a fever / sore throat / cough."' },
        { ai: "I'm sorry to hear that. How long have you had these symptoms, and do you have any allergies?", vi: 'Nghe mệt thật. Bạn bị các triệu chứng này bao lâu rồi, và có bị dị ứng thuốc nào không?', hint: 'Nói thời gian và tiền sử dị ứng: "It started two days ago. I\'m not allergic to anything."' },
        { ai: "Let me check your temperature... It looks like a mild viral infection. I'll prescribe some medicine for you.", vi: 'Để tôi đo nhiệt độ... Có vẻ bạn bị nhiễm siêu vi nhẹ. Tôi sẽ kê đơn thuốc cho bạn.', hint: 'Hỏi cách uống thuốc: "How often should I take it? Before or after meals?"' },
        { ai: "Take one tablet twice a day after meals, and get plenty of rest! Any other questions?", vi: 'Uống 1 viên ngày 2 lần sau ăn và nghỉ ngơi nhiều nhé! Bạn còn câu hỏi nào không?', hint: 'Hỏi tác dụng phụ hoặc cảm ơn: "Does it have any side effects? Thank you, Doctor!"' }
      ]
    }
  },
  'comm-18': {
    extraVocab: [
      { word: 'crash', ipa: '/kræʃ/', meaning: 'bị sập, tắt đột ngột (ứng dụng)' },
      { word: 'glitch', ipa: '/ɡlɪtʃ/', meaning: 'lỗi kỹ thuật nhỏ' },
      { word: 'reset password', ipa: '/ˌriːset ˈpɑːswɜːd/', meaning: 'đặt lại mật khẩu' },
      { word: 'software update', ipa: '/ˈsɒftweə ˈʌpdeɪt/', meaning: 'cập nhật phần mềm' },
      { word: 'remote access', ipa: '/rɪˈməʊt ˈækses/', meaning: 'truy cập điều khiển từ xa' },
      { word: 'back up', ipa: '/bæk ʌp/', meaning: 'sao lưu dữ liệu' }
    ],
    extraPatterns: [
      { en: 'The app keeps crashing every time I export the file.', vi: 'Ứng dụng cứ bị văng ra mỗi lần mình xuất file.', note: 'Mô tả rõ thao tác gây ra lỗi giúp IT xử lý cực nhanh.' },
      { en: 'Could you help me reset my password? I got locked out.', vi: 'Bạn giúp mình đặt lại mật khẩu được không? Tài khoản mình bị khóa rồi.', note: '"Get locked out" nghĩa là bị khóa không đăng nhập được.' },
      { en: 'Do I need to back up my files before the software update?', vi: 'Mình có cần sao lưu dữ liệu trước khi cập nhật phần mềm không?', note: 'Câu hỏi thông minh để tránh mất tài liệu công việc.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Just sent the screenshot! Do I need to grant you remote access to fix it?", vi: 'Mình vừa gửi ảnh chụp màn hình rồi! Mình có cần cấp quyền truy cập từ xa để bạn sửa không?' },
      { speaker: 'B', en: "Yes please! Click 'Allow' on the pop-up, and it'll be back to normal in two minutes.", vi: 'Có nhé! Bạn bấm "Allow" trên cửa sổ hiện lên, hai phút là máy bình thường lại ngay.' }
    ],
    aiScenario: {
      role: 'Kỹ thuật viên hỗ trợ IT Support của công ty',
      turns: [
        { ai: "Hi, IT Helpdesk here! I saw your ticket — what technical issue are you running into today?", vi: 'Chào bạn, bộ phận IT đây! Mình thấy phiếu hỗ trợ của bạn rồi — hôm nay máy bạn gặp lỗi gì vậy?', hint: 'Mô tả lỗi: "My laptop keeps freezing..." hoặc "I can\'t log in to my email..."' },
        { ai: "Got it! Have you already tried restarting the app or your computer?", vi: 'Mình rõ rồi! Bạn đã thử khởi động lại ứng dụng hoặc máy tính chưa?', hint: 'Trả lời đã thử chưa: "Yes, I restarted it twice, but the error message still shows up."' },
        { ai: "Could you send me a screenshot of the error message so I can check the exact code?", vi: 'Bạn gửi mình ảnh chụp màn hình thông báo lỗi để mình xem mã lỗi chính xác nhé?', hint: 'Xác nhận gửi ảnh: "Sure, I\'ll send you a screenshot right now!"' },
        { ai: "Thanks, I see the glitch! I'll fix it via remote access — is now a good time to connect?", vi: 'Cảm ơn, mình thấy lỗi rồi! Mình sẽ sửa qua điều khiển từ xa — giờ kết nối có tiện không?', hint: 'Đồng ý và cảm ơn: "Yes, go ahead! Thank you so much for the quick help."' }
      ]
    }
  },
  'comm-19': {
    extraVocab: [
      { word: 'running behind', ipa: '/ˈrʌnɪŋ bɪˈhaɪnd/', meaning: 'đang bị trễ giờ một chút' },
      { word: 'ETA (estimated time of arrival)', ipa: '/ˌiː tiː ˈeɪ/', meaning: 'thời gian dự kiến tới nơi' },
      { word: 'traffic jam', ipa: '/ˈtræfɪk dʒæm/', meaning: 'tắc đường, kẹt xe' },
      { word: 'save a seat', ipa: '/seɪv ə siːt/', meaning: 'giữ chỗ ngồi giúp' },
      { word: 'go ahead without me', ipa: '/ɡəʊ əˈhed wɪˈðaʊt miː/', meaning: 'cứ bắt đầu trước không cần chờ mình' },
      { word: 'no worries', ipa: '/nəʊ ˈwʌriz/', meaning: 'không sao đâu, đừng lo' }
    ],
    extraPatterns: [
      { en: "Hey, I'm running about 10 minutes behind — my ETA is 7:10.", vi: 'Này, mình bị trễ khoảng 10 phút — dự kiến 7 giờ 10 tới nơi nhé.', note: 'Báo rõ giờ dự kiến tới (ETA) giúp bạn bè yên tâm.' },
      { en: 'Please go ahead and order without me if you’re hungry!', vi: 'Nếu đói bạn cứ gọi món trước không cần chờ mình đâu nhé!', note: 'Thể hiện sự tinh tế khi lỡ đến muộn.' },
      { en: 'Could you save me a seat near the window?', vi: 'Bạn giữ giúp mình một chỗ gần cửa sổ nhé?', note: 'Rất tự nhiên khi hẹn nhau ở quán cà phê hay rạp phim.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'No worries at all! I already saved us a nice table by the window.', vi: 'Không sao đâu! Mình đã giữ sẵn một bàn đẹp cạnh cửa sổ cho tụi mình rồi.' },
      { speaker: 'B', en: 'You are the best! Thanks for being so patient — walking in right now!', vi: 'Bạn tuyệt nhất luôn! Cảm ơn vì đã chờ mình — mình đang bước vào đây!' }
    ],
    aiScenario: {
      role: 'Người bạn đang ngồi chờ bạn tại quán cà phê',
      turns: [
        { ai: "Hey! I just arrived at the café and got us a table. Are you on your way?", vi: 'Này! Mình vừa tới quán cà phê và lấy bàn rồi. Bạn đang trên đường tới chưa?', hint: 'Báo tình hình và xin lỗi nếu kẹt xe: "I\'m on my way, but I got stuck in traffic!"' },
        { ai: "Oh no, rush hour traffic is rough! What's your ETA?", vi: 'Ôi, giờ cao điểm kẹt xe thật! Khoảng mấy phút nữa bạn tới?', hint: 'Báo thời gian tới: "I\'ll be there in about 10 minutes. Sorry to keep you waiting!"' },
        { ai: "No worries at all! Should I order a drink for you so it's ready when you get here?", vi: 'Không sao đâu! Mình gọi sẵn đồ uống cho bạn để tới là có ngay nhé?', hint: 'Đồng ý hoặc cảm ơn: "That would be awesome! An iced latte, please."' },
        { ai: "Done! Take your time and drive safely — see you in a bit!", vi: 'Xong rồi! Cứ từ từ đi cẩn thận nhé — lát gặp!', hint: 'Cảm ơn và hẹn gặp: "Thanks so much! See you in 10!"' }
      ]
    }
  },
  'comm-20': {
    extraVocab: [
      { word: 'heads-up', ipa: '/ˈhedz ʌp/', meaning: 'lời báo trước sớm' },
      { word: 'tight deadline', ipa: '/taɪt ˈdedlaɪn/', meaning: 'hạn chót rất gấp' },
      { word: 'buffer time', ipa: '/ˈbʌfə taɪm/', meaning: 'thời gian dự phòng' },
      { word: 'feasible', ipa: '/ˈfiːzəbl/', meaning: 'khả thi, làm được' },
      { word: 'push the deadline', ipa: '/pʊʃ ðə ˈdedlaɪn/', meaning: 'dời hạn chót' },
      { word: 'meet the deadline', ipa: '/miːt ðə ˈdedlaɪn/', meaning: 'kịp hạn chót' }
    ],
    extraPatterns: [
      { en: 'Just giving you an early heads-up that we have a tight deadline.', vi: 'Mình báo sớm cho bạn biết là hạn chót lần này khá gấp.', note: 'Báo trước sớm luôn được đánh giá cao ở công sở.' },
      { en: 'Would Friday afternoon be a more realistic deadline?', vi: 'Chiều thứ Sáu có phải hạn chót thực tế hơn không?', note: 'Đề xuất mốc mới thay vì chỉ nói "em không làm kịp".' },
      { en: 'I want to build in a little buffer time for final review.', vi: 'Mình muốn chừa thêm chút thời gian dự phòng để rà soát lần cuối.', note: 'Lý do xin thêm thời gian rất thuyết phục và chuyên nghiệp.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "No problem! I'd rather add a small buffer time so the final report is error-free.", vi: 'Không có chi! Mình thà thêm chút thời gian dự phòng để báo cáo cuối không bị lỗi.' },
      { speaker: 'B', en: 'Totally agree. Quality first — looking forward to reading it tomorrow morning!', vi: 'Hoàn toàn đồng ý. Chất lượng là trên hết — sáng mai mình đọc nhé!' }
    ],
    aiScenario: {
      role: 'Quản lý dự án đang kiểm tra tiến độ deadline với bạn',
      turns: [
        { ai: "Hi! Just checking in on the client presentation — will we be able to meet today's 5 p.m. deadline?", vi: 'Chào bạn! Mình hỏi thăm bài thuyết trình khách hàng — tụi mình có kịp hạn 5 giờ chiều nay không?', hint: 'Xác nhận kịp hoặc xin gia hạn lịch sự: "Would it be possible to extend the deadline by...?"' },
        { ai: "I appreciate the early heads-up! What's taking longer than expected?", vi: 'Mình đánh giá cao việc bạn báo sớm! Phần nào đang tốn thời gian hơn dự kiến vậy?', hint: 'Giải thích ngắn lý do khách quan: "I\'m waiting for data / I want to double-check the numbers for high quality."' },
        { ai: "Makes sense. What is a realistic time you can definitely deliver the final version?", vi: 'Hợp lý đấy. Mốc thời gian thực tế nào bạn chắc chắn giao được bản hoàn chỉnh?', hint: 'Cam kết mốc rõ ràng: "I can definitely deliver it by 10 a.m. tomorrow."' },
        { ai: "That works for me! Let me know if you need to reprioritize any other tasks today.", vi: 'Ok, mốc đó ổn với mình! Báo mình nếu hôm nay bạn cần sắp xếp lại ưu tiên việc khác nhé.', hint: 'Cảm ơn và xác nhận: "Thanks so much for understanding! Everything else is on track."' }
      ]
    }
  },
  'comm-21': {
    extraVocab: [
      { word: 'close-knit', ipa: '/ˌkləʊs ˈnɪt/', meaning: 'gắn bó khăng khít (gia đình)' },
      { word: 'extended family', ipa: '/ɪkˌstendɪd ˈfæməli/', meaning: 'đại gia đình (ông bà, cô chú...)' },
      { word: 'early bird', ipa: '/ˌɜːli ˈbɜːd/', meaning: 'người hay dậy sớm' },
      { word: 'night owl', ipa: '/naɪt aʊl/', meaning: 'cú đêm (hay thức khuya)' },
      { word: 'run errands', ipa: '/rʌn ˈerəndz/', meaning: 'đi làm việc lặt vặt (mua đồ, gửi thư...)' },
      { word: 'quality time', ipa: '/ˈkwɒləti taɪm/', meaning: 'thời gian chất lượng bên nhau' }
    ],
    extraPatterns: [
      { en: 'We have a very close-knit family and eat dinner together every night.', vi: 'Gia đình mình rất gắn bó và tối nào cũng ăn cơm chung.', note: 'Từ "close-knit" giúp câu nói về gia đình hay và tự nhiên hơn hẳn.' },
      { en: "I'm more of an early bird than a night owl.", vi: 'Mình thuộc kiểu người dậy sớm hơn là cú đêm.', note: 'Cặp từ cực kỳ thông dụng khi nói về thói quen sinh hoạt.' },
      { en: 'On Saturday mornings, I usually run errands and tidy up the house.', vi: 'Sáng thứ Bảy mình thường đi mua đồ lặt vặt và dọn nhà.', note: 'Mô tả nhịp sống cuối tuần rất tự nhiên.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Totally! Even on busy days, we try to spend quality time together at the table.', vi: 'Đúng rồi! Kể cả những ngày bận rộn, nhà mình vẫn cố dành thời gian chất lượng bên mâm cơm.' },
      { speaker: 'B', en: 'That’s so nice! Are you usually an early bird on weekends too, or do you like sleeping in?', vi: 'Thích quá! Cuối tuần bạn cũng dậy sớm hay thích ngủ nướng?' }
    ],
    aiScenario: {
      role: 'Người bạn ngoại quốc đang trò chuyện về cuộc sống gia đình và nhịp sống hằng ngày',
      turns: [
        { ai: "Tell me a bit about your family! Do you have any siblings, or are you an only child?", vi: 'Kể mình nghe chút về gia đình bạn đi! Bạn có anh chị em không hay là con một?', hint: 'Giới thiệu gia đình: "There are [number] people in my family. I have..."' },
        { ai: "That's lovely! Do you live with your family right now, or do you live on your own?", vi: 'Dễ thương quá! Hiện tại bạn đang sống cùng gia đình hay ở riêng?', hint: 'Trả lời nơi ở hiện tại và sự gắn bó: "I live with my family / on my own, and we are very close-knit."' },
        { ai: "What does a typical weekday look like for you — are you an early bird or a night owl?", vi: 'Một ngày trong tuần bình thường của bạn diễn ra thế nào — bạn dậy sớm hay thức khuya?', hint: 'Mô tả thói quen: "I\'m an early bird / night owl. I usually wake up at..."' },
        { ai: "Nice routine! How do you and your family usually spend quality time together on weekends?", vi: 'Lịch sinh hoạt hay đấy! Cuối tuần bạn và gia đình thường dành thời gian bên nhau thế nào?', hint: 'Kể hoạt động cuối tuần: "We usually cook dinner together / go out for coffee."' }
      ]
    }
  },
  'comm-22': {
    extraVocab: [
      { word: 'spot-on', ipa: '/ˌspɒt ˈɒn/', meaning: 'rất chuẩn xác, đúng ý' },
      { word: 'tweak', ipa: '/twiːk/', meaning: 'tinh chỉnh nhẹ một chút' },
      { word: 'room for improvement', ipa: '/ruːm fɔː ɪmˈpruːvmənt/', meaning: 'chỗ còn có thể cải thiện thêm' },
      { word: 'well-structured', ipa: '/ˌwel ˈstrʌktʃəd/', meaning: 'bố cục rõ ràng, mạch lạc' },
      { word: 'reiterate', ipa: '/riˈɪtəreɪt/', meaning: 'nhấn mạnh lại' },
      { word: 'actionable', ipa: '/ˈækʃənəbl/', meaning: 'cụ thể, áp dụng làm ngay được' }
    ],
    extraPatterns: [
      { en: 'Your main analysis is spot-on — just a few minor tweaks needed.', vi: 'Phần phân tích chính của bạn rất chuẩn — chỉ cần tinh chỉnh nhẹ vài chỗ thôi.', note: 'Khen trước rồi mới góp ý giúp người nghe cởi mở tiếp nhận.' },
      { en: 'The flow is well-structured, and there is just a little room for improvement in the visuals.', vi: 'Mạch bài rất rõ ràng, chỉ còn chút chỗ cải thiện ở phần hình ảnh.', note: 'Cấu trúc góp ý lịch sự chuẩn môi trường làm việc quốc tế.' },
      { en: 'Thanks for the actionable feedback — I will tweak it right away!', vi: 'Cảm ơn góp ý rất cụ thể của bạn — mình sẽ chỉnh ngay!', note: 'Thể hiện tinh thần cầu thị khi nhận feedback.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'That is super actionable! I will add the summary table and tweak the chart colors.', vi: 'Góp ý cụ thể quá! Mình sẽ thêm bảng tóm tắt và chỉnh nhẹ màu biểu đồ.' },
      { speaker: 'B', en: 'Awesome! Ping me once it is updated — overall it is already looking really strong.', vi: 'Tuyệt! Cập nhật xong nhắn mình nhé — nhìn chung bài đã rất tốt rồi.' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp vừa gửi bản nháp bài thuyết trình nhờ bạn góp ý (Feedback)',
      turns: [
        { ai: "Hey! Thanks for reading my draft presentation. Honestly, what's your overall impression?", vi: 'Này! Cảm ơn bạn đã đọc bản nháp bài thuyết trình. Thật lòng thì ấn tượng chung của bạn thế nào?', hint: 'Khen điểm mạnh trước: "Overall, you did a great job! It\'s very well-structured."' },
        { ai: "Glad to hear that! Is there any section that feels unclear or has room for improvement?", vi: 'Nghe mừng quá! Có phần nào thấy chưa rõ hay cần cải thiện thêm không?', hint: 'Góp ý nhẹ nhàng: "One small suggestion: maybe we could make [part] clearer / shorter."' },
        { ai: "Oh, good point! I hadn't noticed that slide had too much text. How would you tweak it?", vi: 'Ồ, ý hay đấy! Mình không để ý slide đó hơi nhiều chữ. Bạn sẽ chỉnh nó thế nào?', hint: 'Đưa gợi ý cụ thể: "What do you think about using bullet points or a simple chart?"' },
        { ai: "I'll definitely take that on board! Thanks for the constructive feedback — really appreciate it.", vi: 'Mình chắc chắn sẽ tiếp thu! Cảm ơn góp ý mang tính xây dựng của bạn nhé.', hint: 'Đáp lại thiện chí: "Happy to help! Let me know if you want me to review the updated version."' }
      ]
    }
  },
  'comm-23': {
    extraVocab: [
      { word: 'count on', ipa: '/kaʊnt ɒn/', meaning: 'tin tưởng, trông cậy vào' },
      { word: 'big help', ipa: '/bɪɡ help/', meaning: 'sự giúp đỡ rất lớn' },
      { word: 'no trouble at all', ipa: '/nəʊ ˈtrʌbl æt ɔːl/', meaning: 'không có gì phiền đâu' },
      { word: 'go out of your way', ipa: '/ɡəʊ aʊt əv jɔː weɪ/', meaning: 'nhiệt tình bỏ công sức giúp' },
      { word: 'return the favor', ipa: '/rɪˈtɜːn ðə ˈfeɪvə(r)/', meaning: 'đáp lại ân tình / giúp lại' },
      { word: 'grateful', ipa: '/ˈɡreɪtfl/', meaning: 'biết ơn' }
    ],
    extraPatterns: [
      { en: 'Thank you for going out of your way to help me!', vi: 'Cảm ơn bạn đã không ngại phiền mà giúp mình nhiệt tình như vậy!', note: 'Dùng khi ai đó giúp bạn một việc tốn nhiều công sức.' },
      { en: "I'm so grateful — I'll definitely return the favor soon!", vi: 'Mình biết ơn lắm — nhất định hôm nào mình sẽ giúp lại bạn!', note: 'Câu cảm ơn chân thành, tạo mối quan hệ tốt đẹp.' },
      { en: "It's no trouble at all — you can always count on me!", vi: 'Không phiền gì đâu — lúc nào cần cứ nhắn mình nhé!', note: 'Cách đáp lại lời cảm ơn ấm áp và thân thiện.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Thanks again for going out of your way! I'll bring you a souvenir to return the favor.", vi: 'Cảm ơn lần nữa vì bạn đã nhiệt tình giúp nhé! Mình sẽ mua quà lưu niệm về cảm ơn bạn.' },
      { speaker: 'B', en: 'Haha, no need at all! Just enjoy your trip and take lots of photos.', vi: 'Haha, không cần đâu! Cứ tận hưởng chuyến đi và chụp thật nhiều ảnh là được.' }
    ],
    aiScenario: {
      role: 'Người hàng xóm tốt bụng mà bạn muốn nhờ trông giúp gói hàng',
      turns: [
        { ai: "Hey neighbor! Heading out somewhere? How's your day going?", vi: 'Chào hàng xóm! Bạn sắp ra ngoài à? Hôm nay thế nào?', hint: 'Mở lời nhờ lịch sự: "Hi! Could you do me a quick favor if you don\'t mind?"' },
        { ai: "Sure thing! What do you need help with?", vi: 'Chắc chắn rồi! Bạn cần mình giúp việc gì thế?', hint: 'Nêu rõ việc nhờ: "Would you mind receiving a package / watering my plants while I\'m away?"' },
        { ai: "Of course, that's no trouble at all! When should I expect it?", vi: 'Tất nhiên rồi, không phiền chút nào! Khoảng khi nào thì có vậy?', hint: 'Nói thời gian và cảm ơn: "Tomorrow afternoon. Thank you so much, you\'re a lifesaver!"' },
        { ai: "My pleasure! Anytime you need a hand, just let me know.", vi: 'Hân hạnh mà! Lúc nào cần giúp cứ báo mình nhé.', hint: 'Hứa đáp lại: "I\'m so grateful — I\'ll definitely return the favor!"' }
      ]
    }
  },
  'comm-24': {
    extraVocab: [
      { word: 'reception', ipa: '/rɪˈsepʃn/', meaning: 'quầy lễ tân công ty' },
      { word: 'sign in', ipa: '/saɪn ɪn/', meaning: 'ký tên / đăng ký khách đến' },
      { word: 'escort', ipa: '/ɪˈskɔːt/', meaning: 'dẫn đường, hộ tống khách' },
      { word: 'conference room', ipa: '/ˈkɒnfərəns ruːm/', meaning: 'phòng hội nghị / phòng họp lớn' },
      { word: 'restroom', ipa: '/ˈrestruːm/', meaning: 'nhà vệ sinh' },
      { word: 'punctual', ipa: '/ˈpʌŋktʃuəl/', meaning: 'đúng giờ' }
    ],
    extraPatterns: [
      { en: 'Please sign in at reception to get your visitor badge.', vi: 'Vui lòng đăng ký ở quầy lễ tân để nhận thẻ khách nhé.', note: 'Hướng dẫn ngắn gọn khi đón khách tại tòa nhà văn phòng.' },
      { en: 'Let me escort you to the conference room on the 5th floor.', vi: 'Để mình dẫn bạn lên phòng họp ở tầng 5 nhé.', note: '"Escort" nghe rất lịch sự và chuyên nghiệp.' },
      { en: 'The restroom is just down the hall on your left if you need it.', vi: 'Nhà vệ sinh ở cuối hành lang bên tay trái nếu bạn cần dùng nhé.', note: 'Chủ động chỉ dẫn tinh tế giúp khách thấy được đón tiếp chu đáo.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Coming right up! Here's our guest Wi-Fi code as well, and Mr. Nam will join us in two minutes.", vi: 'Có ngay ạ! Đây là mã Wi-Fi khách, và anh Nam sẽ vào họp cùng chúng ta trong 2 phút nữa.' },
      { speaker: 'B', en: 'Wonderful, thank you for such a warm welcome!', vi: 'Tuyệt vời, cảm ơn bạn vì sự đón tiếp chu đáo nhé!' }
    ],
    aiScenario: {
      role: 'Khách hàng quốc tế lần đầu đến văn phòng công ty bạn họp',
      turns: [
        { ai: "Good morning! I have a 10 a.m. meeting with the marketing team. My name is David Miller.", vi: 'Chào buổi sáng! Tôi có lịch họp lúc 10 giờ với đội marketing. Tôi tên là David Miller.', hint: 'Chào đón và mời khách vào: "Welcome to our office, Mr. Miller! Did you find the place easily?"' },
        { ai: "Yes, very easily! The traffic was actually lighter than I expected. Where should we head?", vi: 'Vâng, rất dễ tìm! Đường cũng đỡ kẹt hơn tôi nghĩ. Chúng ta đi hướng nào nhỉ?', hint: 'Mời khách đi theo lên phòng họp: "Right this way, please. Follow me to the conference room."' },
        { ai: "Thank you! What a lovely office you have here.", vi: 'Cảm ơn bạn! Văn phòng bên bạn đẹp thật đấy.', hint: 'Mời khách ngồi và hỏi đồ uống: "Please have a seat! Can I get you coffee, tea, or water?"' },
        { ai: "A cup of black coffee would be wonderful, thank you!", vi: 'Một tách cà phê đen thì tuyệt quá, cảm ơn bạn!', hint: 'Báo sẽ mang đồ uống và người họp sắp tới: "Sure! I\'ll bring that right away, and our manager will be right with you."' }
      ]
    }
  },
  'comm-25': {
    extraVocab: [
      { word: 'seatbelt', ipa: '/ˈsiːtbelt/', meaning: 'dây an toàn' },
      { word: 'meter', ipa: '/ˈmiːtə(r)/', meaning: 'đồng hồ tính cước taxi' },
      { word: 'fare', ipa: '/feə(r)/', meaning: 'tiền cước xe' },
      { word: 'shortcut', ipa: '/ˈʃɔːtkʌt/', meaning: 'đường tắt' },
      { word: 'trunk', ipa: '/trʌŋk/', meaning: 'cốp xe phía sau' },
      { word: 'roundabout', ipa: '/ˈraʊndəbaʊt/', meaning: 'vòng xoay, bùng binh' }
    ],
    extraPatterns: [
      { en: 'Could you open the trunk? I have a suitcase.', vi: 'Anh mở cốp sau giúp em với ạ? Em có một chiếc vali.', note: 'Câu cực cần khi đi taxi ra sân bay hoặc về khách sạn.' },
      { en: 'Could you please take the faster route? I’m in a bit of a hurry.', vi: 'Anh đi giúp em đường nhanh hơn nhé? Em đang hơi vội chút.', note: 'Nhờ tài xế chọn đường thoáng hơn một cách lịch sự.' },
      { en: 'Could you pull over right past the roundabout?', vi: 'Anh tấp vào lề ngay qua vòng xoay giúp em nhé?', note: 'Chỉ điểm xuống xe chính xác.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Sure thing, turning it up now! We'll arrive in about five minutes — right past the roundabout.", vi: 'Ok luôn, anh tăng điều hòa đây! Khoảng 5 phút nữa tới — ngay qua vòng xoay kia nhé.' },
      { speaker: 'B', en: 'Perfect! You can drop me off right by the main gate. Thanks so much!', vi: 'Tuyệt! Anh cho em xuống ngay cổng chính nhé. Cảm ơn anh nhiều!' }
    ],
    aiScenario: {
      role: 'Tài xế taxi / xe công nghệ đang đón bạn',
      turns: [
        { ai: "Hi there! Confirming your destination — are we heading to the downtown hotel today?", vi: 'Chào bạn! Xác nhận điểm đến nhé — hôm nay mình đi khách sạn trung tâm phải không?', hint: 'Xác nhận điểm đến và nhờ mở cốp nếu cần: "Yes, please! Could you also open the trunk for my bag?"' },
        { ai: "Got it, all set! Please fasten your seatbelt. Is the air conditioning comfortable for you?", vi: 'Ok xong rồi! Bạn nhớ thắt dây an toàn nhé. Điều hòa như vậy có mát chưa?', hint: 'Nhờ chỉnh điều hòa: "Could you turn it up / down a little bit, please?" hoặc "It\'s perfect, thanks!"' },
        { ai: "No problem! The main road has a bit of traffic — would you like me to take a shortcut?", vi: 'Ok luôn! Đường chính hơi đông xe — bạn có muốn mình đi đường tắt không?', hint: 'Đồng ý: "Yes please, that would be great!"' },
        { ai: "We're almost there! Where exactly would you like me to pull over and drop you off?", vi: 'Sắp tới nơi rồi! Bạn muốn mình tấp vào cho xuống chính xác ở đâu?', hint: 'Chỉ điểm xuống xe và thanh toán: "You can drop me off right by the entrance. Here is the fare, keep the change!"' }
      ]
    }
  },
  'comm-26': {
    extraVocab: [
      { word: 'track changes', ipa: '/træk ˈtʃeɪndʒɪz/', meaning: 'theo dõi các thay đổi trong tài liệu' },
      { word: 'proofread', ipa: '/ˈpruːfriːd/', meaning: 'đọc soát lỗi chính tả, ngữ pháp' },
      { word: 'typo', ipa: '/ˈtaɪpəʊ/', meaning: 'lỗi đánh máy' },
      { word: 'revision', ipa: '/rɪˈvɪʒn/', meaning: 'bản chỉnh sửa' },
      { word: 'view-only', ipa: '/ˌvjuː ˈəʊnli/', meaning: 'chỉ được xem (không sửa được)' },
      { word: 'sign off on', ipa: '/saɪn ɒf ɒn/', meaning: 'phê duyệt chốt cuối' }
    ],
    extraPatterns: [
      { en: 'The link is currently view-only — could you switch it to edit access?', vi: 'Link hiện chỉ xem được thôi — bạn chuyển sang quyền chỉnh sửa giúp mình nhé?', note: 'Tình huống cực hay gặp khi dùng Google Docs / Sheets.' },
      { en: 'I did a quick proofread and fixed a couple of small typos.', vi: 'Mình đã rà nhanh và sửa vài lỗi đánh máy nhỏ.', note: 'Báo lại rõ ràng những gì mình vừa chỉnh sửa.' },
      { en: 'Once the director signs off on this revision, we can export it.', vi: 'Khi giám đốc phê duyệt bản sửa này, tụi mình có thể xuất file.', note: '"Sign off on" = phê duyệt chính thức lần cuối.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Great! I just fixed two small typos on page 2 — feel free to check my track changes.', vi: 'Tuyệt! Mình vừa sửa 2 lỗi đánh máy nhỏ ở trang 2 — bạn cứ xem phần theo dõi thay đổi nhé.' },
      { speaker: 'B', en: "Saw them and accepted both! I'll ask our manager to sign off on the final file now.", vi: 'Mình thấy và duyệt cả hai rồi! Giờ mình gửi sếp ký duyệt bản cuối nhé.' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp đang cùng bạn hoàn thiện file đề xuất dự án trên Google Docs',
      turns: [
        { ai: "Hey! I just shared the proposal document with you. Were you able to open it?", vi: 'Này! Mình vừa chia sẻ file đề xuất cho bạn. Bạn mở được chưa?', hint: 'Báo mở được hoặc xin quyền sửa: "I can open it, but it\'s view-only — could you grant me edit access?"' },
        { ai: "Oops, my bad — just updated your access to Editor! Do you see the latest version?", vi: 'Ui xin lỗi — mình vừa mở quyền chỉnh sửa rồi! Bạn thấy bản mới nhất chưa?', hint: 'Xác nhận và bắt đầu góp ý: "Yes, I see it now! I\'ll proofread it and leave a few comments."' },
        { ai: "Awesome! Did you spot any typos or numbers we should double-check?", vi: 'Tuyệt! Bạn có thấy lỗi đánh máy hay con số nào cần kiểm tra lại không?', hint: 'Nêu 1–2 điểm chỉnh sửa: "Just one small typo on page 2, and let\'s double-check the budget table."' },
        { ai: "Good catch! Once we fix those, are we ready to finalize and export the PDF?", vi: 'Phát hiện chuẩn quá! Sửa xong mấy chỗ đó là tụi mình chốt xuất PDF luôn chứ?', hint: 'Chốt gọn: "Yes! Once you approve the changes, let\'s finalize it."' }
      ]
    }
  },
  'comm-27': {
    extraVocab: [
      { word: 'gorgeous', ipa: '/ˈɡɔːdʒəs/', meaning: 'lộng lẫy, cực kỳ đẹp' },
      { word: 'spotless', ipa: '/ˈspɒtləs/', meaning: 'sạch bóng, không tì vết' },
      { word: 'make my day', ipa: '/meɪk maɪ deɪ/', meaning: 'làm cả ngày của mình vui hẳn lên' },
      { word: 'nailed it', ipa: '/neɪld ɪt/', meaning: 'làm xuất sắc, chuẩn không cần chỉnh' },
      { word: 'good eye', ipa: '/ɡʊd aɪ/', meaning: 'có con mắt thẩm mỹ tinh tế' },
      { word: 'humble', ipa: '/ˈhʌmbl/', meaning: 'khiêm tốn' }
    ],
    extraPatterns: [
      { en: 'You totally nailed that presentation today!', vi: 'Hôm nay bạn thuyết trình xuất sắc luôn ấy!', note: '"You nailed it!" là lời khen cực kỳ tự nhiên và năng lượng.' },
      { en: 'You have such a good eye for design!', vi: 'Bạn có gu thẩm mỹ tinh tế thật đấy!', note: 'Dùng khi khen cách phối đồ, trang trí nhà hoặc thiết kế.' },
      { en: 'Aw, thank you — you just made my day!', vi: 'Ôi cảm ơn bạn — lời khen của bạn làm cả ngày mình vui hẳn lên!', note: 'Cách đáp lại lời khen ấm áp, chân thành.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Thanks so much! You really have a good eye — I'm definitely booking an appointment there.", vi: 'Cảm ơn nhiều nhé! Bạn có gu tinh tế thật — nhất định mình sẽ đặt lịch ở tiệm đó.' },
      { speaker: 'B', en: 'You just made my day! Let me know how it goes if you visit them.', vi: 'Bạn làm hôm nay của mình vui hẳn lên! Đi cắt về nhớ khoe mình xem nhé.' }
    ],
    aiScenario: {
      role: 'Người bạn thân vừa khen trang phục và món ăn bạn chuẩn bị',
      turns: [
        { ai: "Whoa, look at you! That new outfit really suits you — where did you get it?", vi: 'Ồ, nhìn bạn kìa! Bộ đồ mới này hợp với bạn quá — bạn mua ở đâu thế?', hint: 'Đáp lại lời khen tự nhiên: "Thank you, that\'s so kind of you! I got it at..."' },
        { ai: "You have such a good eye! Also, thank you for inviting me over — your apartment is spotless!", vi: 'Bạn có gu quá! À, cảm ơn đã mời mình qua chơi — căn hộ của bạn sạch đẹp quá!', hint: 'Cảm ơn và khen lại nhẹ nhàng: "I\'m glad you like it! Make yourself at home."' },
        { ai: "Oh wow, this pasta is delicious! Did you make the sauce from scratch?", vi: 'Ôi trời, món mì Ý này ngon tuyệt! Bạn tự làm sốt từ đầu luôn à?', hint: 'Trả lời vui vẻ: "Yes, I tried a new recipe! You just made my day!"' },
        { ai: "You totally nailed it! You have to share the recipe with me sometime!", vi: 'Bạn làm xuất sắc luôn! Hôm nào nhất định phải chỉ công thức cho mình nhé!', hint: 'Đồng ý: "Of course! I\'ll text you the recipe right after dinner."' }
      ]
    }
  },
  'comm-28': {
    extraVocab: [
      { word: 'echo', ipa: '/ˈekəʊ/', meaning: 'tiếng vang, dội âm' },
      { word: 'lagging', ipa: '/ˈlæɡɪŋ/', meaning: 'bị giật, trễ hình / tiếng' },
      { word: 'unmute', ipa: '/ʌnˈmjuːt/', meaning: 'bật lại mic' },
      { word: 'cut out', ipa: '/kʌt aʊt/', meaning: 'bị ngắt tiếng đột ngột' },
      { word: 'rejoin', ipa: '/ˌriːˈdʒɔɪn/', meaning: 'vào lại cuộc họp' },
      { word: 'chat box', ipa: '/tʃæt bɒks/', meaning: 'khung nhắn tin trong cuộc họp' }
    ],
    extraPatterns: [
      { en: 'There is a slight echo — could everyone mute when not speaking?', vi: 'Có chút tiếng vang — mọi người tắt mic khi không nói giúp mình nhé?', note: 'Rất hữu ích để giữ âm thanh cuộc họp online rõ ràng.' },
      { en: 'Your audio cut out for a few seconds. Could you type it in the chat box?', vi: 'Tiếng của bạn bị mất vài giây. Bạn gõ vào khung chat giúp mình được không?', note: 'Giải pháp nhanh khi mạng yếu mà không làm gián đoạn cuộc họp.' },
      { en: 'Let me turn off my camera and rejoin to improve the connection.', vi: 'Để mình tắt camera và vào lại cuộc họp cho mạng ổn định hơn nhé.', note: 'Cách xử lý tình huống lag mạng chuyên nghiệp.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Sure! It's Friday at 3 p.m. — I just typed it in the chat box too just in case.", vi: 'Được chứ! Là 3 giờ chiều thứ Sáu — mình cũng vừa gõ vào khung chat cho chắc rồi.' },
      { speaker: 'B', en: 'Got it, thanks! Turning off my camera now so my connection stays smooth.', vi: 'Mình thấy rồi, cảm ơn! Mình tắt camera chút để đường truyền ổn định hơn nhé.' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp nước ngoài trong cuộc họp Zoom gặp chút trục trặc âm thanh',
      turns: [
        { ai: "Hi! Wait... I see your lips moving, but I can't hear you! I think you might be on mute.", vi: 'Chào bạn! Khoan đã... Mình thấy bạn đang nói nhưng không nghe tiếng! Hình như bạn đang tắt mic.', hint: 'Xin lỗi và bật mic: "Oops, sorry! Let me unmute myself. Can you hear me now?"' },
        { ai: "Yes, loud and clear now! Let me share my screen... Can you see the project timeline slide?", vi: 'Rồi, nghe rất rõ! Để mình chia sẻ màn hình... Bạn thấy slide tiến độ dự án chưa?', hint: 'Xác nhận thấy màn hình: "Yes, I can see your screen clearly!"' },
        { ai: "Great! So we plan to... [static]... launch next... [cut out]... does that make sense?", vi: 'Tuyệt! Vậy tụi mình dự định... [rè tiếng]... ra mắt vào... [mất tiếng]... bạn thấy hợp lý không?', hint: 'Báo bị giật tiếng và nhờ nhắc lại: "Sorry, you were breaking up a bit. Could you repeat that?"' },
        { ai: "Oh sorry! My Wi-Fi is lagging — I typed the final dates in the chat box. Can you confirm you see them?", vi: 'Ui xin lỗi! Wi-Fi mình bị lag — mình vừa gõ ngày chốt vào khung chat. Bạn xác nhận thấy chưa nhé?', hint: 'Xác nhận lại thông tin: "Yes, got it! Just to double-check, we are launching on Monday, right?"' }
      ]
    }
  },
  'comm-29': {
    extraVocab: [
      { word: 'burnout', ipa: '/ˈbɜːnaʊt/', meaning: 'kiệt sức vì công việc' },
      { word: 'hydrated', ipa: '/haɪˈdreɪtɪd/', meaning: 'uống đủ nước' },
      { word: 'stretch', ipa: '/stretʃ/', meaning: 'giãn cơ, vươn vai' },
      { word: 'screen time', ipa: '/skriːn taɪm/', meaning: 'thời gian nhìn màn hình điện thoại/máy tính' },
      { word: 'energized', ipa: '/ˈenədʒaɪzd/', meaning: 'tràn đầy năng lượng' },
      { word: 'sleep schedule', ipa: '/sliːp ˈʃedjuːl/', meaning: 'giờ giấc ngủ nghỉ' }
    ],
    extraPatterns: [
      { en: 'I try to stay hydrated and stretch every hour at my desk.', vi: 'Mình cố gắng uống đủ nước và giãn cơ mỗi tiếng khi ngồi làm việc.', note: 'Thói quen sống khỏe cực kỳ thực tế cho dân văn phòng.' },
      { en: 'Reducing my screen time before bed really improved my sleep schedule.', vi: 'Giảm dùng điện thoại trước khi ngủ giúp giờ giấc ngủ của mình tốt hơn hẳn.', note: 'Câu nói hay, tự nhiên khi chia sẻ mẹo chăm sóc sức khỏe.' },
      { en: 'Taking short breaks keeps me energized and prevents burnout.', vi: 'Nghỉ giải lao ngắn giúp mình giữ năng lượng và tránh kiệt sức.', note: '"Prevent burnout" là cụm rất phổ biến trong chủ đề sức khỏe.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "That's a great tip! I'm also trying to limit my screen time after 10 p.m.", vi: 'Mẹo hay quá! Mình cũng đang tập hạn chế nhìn màn hình sau 10 giờ tối.' },
      { speaker: 'B', en: "You'll feel so much more energized in the morning — trust me!", vi: 'Sáng hôm sau bạn sẽ thấy tràn đầy năng lượng hơn nhiều — tin mình đi!' }
    ],
    aiScenario: {
      role: 'Người bạn đam mê lối sống lành mạnh đang trò chuyện cùng bạn',
      turns: [
        { ai: "Hey! You look really energized lately — have you started a new healthy habit?", vi: 'Này! Dạo này trông bạn nhiều năng lượng thế — bạn mới tập thói quen sống khỏe nào à?', hint: 'Kể 1–2 thói quen: "Yes, I\'ve been working out / going to bed earlier / eating a balanced diet."' },
        { ai: "Awesome! What's one unhealthy habit you're trying to cut down on right now?", vi: 'Tuyệt vời! Có thói quen chưa tốt nào bạn đang cố cắt giảm không?', hint: 'Dùng "cut down on": "I\'m trying to cut down on sugar / fast food / staying up late."' },
        { ai: "That's always the hardest part! How do you usually recharge when you feel stressed out from work?", vi: 'Khoản đó luôn khó nhất! Khi bị căng thẳng công việc bạn thường nạp lại năng lượng bằng cách nào?', hint: 'Nói cách thư giãn: "I usually go for a walk / stretch / listen to music to unwind."' },
        { ai: "Love that! Want to join me for a light jog in the park this Saturday morning?", vi: 'Thích quá! Sáng thứ Bảy này đi chạy bộ nhẹ ở công viên cùng mình không?', hint: 'Đồng ý: "Sounds great! I\'ll bring water to stay hydrated."' }
      ]
    }
  },
  'comm-30': {
    extraVocab: [
      { word: 'take the lead', ipa: '/teɪk ðə liːd/', meaning: 'đứng ra phụ trách chính' },
      { word: 'pitch in', ipa: '/pɪtʃ ɪn/', meaning: 'xắn tay vào phụ giúp' },
      { word: 'delegate', ipa: '/ˈdelɪɡeɪt/', meaning: 'giao việc, phân quyền' },
      { word: 'bandwidth', ipa: '/ˈbændwɪdθ/', meaning: 'quỹ thời gian / sức chứa công việc' },
      { word: 'align on', ipa: '/əˈlaɪn ɒn/', meaning: 'thống nhất chung về điều gì' },
      { word: 'team effort', ipa: '/tiːm ˈefət/', meaning: 'nỗ lực chung của cả nhóm' }
    ],
    extraPatterns: [
      { en: 'I can take the lead on the design part if everyone is okay with that.', vi: 'Mình có thể đứng ra phụ trách chính phần thiết kế nếu mọi người đồng ý.', note: 'Thể hiện tinh thần chủ động trong làm việc nhóm.' },
      { en: 'I have some extra bandwidth this week, so I’m happy to pitch in.', vi: 'Tuần này mình còn dư chút thời gian nên sẵn sàng phụ giúp mọi người.', note: '"Bandwidth" là từ công sở cực hay dùng để chỉ khả năng nhận thêm việc.' },
      { en: 'Let’s align on our goals before we start dividing the work.', vi: 'Mình cùng thống nhất mục tiêu chung trước khi chia việc nhé.', note: 'Giúp cả nhóm làm việc ăn ý và tránh chồng chéo.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Perfect! If you guys need extra hands on Friday, I have some bandwidth to pitch in.", vi: 'Tuyệt! Nếu thứ Sáu hai bạn cần thêm người phụ thì mình còn dư thời gian hỗ trợ nhé.' },
      { speaker: 'B', en: 'Thanks a lot — this is definitely a great team effort!', vi: 'Cảm ơn nhiều nhé — đúng tinh thần đồng đội tuyệt vời!' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp cùng nhóm chuẩn bị phân công công việc cho sự kiện sắp tới',
      turns: [
        { ai: "Hey! We have three big parts for next week's launch: research, slides, and client emails. Which part would you like to take the lead on?", vi: 'Này! Sự kiện tuần sau có 3 mảng lớn: nghiên cứu, slide và email khách hàng. Bạn muốn phụ trách chính phần nào?', hint: 'Nhận phần việc: "I can handle / take the lead on the slides / research."' },
        { ai: "Awesome, that fits your strengths! How is your workload this week — do you have enough bandwidth for it?", vi: 'Tuyệt, đúng thế mạnh của bạn! Khối lượng việc tuần này thế nào — bạn đủ thời gian làm chứ?', hint: 'Nói về khối lượng việc: "Yes, my workload is manageable this week" hoặc "I might need a little help on..."' },
        { ai: "Got it! I'll handle the client emails and pitch in on the research if needed. When should we sync up to review?", vi: 'Ok! Mình sẽ lo email khách hàng và phụ thêm phần nghiên cứu nếu cần. Khi nào tụi mình họp rà soát lại nhé?', hint: 'Đề xuất thời gian sync up: "Let\'s sync up on Wednesday afternoon to make sure everything aligns."' },
        { ai: "Wednesday afternoon works! Let's support each other and make this a smooth launch.", vi: 'Chiều thứ Tư quá ổn! Tụi mình hỗ trợ nhau để buổi ra mắt thật suôn sẻ nhé.', hint: 'Chốt tích cực: "Definitely! Let me know if you need any help on your side too."' }
      ]
    }
  },
  'comm-31': {
    extraVocab: [
      { word: 'walk-in', ipa: '/ˈwɔːk ɪn/', meaning: 'khách đến trực tiếp không đặt trước' },
      { word: 'waiting list', ipa: '/ˈweɪtɪŋ lɪst/', meaning: 'danh sách chờ' },
      { word: 'confirmation', ipa: '/ˌkɒnfəˈmeɪʃn/', meaning: 'xác nhận đặt lịch' },
      { word: 'booth / patio', ipa: '/buːð / ˈpætiəʊ/', meaning: 'bàn ghế sofa góc / bàn ngoài trời' },
      { word: 'no-show', ipa: '/ˌnəʊ ˈʃəʊ/', meaning: 'đặt lịch nhưng không đến' },
      { word: 'squeeze me in', ipa: '/skwiːz miː ɪn/', meaning: 'xếp chen lịch giúp mình' }
    ],
    extraPatterns: [
      { en: 'Do you take walk-ins, or is an appointment required?', vi: 'Bên mình có nhận khách đến trực tiếp không hay bắt buộc đặt lịch trước?', note: 'Câu hỏi rất thực tế cho salon tóc, phòng khám hoặc nhà hàng.' },
      { en: 'If anything opens up earlier, could you put me on the waiting list?', vi: 'Nếu có khung giờ nào sớm hơn bị trống, bạn ghi mình vào danh sách chờ nhé?', note: 'Hữu ích khi chỗ đã kín lịch (fully booked).' },
      { en: 'Would it be possible to get a quiet table by the window?', vi: 'Cho mình xin một bàn yên tĩnh cạnh cửa sổ được không ạ?', note: 'Yêu cầu vị trí chỗ ngồi lịch sự khi đặt bàn.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "All set, Mr. Huy! We've booked a table for four at 7:30 p.m. and sent a confirmation text.", vi: 'Xong rồi ạ, anh Huy! Bên em đã đặt bàn 4 người lúc 7:30 tối và gửi tin nhắn xác nhận.' },
      { speaker: 'B', en: 'Thank you so much! If a table by the window opens up, we would love that.', vi: 'Cảm ơn nhiều nhé! Nếu có bàn cạnh cửa sổ trống thì cho tụi mình ngồi chỗ đó nhé.' }
    ],
    aiScenario: {
      role: 'Nhân viên lễ tân nhà hàng nhận đặt bàn qua điện thoại',
      turns: [
        { ai: "Good afternoon, Olive Bistro speaking! How can I help you today?", vi: 'Chào buổi chiều, nhà hàng Olive Bistro xin nghe! Em có thể giúp gì cho anh/chị ạ?', hint: 'Nói muốn đặt bàn: "Hi, I\'d like to book a table for [number] people on [day]."' },
        { ai: "Let me check... We're fully booked at 7 p.m., but we have an available slot at 7:30 or 8 p.m. Does either work?", vi: 'Để em kiểm tra... 7 giờ bên em kín bàn rồi, nhưng còn trống lúc 7:30 hoặc 8 giờ. Giờ nào tiện cho anh/chị ạ?', hint: 'Chọn giờ: "7:30 works great for us!"' },
        { ai: "Wonderful! Would you prefer indoor seating or a table on the outdoor patio?", vi: 'Tuyệt vời! Anh/chị thích ngồi trong nhà hay bàn ngoài trời ạ?', hint: 'Chọn vị trí: "Indoor seating by the window, please." hoặc "Outdoor patio sounds nice!"' },
        { ai: "Got it! May I have your name and phone number to send a booking confirmation?", vi: 'Em ghi nhận rồi! Cho em xin tên và số điện thoại để gửi xác nhận đặt bàn nhé?', hint: 'Cung cấp tên và cảm ơn: "Please put it under [Name]. Thank you!"' }
      ]
    }
  },
  'comm-32': {
    extraVocab: [
      { word: 'breakdown', ipa: '/ˈbreɪkdaʊn/', meaning: 'bảng chi tiết từng hạng mục chi phí' },
      { word: 'over budget', ipa: '/ˌəʊvə ˈbʌdʒɪt/', meaning: 'vượt quá ngân sách' },
      { word: 'deposit', ipa: '/dɪˈpɒzɪt/', meaning: 'khoản tiền đặt cọc thanh toán' },
      { word: 'tax included', ipa: '/tæks ɪnˈkluːdɪd/', meaning: 'đã bao gồm thuế (VAT)' },
      { word: 'payment terms', ipa: '/ˈpeɪmənt tɜːmz/', meaning: 'điều khoản thanh toán' },
      { word: 'expense report', ipa: '/ɪkˈspens rɪˈpɔːt/', meaning: 'báo cáo chi phí hoàn ứng' }
    ],
    extraPatterns: [
      { en: 'Could you share a cost breakdown so we can review each item?', vi: 'Bạn gửi giúp mình bảng chi tiết từng khoản chi để tụi mình xem xét nhé?', note: '"Cost breakdown" giúp kiểm soát ngân sách minh bạch.' },
      { en: 'Does this quote have tax included, or is VAT separate?', vi: 'Báo giá này đã bao gồm thuế chưa hay VAT tính riêng?', note: 'Câu hỏi bắt buộc khi làm việc với nhà cung cấp.' },
      { en: 'We need to trim a few items so we don’t go over budget.', vi: 'Tụi mình cần cắt gọn vài hạng mục để không bị vượt ngân sách.', note: '"Trim" = cắt giảm nhẹ nhàng, hợp lý.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Great! Also, please confirm if the final quote has tax included and what the payment terms are.', vi: 'Tuyệt! À, bạn xác nhận luôn báo giá cuối đã gồm thuế chưa và điều khoản thanh toán thế nào nhé.' },
      { speaker: 'B', en: 'Yes, VAT is included, and payment terms are 30 days after the invoice date.', vi: 'Rồi ạ, đã bao gồm VAT, và thanh toán trong vòng 30 ngày kể từ ngày xuất hóa đơn.' }
    ],
    aiScenario: {
      role: 'Đại diện nhà cung cấp (Vendor) đang trao đổi báo giá sự kiện với bạn',
      turns: [
        { ai: "Hi! Thanks for reaching out about our event package. What is your approximate budget for this event?", vi: 'Chào bạn! Cảm ơn đã liên hệ gói tổ chức sự kiện. Ngân sách dự kiến của bên bạn khoảng bao nhiêu?', hint: 'Nêu ngân sách và xin báo giá: "Our budget is around [amount]. Could you send us a detailed quote?"' },
        { ai: "I've prepared two options: Standard at $2,000 and Premium at $2,800. Would you like a cost breakdown?", vi: 'Mình có 2 gói: Tiêu chuẩn 2.000 đô và Cao cấp 2.800 đô. Bạn có muốn xem bảng chi tiết chi phí không?', hint: 'Xin bảng chi tiết và hỏi thuế: "Yes, please! Does this quote have tax included?"' },
        { ai: "Yes, tax is included! The Standard option is very cost-effective and stays well within budget.", vi: 'Có, đã gồm thuế rồi! Gói Tiêu chuẩn rất tối ưu chi phí và nằm gọn trong ngân sách.', hint: 'Chốt phương án và hỏi thanh toán: "Let\'s go with the Standard option. What are your payment terms?"' },
        { ai: "We require a 30% deposit and the rest after the invoice is issued. Should I send the invoice to your accounting team?", vi: 'Bên mình cần cọc 30% và phần còn lại sau khi xuất hóa đơn. Mình gửi hóa đơn cho bộ phận kế toán của bạn nhé?', hint: 'Xác nhận: "Yes, please send the invoice to accounting. Thank you!"' }
      ]
    }
  },
  'comm-33': {
    extraVocab: [
      { word: 'first aid', ipa: '/ˌfɜːst ˈeɪd/', meaning: 'sơ cứu' },
      { word: 'report a theft', ipa: '/rɪˈpɔːt ə θeft/', meaning: 'trình báo mất cắp' },
      { word: 'block my card', ipa: '/blɒk maɪ kɑːd/', meaning: 'khóa thẻ ngân hàng' },
      { word: 'belongings', ipa: '/bɪˈlɒŋɪŋz/', meaning: 'đồ đạc cá nhân' },
      { word: 'security guard', ipa: '/sɪˈkjʊərəti ɡɑːd/', meaning: 'nhân viên bảo vệ' },
      { word: 'ID card', ipa: '/ˌaɪ ˈdiː kɑːd/', meaning: 'thẻ căn cước / giấy tờ tùy thân' }
    ],
    extraPatterns: [
      { en: 'I need to block my bank card right away — my wallet is missing.', vi: 'Tôi cần khóa thẻ ngân hàng ngay lập tức — ví của tôi bị mất rồi.', note: 'Câu cực quan trọng khi mất ví để tránh bị rút tiền.' },
      { en: 'Could you help me contact the nearest police station or embassy?', vi: 'Bạn có thể giúp tôi liên hệ đồn công an hoặc đại sứ quán gần nhất không?', note: 'Dùng khi mất hộ chiếu ở nước ngoài.' },
      { en: 'Please stay calm — someone has already called for help.', vi: 'Xin hãy bình tĩnh — có người đã gọi trợ giúp rồi.', note: 'Câu trấn an hữu ích trong tình huống khẩn cấp.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: 'Thank you so much! I should also call my bank to block my card just in case.', vi: 'Cảm ơn bạn nhiều lắm! Mình cũng nên gọi ngân hàng khóa thẻ ngay cho chắc ăn.' },
      { speaker: 'B', en: 'Good thinking! You can use my phone to call them while we walk over.', vi: 'Nghĩ chu đáo đấy! Bạn cứ dùng điện thoại mình gọi trong lúc tụi mình đi qua đó.' }
    ],
    aiScenario: {
      role: 'Nhân viên hỗ trợ tại quầy Thông tin & Thất lạc (Lost & Found) ở nhà ga',
      turns: [
        { ai: "Hello, Lost and Found desk! You look worried — what happened? How can I help?", vi: 'Chào bạn, quầy Thất lạc đây! Trông bạn đang lo lắng — có chuyện gì vậy? Mình giúp gì được?', hint: 'Báo mất đồ rõ ràng: "Excuse me, I lost my wallet / bag / phone! I think I left it on..."' },
        { ai: "Stay calm, we'll check right away! Could you describe what it looks like and what was inside?", vi: 'Bình tĩnh nhé, mình kiểm tra ngay! Bạn mô tả hình dáng và bên trong có gì giúp mình nhé?', hint: 'Mô tả màu sắc, kích thước, giấy tờ bên trong: "It\'s a small black wallet with my ID card and bank cards inside."' },
        { ai: "Let me check our log... Good news! A security guard just turned in a matching item 10 minutes ago! Can you confirm your name on the ID?", vi: 'Để mình xem sổ ghi... Tin vui rồi! Chú bảo vệ vừa nộp một món giống hệt cách đây 10 phút! Bạn xác nhận tên trên thẻ nhé?', hint: 'Xác nhận tên và cảm ơn: "Yes, my name is [Name]! Oh, thank goodness!"' },
        { ai: "Here it is — please double-check all your belongings and sign this form to collect it!", vi: 'Của bạn đây — kiểm tra lại toàn bộ đồ đạc rồi ký vào phiếu nhận giúp mình nhé!', hint: 'Kiểm tra và cảm ơn rối rít: "Everything is here! Thank you so much, you\'re a lifesaver!"' }
      ]
    }
  },
  'comm-34': {
    extraVocab: [
      { word: 'proud of you', ipa: '/praʊd əv juː/', meaning: 'tự hào về bạn' },
      { word: 'hard work paid off', ipa: '/hɑːd wɜːk peɪd ɒf/', meaning: 'công sức bỏ ra đã được đền đáp' },
      { word: 'mingle', ipa: '/ˈmɪŋɡl/', meaning: 'giao lưu, trò chuyện qua lại ở tiệc' },
      { word: 'achievement', ipa: '/əˈtʃiːvmənt/', meaning: 'thành tựu' },
      { word: 'raise a glass', ipa: '/reɪz ə ɡlɑːs/', meaning: 'nâng ly chúc mừng' },
      { word: 'cheers to', ipa: '/tʃɪəz tuː/', meaning: 'nâng ly vì (điều gì đó)' }
    ],
    extraPatterns: [
      { en: 'Your hard work really paid off — so proud of you!', vi: 'Công sức của bạn thực sự đã được đền đáp — rất tự hào về bạn!', note: 'Lời chúc mừng chân thành, giàu cảm xúc.' },
      { en: 'Let’s raise a glass to an amazing achievement!', vi: 'Cùng nâng ly chúc mừng thành tựu tuyệt vời này nào!', note: 'Câu nâng ly cực chuẩn trong tiệc công ty.' },
      { en: 'It’s great to mingle with other departments tonight!', vi: 'Tối nay được giao lưu với các phòng ban khác vui thật đấy!', note: 'Câu bắt chuyện tự nhiên khi đứng trò chuyện ở tiệc.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Let's raise a glass — cheers to your new role and our team's milestone!", vi: 'Nâng ly nào — chúc mừng vị trí mới của bạn và cột mốc của cả nhóm!' },
      { speaker: 'B', en: 'Cheers! Your hard work paid off too — let’s go mingle with the rest of the team!', vi: 'Cạn ly! Công sức của bạn cũng rất xứng đáng — ra giao lưu với mọi người trong team nhé!' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp vừa được thăng chức tại bữa tiệc chúc mừng của công ty',
      turns: [
        { ai: "Hey! Thanks so much for coming to the team celebration tonight! How are you enjoying the party?", vi: 'Này! Cảm ơn nhiều vì tối nay đã đến tiệc ăn mừng của nhóm! Bạn thấy bữa tiệc thế nào?', hint: 'Chúc mừng đồng nghiệp: "Congratulations on your promotion! You totally deserve it!"' },
        { ai: "Aw, thank you! Honestly, I couldn't have done it without everyone's support on the project.", vi: 'Ôi cảm ơn bạn! Thật lòng là mình không làm được nếu thiếu sự hỗ trợ của mọi người đâu.', hint: 'Khen nỗ lực của họ: "Your hard work really paid off! We are all so proud of you."' },
        { ai: "That means a lot! Have you tried the snacks and drinks over at the buffet table yet?", vi: 'Nghe ấm lòng quá! Bạn đã thử đồ ăn và thức uống bên bàn tiệc chưa?', hint: 'Nhận xét vui vẻ: "Yes, the food is delicious!" hoặc "Not yet, let\'s grab a drink together!"' },
        { ai: "Great idea! Let's grab a drink and make a toast to our team's next big milestone!", vi: 'Ý hay đấy! Lấy ly nước rồi nâng ly chúc mừng cột mốc lớn tiếp theo của nhóm nào!', hint: 'Hưởng ứng nâng ly: "Cheers to our team and wishing you all the best in your new role!"' }
      ]
    }
  },
  'comm-35': {
    extraVocab: [
      { word: 'count me in', ipa: '/kaʊnt miː ɪn/', meaning: 'cho mình tham gia với' },
      { word: 'maybe next time', ipa: '/ˈmeɪbi nekst taɪm/', meaning: 'hẹn lần sau nhé' },
      { word: 'fair enough', ipa: '/feə(r) ɪˈnʌf/', meaning: 'cũng hợp lý thôi, mình hiểu' },
      { word: 'not really my thing', ipa: '/nɒt ˈrɪəli maɪ θɪŋ/', meaning: 'không hợp gu mình lắm' },
      { word: 'on the fence', ipa: '/ɒn ðə fens/', meaning: 'đang phân vân, chưa quyết định' },
      { word: 'compromise', ipa: '/ˈkɒmprəmaɪz/', meaning: 'thỏa hiệp, chọn phương án trung hòa' }
    ],
    extraPatterns: [
      { en: 'Count me in! That sounds like a blast.', vi: 'Cho mình tham gia với! Nghe vui hết sảy luôn.', note: 'Đồng ý cực kỳ hào hứng và tự nhiên.' },
      { en: 'To be honest, spicy food is not really my thing — could we try somewhere else?', vi: 'Thật lòng thì đồ cay không hợp gu mình lắm — mình thử quán khác được không?', note: 'Từ chối nhẹ nhàng kèm gợi ý thay thế.' },
      { en: 'I’m a bit on the fence about going tonight, so maybe next time!', vi: 'Tối nay mình hơi phân vân chút, nên chắc hẹn bạn lần sau nhé!', note: 'Cách từ chối mềm mỏng, không làm đối phương mất vui.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Awesome! What do you think about inviting Linh too, or keeping it just the two of us?", vi: 'Tuyệt! Bạn thấy rủ thêm Linh hay chỉ hai đứa mình đi thôi?' },
      { speaker: 'B', en: 'Up to you, but inviting Linh makes total sense — the more the merrier!', vi: 'Tùy bạn thôi, nhưng rủ thêm Linh cũng hợp lý đấy — càng đông càng vui!' }
    ],
    aiScenario: {
      role: 'Người bạn đang cùng bạn bàn kế hoạch đi ăn và đi chơi cuối tuần',
      turns: [
        { ai: "Hey! What do you think about trying that super spicy hotpot place tonight?", vi: 'Này! Bạn nghĩ sao về việc tối nay đi ăn thử quán lẩu siêu cay kia?', hint: 'Đồng ý hoặc từ chối khéo: "Sounds good!" hoặc "To be honest, spicy food isn\'t really my thing..."' },
        { ai: "Fair enough! How about Italian food or a cozy Vietnamese restaurant instead?", vi: 'Cũng hợp lý! Vậy ăn đồ Ý hay một quán ăn Việt ấm cúng thì sao?', hint: 'Chọn phương án bạn thích: "A Vietnamese restaurant sounds great to me!" / "Up to you!"' },
        { ai: "Awesome! Also, some friends are going hiking at 6 a.m. tomorrow — are you in, or will you pass on that?", vi: 'Tuyệt! À, mấy đứa bạn sáng mai 6 giờ đi leo núi — bạn tham gia không hay bỏ qua kèo này?', hint: 'Đồng ý ("Count me in!") hoặc từ chối lịch sự ("I\'ll pass on that / Can I take a rain check?")' },
        { ai: "Totally understand! Let's just enjoy dinner tonight and catch up properly.", vi: 'Hoàn toàn hiểu luôn! Tối nay cứ ăn ngon và nói chuyện thật vui là được.', hint: 'Chốt vui vẻ: "Makes total sense! See you at 7!"' }
      ]
    }
  },
  'comm-36': {
    extraVocab: [
      { word: 'takeaway', ipa: '/ˈteɪkəweɪ/', meaning: 'điểm chính rút ra sau buổi họp' },
      { word: 'owner', ipa: '/ˈəʊnə(r)/', meaning: 'người chịu trách nhiệm chính (task owner)' },
      { word: 'due date', ipa: '/djuː deɪt/', meaning: 'ngày đến hạn' },
      { word: 'circle back', ipa: '/ˈsɜːkl bæk/', meaning: 'quay lại trao đổi tiếp sau' },
      { word: 'time check', ipa: '/taɪm tʃek/', meaning: 'kiểm tra thời gian còn lại' },
      { word: 'adjourn', ipa: '/əˈdʒɜːn/', meaning: 'kết thúc phiên họp' }
    ],
    extraPatterns: [
      { en: 'Quick time check — we have five minutes left, so let’s recap our key takeaways.', vi: 'Kiểm tra giờ chút nhé — mình còn 5 phút, nên hãy tóm tắt các điểm chính.', note: 'Giúp kiểm soát thời lượng họp không bị lố giờ.' },
      { en: 'Let’s make sure every action item has a clear owner and due date.', vi: 'Đảm bảo mỗi đầu việc đều có người phụ trách và hạn chót rõ ràng nhé.', note: 'Nguyên tắc vàng giúp cuộc họp tạo ra kết quả thực tế.' },
      { en: 'We can circle back on that topic in Friday’s meeting.', vi: 'Tụi mình sẽ quay lại bàn tiếp chủ đề đó trong cuộc họp thứ Sáu nhé.', note: 'Cách gác lại vấn đề phát sinh một cách khéo léo.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "You're welcome! I'll post the recap with each owner and due date in Slack in 10 minutes.", vi: 'Không có chi! 10 phút nữa mình sẽ đăng bản tóm tắt kèm người phụ trách và hạn chót lên Slack.' },
      { speaker: 'B', en: 'Super clear! Talk soon and we will circle back on Friday.', vi: 'Rất rõ ràng! Hẹn gặp sớm và thứ Sáu mình trao đổi tiếp nhé.' }
    ],
    aiScenario: {
      role: 'Đồng nghiệp dự án đang cùng bạn chốt lại 5 phút cuối của cuộc họp',
      turns: [
        { ai: "Quick time check — we only have three minutes left! Could you quickly recap our main action items?", vi: 'Kiểm tra giờ chút nhé — mình chỉ còn 3 phút! Bạn tóm tắt nhanh các đầu việc chính giúp mình nhé?', hint: 'Tóm tắt ngắn gọn: "Sure! Before we wrap up, our main action items are..."' },
        { ai: "Awesome! Just to confirm, who is the owner for the client slides, and what is the due date?", vi: 'Tuyệt! Xác nhận lại nhé, ai phụ trách slide khách hàng và hạn chót là khi nào?', hint: 'Nêu rõ người phụ trách và hạn: "[Name] will handle the slides, and the due date is Thursday."' },
        { ai: "Got it! Should we share the meeting notes in our team chat or via email?", vi: 'Rõ rồi! Tụi mình nên gửi biên bản họp trong nhóm chat hay qua email?', hint: 'Chọn kênh gửi: "I\'ll share the meeting notes in our group chat right after this."' },
        { ai: "Perfect! Any final questions before we wrap up for today?", vi: 'Tuyệt vời! Còn câu hỏi cuối nào trước khi mình kết thúc buổi họp hôm nay không?', hint: 'Chốt và cảm ơn: "No questions from my side. Thanks everyone for a productive meeting!"' }
      ]
    }
  },
  'comm-37': {
    extraVocab: [
      { word: 'itinerary', ipa: '/aɪˈtɪnərəri/', meaning: 'lịch trình du lịch' },
      { word: 'hidden gem', ipa: '/ˌhɪdn ˈdʒem/', meaning: 'địa điểm đẹp ít người biết' },
      { word: 'souvenir', ipa: '/ˌsuːvəˈnɪə(r)/', meaning: 'quà lưu niệm' },
      { word: 'hospitality', ipa: '/ˌhɒspɪˈtæləti/', meaning: 'sự hiếu khách' },
      { word: 'bucket list', ipa: '/ˈbʌkɪt lɪst/', meaning: 'danh sách những nơi/việc muốn làm trong đời' },
      { word: 'street food', ipa: '/striːt fuːd/', meaning: 'ẩm thực đường phố' }
    ],
    extraPatterns: [
      { en: 'If you love street food, I can show you a hidden gem nearby!', vi: 'Nếu bạn thích ẩm thực đường phố, mình chỉ cho một quán ngon ít người biết gần đây!', note: 'Cụm "hidden gem" cực kỳ hấp dẫn khi trò chuyện với du khách.' },
      { en: 'Vietnam has been on my bucket list for years!', vi: 'Việt Nam đã nằm trong danh sách nhất định phải đi của mình nhiều năm rồi!', note: 'Câu nói tạo thiện cảm mạnh khi trò chuyện về du lịch.' },
      { en: 'Thanks for the amazing hospitality — I hope to visit again soon!', vi: 'Cảm ơn sự hiếu khách tuyệt vời — hy vọng mình sớm quay lại!', note: 'Câu kết rất lịch sự khi chia tay bạn bè quốc tế.' }
    ],
    extraDialogue: [
      { speaker: 'A', en: "Of course! Here's my handle — I'll also DM you a list of hidden gems for your itinerary.", vi: 'Tất nhiên rồi! Đây là nick mình — mình cũng sẽ nhắn thêm danh sách mấy quán ngon ít người biết cho lịch trình của bạn.' },
      { speaker: 'B', en: 'Thank you so much for your hospitality! Safe travels and see you online!', vi: 'Cảm ơn sự hiếu khách của bạn nhiều lắm! Thượng lộ bình an và hẹn gặp trên mạng nhé!' }
    ],
    aiScenario: {
      role: 'Du khách quốc tế thân thiện bạn vừa làm quen tại phố cổ / quán cà phê',
      turns: [
        { ai: "Hi! Excuse me, is this seat taken? I'm visiting Vietnam for the first time — I'm Emma from Australia!", vi: 'Chào bạn! Xin lỗi, chỗ này có ai ngồi chưa? Mình lần đầu đến Việt Nam — mình là Emma từ Úc!', hint: 'Chào đón thân thiện: "Not at all, please sit! Welcome to Vietnam! How long are you staying?"' },
        { ai: "I'm here for two weeks! So far I love the people and the hospitality. What's a must-try local dish or hidden gem here?", vi: 'Mình ở đây 2 tuần! Tới giờ mình mê con người và sự hiếu khách ở đây lắm. Món nào nhất định phải thử hay chỗ nào hay ho bạn gợi ý đi?', hint: 'Gợi ý món ăn/địa điểm: "Pho, Banh Mi, and egg coffee are must-try local specialties! Also check out..."' },
        { ai: "Ooh, adding those to my itinerary right now! Have you traveled anywhere abroad, or what's on your bucket list?", vi: 'Ồ, mình ghi ngay vào lịch trình! Bạn đã đi du lịch nước ngoài chưa, hay nơi nào nằm trong danh sách mơ ước của bạn?', hint: 'Chia sẻ địa điểm yêu thích: "I\'d love to visit Japan / Australia — it\'s on my bucket list!"' },
        { ai: "If you ever visit Australia, let me know! It was so great meeting you — can we keep in touch on Instagram?", vi: 'Nếu có dịp sang Úc nhớ nhắn mình nhé! Gặp bạn vui quá — tụi mình kết bạn Instagram giữ liên lạc nhé?', hint: 'Đồng ý và chúc chuyến đi vui: "Sure, let\'s keep in touch! Safe travels and enjoy the rest of your trip!"' }
      ]
    }
  }
};
