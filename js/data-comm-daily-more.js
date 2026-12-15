export const COMM_DAILY_MORE = [
  {
    id: 'comm-38',
    category: 'daily',
    icon: '🛒',
    title: 'Đi siêu thị & Hỏi tìm quầy hàng, thanh toán',
    subtitle: 'Tự tin tìm đúng quầy đồ, hỏi giá khuyến mãi và thanh toán nhanh gọn ở siêu thị',
    vocab: [
      { word: 'aisle', ipa: '/aɪl/', meaning: 'lối đi giữa các kệ hàng trong siêu thị' },
      { word: 'shopping cart / trolley', ipa: '/ˈʃɒpɪŋ kɑːt/', meaning: 'xe đẩy hàng' },
      { word: 'shopping basket', ipa: '/ˈʃɒpɪŋ ˈbɑːskɪt/', meaning: 'giỏ xách đi siêu thị' },
      { word: 'dairy section', ipa: '/ˈdeəri ˈsekʃn/', meaning: 'quầy sữa và chế phẩm từ sữa' },
      { word: 'fresh produce', ipa: '/freʃ ˈprɒdjuːs/', meaning: 'rau củ quả tươi sống' },
      { word: 'on sale', ipa: '/ɒn seɪl/', meaning: 'đang giảm giá' },
      { word: 'expiry date', ipa: '/ɪkˈspaɪəri deɪt/', meaning: 'hạn sử dụng' },
      { word: 'out of stock', ipa: '/aʊt əv stɒk/', meaning: 'hết hàng' },
      { word: 'checkout', ipa: '/ˈtʃekaʊt/', meaning: 'quầy thanh toán' },
      { word: 'self-checkout', ipa: '/ˌself ˈtʃekaʊt/', meaning: 'quầy tự thanh toán' },
      { word: 'reusable bag', ipa: '/ˌriːˈjuːzəbl bæɡ/', meaning: 'túi tái sử dụng (túi vải/môi trường)' },
      { word: 'receipt', ipa: '/rɪˈsiːt/', meaning: 'hóa đơn mua hàng' }
    ],
    patterns: [
      { en: 'Excuse me, which aisle is the [pasta / milk] in?', vi: 'Xin lỗi, cho mình hỏi [mì Ý / sữa] ở lối/quầy số mấy vậy ạ?', note: 'Câu hỏi tìm đồ cực chuẩn và tự nhiên trong siêu thị.' },
      { en: 'Do you know where I can find [fresh herbs]?', vi: 'Bạn có biết mình có thể tìm [rau thơm tươi] ở đâu không?', note: 'Dùng khi không rõ món đồ thuộc khu vực nào.' },
      { en: 'Is this item on sale today?', vi: 'Món này hôm nay có đang giảm giá không ạ?', note: 'Hỏi nhanh khi thấy bảng giá không rõ hoặc có chương trình khuyến mãi.' },
      { en: 'Do you have any more of this in the back?', vi: 'Trong kho còn thêm loại này không ạ?', note: 'Dùng khi kệ hàng trống và muốn nhờ nhân viên kiểm tra kho.' },
      { en: 'Could I have a bag, please?', vi: 'Cho mình xin một cái túi nhé?', note: 'Nhiều siêu thị tính phí túi, nên hỏi trước sẽ rất lịch sự.' },
      { en: "No bag for me, thanks. I brought my own.", vi: 'Mình không cần túi đâu, cảm ơn nhé. Mình có mang túi riêng rồi.', note: 'Câu cực phổ biến khi đi siêu thị bảo vệ môi trường.' },
      { en: 'Can I pay by contactless card or Apple Pay?', vi: 'Mình thanh toán bằng thẻ chạm hoặc Apple Pay được không?', note: 'Tiện khi thanh toán không dùng tiền mặt ở nước ngoài.' },
      { en: 'Could I get the receipt, please?', vi: 'Cho mình xin hóa đơn nhé?', note: 'Cần giữ hóa đơn nếu sau này muốn kiểm tra hoặc đổi trả.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Excuse me, could you tell me which aisle the fresh milk is in?', vi: 'Xin lỗi, bạn cho mình hỏi sữa tươi nằm ở quầy nào vậy ạ?' },
      { speaker: 'B', en: 'Sure! Head to the back of the store — the dairy section is in aisle 7.', vi: 'Vâng ạ! Bạn đi thẳng về phía cuối siêu thị — quầy sữa ở lối số 7 nhé.' },
      { speaker: 'A', en: 'Thank you so much! Oh, and are the strawberries on sale today?', vi: 'Cảm ơn bạn nhiều! À, dâu tây hôm nay có đang giảm giá không ạ?' },
      { speaker: 'B', en: 'Yes, they are buy one get one half price right now.', vi: 'Có ạ, hiện đang có ưu đãi mua một hộp, hộp thứ hai giảm nửa giá.' },
      { speaker: 'A', en: "Awesome, I'll grab two packs. Where is the checkout?", vi: 'Tuyệt quá, mình lấy hai hộp luôn. Quầy thanh toán ở đâu vậy ạ?' },
      { speaker: 'B', en: 'Right near the front entrance. We also have self-checkout lanes open.', vi: 'Ngay gần cửa ra vào phía trước ạ. Tụi mình cũng đang mở các quầy tự thanh toán.' }
    ],
    quiz: [
      { q: 'Từ "aisle" trong siêu thị có nghĩa là gì?', options: ['Quầy gửi đồ', 'Lối đi giữa các dãy kệ hàng', 'Xe đẩy hàng'], answer: 1, explain: '"Aisle" (/aɪl/, âm "s" câm) là lối đi giữa các kệ hàng trong siêu thị.' },
      { q: 'Khi nhân viên hỏi "Would you like a bag?" và bạn đã mang túi riêng, bạn đáp:', options: ['No thanks, I brought my own.', 'Give me five bags.', 'I am out of stock.'], answer: 0, explain: '"I brought my own" = Mình có mang túi riêng theo rồi, ngắn gọn và tự nhiên.' },
      { q: 'Trước khi mua sữa, bạn muốn kiểm tra hạn sử dụng. Từ tiếng Anh là gì?', options: ['receipt', 'checkout', 'expiry date'], answer: 2, explain: '"Expiry date" (hoặc "expiration date" ở Mỹ) nghĩa là ngày hết hạn sử dụng.' }
    ],
    aiScenario: {
      role: 'Nhân viên siêu thị thân thiện tại quầy hàng & quầy thu ngân (Supermarket Staff)',
      turns: [
        { ai: 'Hi there! Welcome to FreshMart. Are you looking for anything specific today?', vi: 'Chào bạn! Chào mừng đến FreshMart. Hôm nay bạn đang tìm món gì cụ thể không?', hint: 'Hỏi tìm một quầy hàng, ví dụ: "Excuse me, which aisle is the milk / pasta in?"' },
        { ai: "That's right down aisle 4 on your left. Anything else you need help finding?", vi: 'Món đó ở ngay lối số 4 bên tay trái ạ. Bạn có cần tìm thêm gì nữa không?', hint: 'Hỏi thêm xem một món đồ có đang giảm giá không: "Are the apples on sale today?"' },
        { ai: 'Ready to check out? Your total comes to $18.50. Would you like a bag?', vi: 'Bạn thanh toán luôn nhé? Tổng của bạn là 18,50 đô. Bạn có cần túi không?', hint: 'Trả lời có cần túi không: "No thanks, I brought my own reusable bag." hoặc "Yes, one bag please."' },
        { ai: 'Great! How would you like to pay — cash or card? And do you need the receipt?', vi: 'Tuyệt! Bạn muốn trả tiền mặt hay thẻ? Và bạn có cần lấy hóa đơn không?', hint: 'Chọn cách thanh toán và trả lời về hóa đơn: "By card, please. Yes, could I get the receipt?"' }
      ]
    }
  },
  {
    id: 'comm-39',
    category: 'daily',
    icon: '🏠',
    title: 'Thuê nhà / Tìm phòng trọ & Hỏi tiện ích cơ bản',
    subtitle: 'Hỏi giá thuê, tiền cọc, nội thất và các chi phí điện nước khi đi xem phòng',
    vocab: [
      { word: 'landlord', ipa: '/ˈlændlɔːd/', meaning: 'chủ nhà cho thuê' },
      { word: 'tenant', ipa: '/ˈtenənt/', meaning: 'người thuê nhà' },
      { word: 'monthly rent', ipa: '/ˈmʌnθli rent/', meaning: 'tiền thuê nhà hàng tháng' },
      { word: 'security deposit', ipa: '/sɪˈkjʊərəti dɪˈpɒzɪt/', meaning: 'tiền đặt cọc' },
      { word: 'utilities', ipa: '/juːˈtɪlətiz/', meaning: 'tiền điện, nước, gas, internet' },
      { word: 'furnished', ipa: '/ˈfɜːnɪʃt/', meaning: 'đã có sẵn nội thất' },
      { word: 'lease / contract', ipa: '/liːs/', meaning: 'hợp đồng thuê nhà' },
      { word: 'move-in date', ipa: '/muːv ɪn deɪt/', meaning: 'ngày dọn vào ở' },
      { word: 'air conditioning', ipa: '/eə kənˈdɪʃənɪŋ/', meaning: 'máy lạnh / điều hòa' },
      { word: 'washing machine', ipa: '/ˈwɒʃɪŋ məˈʃiːn/', meaning: 'máy giặt' },
      { word: 'balcony', ipa: '/ˈbælkəni/', meaning: 'ban công' },
      { word: 'neighborhood', ipa: '/ˈneɪbəhʊd/', meaning: 'khu vực xung quanh / khu dân cư' }
    ],
    patterns: [
      { en: 'Is the apartment still available for rent?', vi: 'Căn hộ này hiện vẫn còn cho thuê chứ ạ?', note: 'Câu mở đầu chuẩn khi nhắn tin hoặc gọi điện hỏi thuê phòng.' },
      { en: 'Can I schedule a viewing this weekend?', vi: 'Mình có thể hẹn lịch xem phòng vào cuối tuần này không?', note: '"Viewing" là buổi đi xem nhà/phòng trực tiếp.' },
      { en: 'Are utilities included in the monthly rent?', vi: 'Tiền thuê hàng tháng đã bao gồm điện nước chưa ạ?', note: 'Câu hỏi cực kỳ quan trọng để tránh phát sinh chi phí ẩn.' },
      { en: 'How much is the security deposit?', vi: 'Tiền đặt cọc là bao nhiêu vậy ạ?', note: 'Thường sẽ bằng 1 hoặc 2 tháng tiền nhà.' },
      { en: 'Is the room fully furnished?', vi: 'Phòng có đầy đủ nội thất sẵn không ạ?', note: 'Có thể hỏi thêm: "Does it come with a fridge and a washing machine?"' },
      { en: 'What is the minimum lease term?', vi: 'Thời hạn hợp đồng thuê tối thiểu là bao lâu ạ?', note: 'Ví dụ: 6 tháng (6 months) hay 1 năm (1 year).' },
      { en: 'Is the neighborhood quiet and safe at night?', vi: 'Khu vực xung quanh buổi tối có yên tĩnh và an toàn không ạ?', note: 'Hỏi về an ninh và môi trường sống xung quanh.' },
      { en: 'Are pets or guests allowed here?', vi: 'Ở đây có cho phép nuôi thú cưng hoặc đón khách tới chơi không ạ?', note: 'Nên hỏi rõ nội quy nhà trọ/chung cư trước khi ký hợp đồng.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hi! Thanks for showing me the studio. How much is the monthly rent?', vi: 'Chào anh/chị! Cảm ơn đã cho mình xem phòng studio. Tiền thuê hàng tháng là bao nhiêu ạ?' },
      { speaker: 'B', en: "It's $450 a month, and the security deposit is one month's rent.", vi: 'Giá là 450 đô một tháng, và tiền cọc là một tháng tiền nhà ạ.' },
      { speaker: 'A', en: 'Got it. Are utilities like electricity, water, and Wi-Fi included?', vi: 'Mình hiểu rồi. Các phí tiện ích như điện, nước, Wi-Fi đã bao gồm chưa ạ?' },
      { speaker: 'B', en: 'Wi-Fi and water are included, but you pay for electricity based on usage.', vi: 'Wi-Fi và nước đã bao gồm rồi, còn tiền điện thì bạn trả theo mức sử dụng nhé.' },
      { speaker: 'A', en: 'That sounds fair. Is the apartment fully furnished with a washing machine?', vi: 'Nghe hợp lý đấy ạ. Phòng đã có đủ nội thất và máy giặt chưa?' },
      { speaker: 'B', en: 'Yes, it has a bed, desk, fridge, air conditioning, and a private washing machine on the balcony.', vi: 'Đầy đủ hết nhé, có giường, bàn, tủ lạnh, máy lạnh và máy giặt riêng ngoài ban công.' }
    ],
    quiz: [
      { q: 'Từ "utilities" khi thuê nhà dùng để chỉ khoản nào?', options: ['Tiền đặt cọc', 'Các dịch vụ tiện ích như điện, nước, gas, internet', 'Đồ nội thất gỗ'], answer: 1, explain: '"Utilities" chỉ các dịch vụ thiết yếu hàng tháng như điện, nước, internet.' },
      { q: 'Muốn hỏi căn phòng có sẵn nội thất chưa, bạn hỏi câu nào?', options: ['Is the room fully furnished?', 'Is the room landlord?', 'Is the room expired?'], answer: 0, explain: '"Furnished" = có sẵn nội thất; "unfurnished" = nhà trống chưa có nội thất.' },
      { q: 'Tiền đặt cọc khi thuê nhà trong tiếng Anh gọi là:', options: ['monthly rent', 'security deposit', 'move-in date'], answer: 1, explain: '"Security deposit" là khoản tiền cọc giữ nhà và đảm bảo tài sản.' }
    ],
    aiScenario: {
      role: 'Chủ nhà cho thuê căn hộ studio (Friendly Landlord)',
      turns: [
        { ai: 'Welcome! Come on in and take a look around the studio. What do you think so far?', vi: 'Chào bạn! Mời bạn vào xem quanh phòng studio nhé. Bạn thấy căn phòng thế nào?', hint: 'Khen phòng sáng/gọn rồi hỏi giá thuê hàng tháng: "It looks bright! How much is the monthly rent?"' },
        { ai: "It's $500 per month with a one-month security deposit. Do you have any questions about bills?", vi: 'Giá là 500 đô một tháng và cọc một tháng tiền nhà. Bạn có câu hỏi gì về hóa đơn chi phí không?', hint: 'Hỏi xem điện, nước, Wi-Fi đã bao gồm chưa: "Are utilities and Wi-Fi included in the rent?"' },
        { ai: 'Water and Wi-Fi are free, and electricity is billed separately. When would you like to move in?', vi: 'Nước và Wi-Fi miễn phí, điện tính riêng. Khi nào bạn muốn dọn vào ở?', hint: 'Nói thời gian dự kiến dọn vào và hỏi thời hạn hợp đồng: "Early next month. What is the minimum lease term?"' },
        { ai: 'The minimum lease is six months. Would you like to check the balcony or look at the contract?', vi: 'Hợp đồng tối thiểu là 6 tháng. Bạn muốn xem ban công hay xem qua hợp đồng không?', hint: 'Trả lời tự nhiên: "I would love to check the balcony and look at the contract, please."' }
      ]
    }
  },
  {
    id: 'comm-40',
    category: 'daily',
    icon: '💊',
    title: 'Ra hiệu thuốc mua thuốc & Hỏi liều dùng',
    subtitle: 'Mô tả triệu chứng cơ bản, mua thuốc không kê đơn và hỏi rõ cách uống an toàn',
    vocab: [
      { word: 'pharmacy / chemist', ipa: '/ˈfɑːməsi/', meaning: 'hiệu thuốc, nhà thuốc' },
      { word: 'pharmacist', ipa: '/ˈfɑːməsɪst/', meaning: 'dược sĩ' },
      { word: 'symptom', ipa: '/ˈsɪmptəm/', meaning: 'triệu chứng' },
      { word: 'sore throat', ipa: '/sɔː θrəʊt/', meaning: 'đau rát họng' },
      { word: 'runny nose', ipa: '/ˈrʌni nəʊz/', meaning: 'sổ mũi' },
      { word: 'fever', ipa: '/ˈfiːvə(r)/', meaning: 'cơn sốt' },
      { word: 'painkiller', ipa: '/ˈpeɪnkɪlə(r)/', meaning: 'thuốc giảm đau' },
      { word: 'prescription', ipa: '/prɪˈskrɪpʃn/', meaning: 'đơn thuốc của bác sĩ' },
      { word: 'over-the-counter', ipa: '/ˌəʊvə ðə ˈkaʊntə(r)/', meaning: 'thuốc mua không cần đơn' },
      { word: 'dosage', ipa: '/ˈdəʊsɪdʒ/', meaning: 'liều lượng uống thuốc' },
      { word: 'side effect', ipa: '/saɪd ɪˈfekt/', meaning: 'tác dụng phụ' },
      { word: 'drowsy', ipa: '/ˈdraʊzi/', meaning: 'buồn ngủ (do thuốc)' }
    ],
    patterns: [
      { en: "Hi, I have a [sore throat / bad headache]. What do you recommend?", vi: 'Chào bạn, mình bị [đau họng / đau đầu nặng]. Bạn khuyên dùng thuốc gì ạ?', note: 'Nêu rõ triệu chứng để dược sĩ tư vấn đúng loại thuốc.' },
      { en: 'Do you have anything over-the-counter for a cold?', vi: 'Ở đây có thuốc cảm nào mua không cần đơn bác sĩ không ạ?', note: '"Over-the-counter (OTC)" là thuốc thông dụng bán tự do.' },
      { en: 'How many tablets should I take a day?', vi: 'Mình nên uống bao nhiêu viên mỗi ngày ạ?', note: 'Luôn hỏi rõ số viên và số lần uống mỗi ngày.' },
      { en: 'Should I take this before or after meals?', vi: 'Thuốc này uống trước hay sau bữa ăn vậy ạ?', note: 'Nhiều thuốc giảm đau/kháng viêm cần uống sau khi ăn no.' },
      { en: 'Will this medicine make me drowsy?', vi: 'Thuốc này uống vào có gây buồn ngủ không ạ?', note: 'Rất cần thiết nếu bạn phải lái xe hoặc đi làm ngay sau đó.' },
      { en: 'Are there any side effects I should know about?', vi: 'Thuốc này có tác dụng phụ nào mình cần lưu ý không ạ?', note: 'Câu hỏi an toàn và lịch sự khi mua thuốc lạ.' },
      { en: "I'm allergic to [penicillin / aspirin].", vi: 'Mình bị dị ứng với [penicillin / aspirin].', note: 'Luôn báo trước với dược sĩ nếu bạn có tiền sử dị ứng thuốc.' },
      { en: 'Do I need a prescription for this?', vi: 'Thuốc này có cần đơn bác sĩ không ạ?', note: 'Hữu ích khi mua kháng sinh hoặc thuốc đặc trị ở nước ngoài.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Hello! I've had a sore throat and a runny nose since yesterday. What do you recommend?", vi: 'Chào bạn! Từ hôm qua mình bị đau họng và sổ mũi. Bạn khuyên dùng thuốc gì ạ?' },
      { speaker: 'B', en: 'Do you have a fever or any drug allergies?', vi: 'Bạn có bị sốt hay dị ứng với loại thuốc nào không?' },
      { speaker: 'A', en: 'No fever and no allergies. I just need something over-the-counter.', vi: 'Mình không sốt và không dị ứng gì cả. Mình chỉ cần thuốc không kê đơn thôi.' },
      { speaker: 'B', en: 'I recommend these cold tablets and some throat lozenges. Take two tablets every six hours.', vi: 'Mình gợi ý vỉ thuốc cảm này và kẹo ngậm đau họng nhé. Bạn uống 2 viên mỗi 6 tiếng.' },
      { speaker: 'A', en: 'Should I take them after meals? And will they make me drowsy?', vi: 'Mình uống sau bữa ăn hả bạn? Và thuốc có gây buồn ngủ không?' },
      { speaker: 'B', en: "Yes, take them after food. This is the non-drowsy formula, so it's safe for daytime.", vi: 'Đúng rồi, uống sau khi ăn nhé. Đây là loại không gây buồn ngủ nên dùng ban ngày rất an toàn.' }
    ],
    quiz: [
      { q: 'Thuốc mua thông thường không cần đơn bác sĩ gọi là gì?', options: ['prescription', 'over-the-counter', 'side effect'], answer: 1, explain: '"Over-the-counter" (viết tắt OTC) nghĩa là thuốc bán không cần kê đơn.' },
      { q: 'Bạn phải lái xe nên muốn hỏi thuốc có gây buồn ngủ không, bạn hỏi:', options: ['Will this make me drowsy?', 'Will this make me hungry?', 'Will this make me taller?'], answer: 0, explain: '"Drowsy" = buồn ngủ, lơ mơ (tác dụng phụ phổ biến của thuốc cảm/dị ứng).' },
      { q: 'Muốn hỏi thuốc nên uống trước hay sau bữa ăn, bạn nói:', options: ['Can I eat the box?', 'Should I take this before or after meals?', 'How much is the dinner?'], answer: 1, explain: '"Take medicine before/after meals" là cách diễn đạt chuẩn cho uống thuốc trước/sau ăn.' }
    ],
    aiScenario: {
      role: 'Dược sĩ tận tâm tại hiệu thuốc (Helpful Pharmacist)',
      turns: [
        { ai: 'Hello! Welcome to City Pharmacy. How can I help you today?', vi: 'Chào bạn! Chào mừng đến nhà thuốc City. Hôm nay mình có thể giúp gì cho bạn?', hint: 'Nói triệu chứng bạn đang gặp (đau đầu, đau họng, cảm nhẹ): "Hi, I have a headache and a runny nose. What do you recommend?"' },
        { ai: 'I see. Do you have a fever or any allergies to medication?', vi: 'Mình hiểu rồi. Bạn có bị sốt hay dị ứng với thuốc nào không?', hint: 'Trả lời có/không sốt và dị ứng: "No fever, and I am not allergic to any medicine."' },
        { ai: 'Okay, this over-the-counter cold medicine works really well. Would you like to know the dosage?', vi: 'Được rồi, thuốc cảm không kê đơn này rất hiệu quả. Bạn có muốn nghe hướng dẫn liều dùng không?', hint: 'Hỏi liều dùng và uống trước/sau ăn: "Yes please. How many tablets should I take, and before or after meals?"' },
        { ai: 'Take one tablet twice a day after meals. Do you need a non-drowsy version for work?', vi: 'Uống 1 viên, ngày 2 lần sau bữa ăn nhé. Bạn có cần loại không gây buồn ngủ để đi làm không?', hint: 'Trả lời xác nhận: "Yes, please! A non-drowsy one would be great. Thank you!"' }
      ]
    }
  },
  {
    id: 'comm-41',
    category: 'daily',
    icon: '🏦',
    title: 'Giao dịch ngân hàng & Đổi tiền, rút tiền ATM',
    subtitle: 'Đổi ngoại tệ, hỏi tỷ giá, mở tài khoản hoặc xử lý khi thẻ gặp trục trặc ở cây ATM',
    vocab: [
      { word: 'exchange rate', ipa: '/ɪksˈtʃeɪndʒ reɪt/', meaning: 'tỷ giá hối đoái' },
      { word: 'foreign currency', ipa: '/ˈfɒrən ˈkʌrənsi/', meaning: 'ngoại tệ' },
      { word: 'commission fee', ipa: '/kəˈmɪʃn fiː/', meaning: 'phí giao dịch / phí hoa hồng' },
      { word: 'withdraw cash', ipa: '/wɪðˈdrɔː kæʃ/', meaning: 'rút tiền mặt' },
      { word: 'deposit money', ipa: '/dɪˈpɒzɪt ˈmʌni/', meaning: 'nộp / gửi tiền vào tài khoản' },
      { word: 'bank account', ipa: '/bæŋk əˈkaʊnt/', meaning: 'tài khoản ngân hàng' },
      { word: 'debit card', ipa: '/ˈdebɪt kɑːd/', meaning: 'thẻ ghi nợ (thẻ ATM)' },
      { word: 'PIN number', ipa: '/pɪn ˈnʌmbə(r)/', meaning: 'mã PIN thẻ ngân hàng' },
      { word: 'small bills', ipa: '/smɔːl bɪlz/', meaning: 'tiền mệnh giá nhỏ (tiền lẻ)' },
      { word: 'balance', ipa: '/ˈbæləns/', meaning: 'số dư tài khoản' },
      { word: 'transfer money', ipa: '/trænsˈfɜː ˈmʌni/', meaning: 'chuyển khoản' },
      { word: 'ID / passport', ipa: '/ˌaɪˈdiː/', meaning: 'giấy tờ tùy thân / hộ chiếu' }
    ],
    patterns: [
      { en: "Hi, I'd like to exchange some US dollars into Vietnamese dong.", vi: 'Chào bạn, mình muốn đổi một ít đô la Mỹ sang tiền Việt Nam.', note: 'Cấu trúc: exchange [tiền cũ] into [tiền mới].' },
      { en: "What is today's exchange rate?", vi: 'Tỷ giá hôm nay là bao nhiêu vậy ạ?', note: 'Luôn hỏi tỷ giá trước khi quyết định đổi tiền.' },
      { en: 'Is there any commission fee for exchanging money?', vi: 'Đổi tiền ở đây có tính phí giao dịch không ạ?', note: 'Nhiều quầy đổi tiền có tỷ giá đẹp nhưng thu thêm phí hoa hồng.' },
      { en: 'Could I have some small bills, please?', vi: 'Cho mình xin thêm ít tiền mệnh giá nhỏ nhé?', note: 'Rất hữu ích để trả taxi, mua đồ ăn đường phố.' },
      { en: 'Where is the nearest ATM?', vi: 'Cây ATM gần nhất ở đâu vậy ạ?', note: 'Câu hỏi nhanh khi cần rút tiền mặt gấp.' },
      { en: 'My card got declined at the ATM. Could you check why?', vi: 'Thẻ của mình bị từ chối ở cây ATM. Bạn kiểm tra giúp lý do được không?', note: '"Declined" nghĩa là giao dịch bị từ chối.' },
      { en: "I'd like to open a savings account, please.", vi: 'Mình muốn mở một tài khoản tiết kiệm ạ.', note: 'Có thể thay bằng "checking account" (tài khoản thanh toán).' },
      { en: 'What documents do I need to bring?', vi: 'Mình cần mang theo những giấy tờ nào vậy ạ?', note: 'Thường ngân hàng yêu cầu hộ chiếu (passport) hoặc CCCD.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Good morning! I'd like to exchange $200 into local currency, please.", vi: 'Chào buổi sáng! Mình muốn đổi 200 đô la sang tiền địa phương ạ.' },
      { speaker: 'B', en: "Sure! May I see your passport first? Today's exchange rate is 25,000 dong per dollar.", vi: 'Vâng ạ! Cho mình xem hộ chiếu trước nhé? Tỷ giá hôm nay là 25.000 đồng một đô.' },
      { speaker: 'A', en: 'Here is my passport. Do you charge any commission fee?', vi: 'Hộ chiếu của mình đây. Bên mình có thu phí giao dịch không ạ?' },
      { speaker: 'B', en: 'No, there is zero commission. How would you like your cash?', vi: 'Không ạ, miễn phí giao dịch hoàn toàn. Bạn muốn nhận tiền mệnh giá thế nào?' },
      { speaker: 'A', en: 'Mostly large notes, plus some small bills for taxis and coffee, please.', vi: 'Chủ yếu tờ lớn, thêm ít tiền lẻ để đi taxi và uống cà phê nhé.' },
      { speaker: 'B', en: 'No problem! Please count your money and sign this receipt.', vi: 'Không vấn đề gì! Bạn vui lòng đếm lại tiền và ký vào biên lai này nhé.' }
    ],
    quiz: [
      { q: 'Khi muốn rút tiền mặt tại ngân hàng hoặc ATM, động từ tiếng Anh chuẩn là:', options: ['withdraw cash', 'borrow cash', 'throw cash'], answer: 0, explain: '"Withdraw cash" = rút tiền mặt; ngược lại "deposit money" = nộp tiền vào.' },
      { q: 'Bạn muốn xin một ít tiền mệnh giá nhỏ để dễ tiêu, bạn nói:', options: ['Could I have some small bills, please?', 'Could I have a big balance?', 'Could I have a PIN number?'], answer: 0, explain: '"Small bills" (Mỹ) hoặc "small notes" (Anh) đều có nghĩa là tiền mệnh giá nhỏ.' },
      { q: 'Cụm "exchange rate" có nghĩa là gì?', options: ['Phí rút tiền', 'Tỷ giá hối đoái', 'Số dư tài khoản'], answer: 1, explain: '"Exchange rate" là tỷ giá quy đổi giữa hai loại tiền tệ.' }
    ],
    aiScenario: {
      role: 'Giao dịch viên ngân hàng chuyên nghiệp (Bank Teller)',
      turns: [
        { ai: 'Good morning! Welcome to Global Bank. How may I assist you today?', vi: 'Chào buổi sáng! Chào mừng đến Global Bank. Hôm nay mình có thể hỗ trợ gì cho bạn?', hint: 'Nói bạn muốn đổi tiền hoặc rút tiền: "Hi, I would like to exchange some US dollars into local currency."' },
        { ai: 'Certainly! How much would you like to exchange, and may I see your passport or ID?', vi: 'Chắc chắn rồi! Bạn muốn đổi bao nhiêu, và cho mình xem hộ chiếu hoặc CCCD nhé?', hint: 'Nêu số tiền và hỏi tỷ giá hôm nay: "I want to exchange 100 dollars. What is today\'s exchange rate?"' },
        { ai: 'Today the rate is very good and there is no commission fee. Would you prefer large notes or small bills?', vi: 'Tỷ giá hôm nay rất tốt và không tính phí giao dịch. Bạn thích tờ mệnh giá lớn hay tiền lẻ?', hint: 'Yêu cầu mix cả tờ lớn và tiền lẻ: "Could I have a mix of large notes and some small bills, please?"' },
        { ai: 'All done! Here is your cash and your passport back. Is there anything else I can help with today?', vi: 'Xong rồi ạ! Tiền và hộ chiếu của bạn đây. Bạn còn cần hỗ trợ thêm gì hôm nay không?', hint: 'Cảm ơn hoặc hỏi vị trí cây ATM gần nhất: "Thank you! Everything is great."' }
      ]
    }
  },
  {
    id: 'comm-42',
    category: 'daily',
    icon: '📱',
    title: 'Mua SIM điện thoại, hỏi Wi-Fi & Nạp data',
    subtitle: 'Chọn gói cước 4G/5G hợp lý, nhờ lắp SIM/eSIM và hỏi mật khẩu Wi-Fi cực nhanh gọn',
    vocab: [
      { word: 'prepaid SIM', ipa: '/ˌpriːˈpeɪd sɪm/', meaning: 'SIM trả trước' },
      { word: 'eSIM', ipa: '/ˈiː sɪm/', meaning: 'SIM điện tử tích hợp trên máy' },
      { word: 'data plan', ipa: '/ˈdeɪtə plæn/', meaning: 'gói cước dữ liệu mạng' },
      { word: 'unlimited data', ipa: '/ʌnˈlɪmɪtɪd ˈdeɪtə/', meaning: 'data không giới hạn' },
      { word: 'top up', ipa: '/tɒp ʌp/', meaning: 'nạp thêm tiền / nạp thêm data' },
      { word: 'coverage', ipa: '/ˈkʌvərɪdʒ/', meaning: 'độ phủ sóng' },
      { word: 'signal', ipa: '/ˈsɪɡnəl/', meaning: 'tín hiệu sóng điện thoại' },
      { word: 'Wi-Fi password', ipa: '/ˈwaɪ faɪ ˈpɑːswɜːd/', meaning: 'mật khẩu Wi-Fi' },
      { word: 'hotspot', ipa: '/ˈhɒtspɒt/', meaning: 'điểm phát sóng Wi-Fi từ điện thoại' },
      { word: 'activate', ipa: '/ˈæktɪveɪt/', meaning: 'kích hoạt (SIM/gói cước)' },
      { word: 'roaming', ipa: '/ˈrəʊmɪŋ/', meaning: 'chuyển vùng quốc tế' },
      { word: 'valid for', ipa: '/ˈvælɪd fɔː(r)/', meaning: 'có hiệu lực trong (bao nhiêu ngày)' }
    ],
    patterns: [
      { en: "Hi, I'm looking for a prepaid SIM card with good data.", vi: 'Chào bạn, mình đang tìm mua một SIM trả trước có gói data tốt.', note: 'Câu mở đầu chuẩn khi ghé quầy SIM ở sân bay hoặc cửa hàng viễn thông.' },
      { en: 'Does my phone support your eSIM?', vi: 'Điện thoại của mình có dùng được eSIM bên bạn không?', note: 'Tiện khi không muốn tháo lắp SIM vật lý.' },
      { en: 'How many gigabytes of data are included?', vi: 'Gói này bao gồm bao nhiêu GB data vậy ạ?', note: 'Hỏi rõ dung lượng để chọn gói phù hợp nhu cầu.' },
      { en: 'How long is this plan valid for?', vi: 'Gói cước này có hạn dùng trong bao lâu ạ?', note: 'Ví dụ: 7 days, 15 days, hoặc 30 days.' },
      { en: 'Could you help me install and activate the SIM?', vi: 'Bạn giúp mình lắp và kích hoạt SIM được không?', note: 'Nhờ nhân viên test sóng 4G/5G chạy ổn ngay tại quầy.' },
      { en: 'How can I top up if I run out of data?', vi: 'Nếu dùng hết data thì mình nạp thêm bằng cách nào ạ?', note: '"Run out of data" = dùng hết dung lượng mạng.' },
      { en: "Excuse me, what's the Wi-Fi password here?", vi: 'Xin lỗi, mật khẩu Wi-Fi ở đây là gì vậy ạ?', note: 'Câu dùng hàng ngày ở quán cà phê, khách sạn, sân bay.' },
      { en: "Sorry, the Wi-Fi isn't connecting. Could you check the password?", vi: 'Xin lỗi, Wi-Fi không kết nối được. Bạn kiểm tra giúp mình mật khẩu nhé?', note: 'Hỏi lại lịch sự khi nhập mật khẩu không vào mạng được.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Hi! I'm staying here for two weeks and I need a prepaid SIM card with data.", vi: 'Chào bạn! Mình ở đây hai tuần và cần mua một SIM trả trước có data.' },
      { speaker: 'B', en: 'Welcome! We have a 15-day tourist plan with 5GB per day for $12.', vi: 'Chào mừng bạn! Bên mình có gói du lịch 15 ngày, 5GB mỗi ngày giá 12 đô.' },
      { speaker: 'A', en: 'That sounds great! Does it work with an eSIM, or is it a physical SIM?', vi: 'Nghe ổn quá! Gói này dùng được eSIM hay là SIM vật lý vậy ạ?' },
      { speaker: 'B', en: 'We have both! If your phone supports eSIM, you can just scan this QR code.', vi: 'Bên mình có cả hai! Nếu máy bạn hỗ trợ eSIM thì chỉ cần quét mã QR này thôi.' },
      { speaker: 'A', en: 'Awesome. Could you help me activate it and check the signal?', vi: 'Tuyệt quá. Bạn giúp mình kích hoạt và kiểm tra sóng luôn nhé?' },
      { speaker: 'B', en: "Of course! Give me one minute — and you're all set with 5G coverage.", vi: 'Tất nhiên rồi! Đợi mình một phút — xong rồi, máy bạn đã có sóng 5G căng đét nhé.' }
    ],
    quiz: [
      { q: 'Cụm động từ "top up" khi dùng điện thoại có nghĩa là gì?', options: ['Tắt nguồn điện thoại', 'Nạp thêm tiền hoặc dung lượng data', 'Đổi mật khẩu Wi-Fi'], answer: 1, explain: '"Top up" là cách nói rất phổ biến cho việc nạp thêm tiền/data cho SIM trả trước.' },
      { q: 'Muốn hỏi gói cước có thời hạn sử dụng bao lâu, bạn hỏi:', options: ['How long is this plan valid for?', 'How tall is this SIM?', 'How fast is the cashier?'], answer: 0, explain: '"Valid for + khoảng thời gian" = có hiệu lực trong bao lâu.' },
      { q: 'Khi vào quán cà phê và muốn hỏi mật khẩu Wi-Fi tự nhiên nhất, bạn nói:', options: ['Give me Wi-Fi now.', "Excuse me, what's the Wi-Fi password here?", 'Where is the roaming?'], answer: 1, explain: '"Excuse me, what\'s the Wi-Fi password here?" lịch sự và ngắn gọn.' }
    ],
    aiScenario: {
      role: 'Nhân viên quầy bán SIM & gói cước tại sân bay (Telecom Counter Staff)',
      turns: [
        { ai: 'Hello! Need a local SIM card or eSIM for your trip? How long are you staying?', vi: 'Chào bạn! Bạn cần mua SIM địa phương hay eSIM cho chuyến đi không? Bạn ở đây bao lâu?', hint: 'Nói số ngày bạn ở và nhu cầu data: "Hi! I\'m staying for 10 days and I need a prepaid SIM with good data."' },
        { ai: 'We have a 15-day plan with unlimited data for $15, or a 10GB plan for $9. Which one fits you better?', vi: 'Bên mình có gói 15 ngày không giới hạn data giá 15 đô, hoặc gói 10GB giá 9 đô. Bạn thấy gói nào hợp hơn?', hint: 'Chọn một gói và hỏi về eSIM hoặc độ phủ sóng: "I\'ll take the unlimited plan. Do you offer eSIM?"' },
        { ai: 'Yes, we do! Let me set it up for you. Would you also like to know how to top up later?', vi: 'Có luôn ạ! Để mình cài giúp bạn. Bạn có muốn biết cách nạp thêm sau này không?', hint: 'Nhờ kích hoạt và kiểm tra tín hiệu: "Yes, please help me activate it and check the signal."' },
        { ai: "All activated! Your 5G signal is live now. Let me know if you need anything else!", vi: 'Kích hoạt xong rồi nhé! Sóng 5G đã lên rồi. Cần gì thêm cứ bảo mình nha!', hint: 'Cảm ơn lịch sự: "Awesome, it works! Thank you so much for your help."' }
      ]
    }
  },
  {
    id: 'comm-43',
    category: 'daily',
    icon: '🎬',
    title: 'Rủ bạn đi xem phim, ăn uống & Bàn chọn địa điểm',
    subtitle: 'Rủ bạn đi chơi tự nhiên, chốt giờ giấc, chọn phim và quán ăn hợp gu cả nhóm',
    vocab: [
      { word: 'hang out', ipa: '/hæŋ aʊt/', meaning: 'đi chơi, tụ tập với bạn bè' },
      { word: 'grab a bite', ipa: '/ɡræb ə baɪt/', meaning: 'đi ăn nhẹ / đi ăn gì đó' },
      { word: 'be up for', ipa: '/biː ʌp fɔː(r)/', meaning: 'có hứng thú, sẵn sàng tham gia' },
      { word: 'movie theater / cinema', ipa: '/ˈmuːvi ˈθɪətə(r)/', meaning: 'rạp chiếu phim' },
      { word: 'showtime', ipa: '/ˈʃəʊtaɪm/', meaning: 'suất chiếu phim' },
      { word: 'book tickets', ipa: '/bʊk ˈtɪkɪts/', meaning: 'đặt vé trước' },
      { word: 'action / comedy', ipa: '/ˈækʃn/', meaning: 'phim hành động / phim hài' },
      { word: 'craving', ipa: '/ˈkreɪvɪŋ/', meaning: 'cơn thèm (một món ăn nào đó)' },
      { word: 'split the bill', ipa: '/splɪt ðə bɪl/', meaning: 'chia đều hóa đơn' },
      { word: 'sounds like a plan', ipa: '/saʊndz laɪk ə plæn/', meaning: 'nghe hợp lý đấy, chốt kèo luôn!' },
      { word: 'rain check', ipa: '/reɪn tʃek/', meaning: 'hẹn dịp khác (khi bận đột xuất)' },
      { word: 'meet up', ipa: '/miːt ʌp/', meaning: 'gặp mặt, hẹn gặp' }
    ],
    patterns: [
      { en: 'Are you free this Friday evening? Want to hang out?', vi: 'Tối thứ Sáu này bạn có rảnh không? Đi chơi nhé?', note: 'Cách rủ bạn cực tự nhiên và thoải mái.' },
      { en: 'Are you up for catching a movie tonight?', vi: 'Tối nay bạn có hứng đi xem phim không?', note: '"Catch a movie" là cách nói bản xứ rất phổ biến của "watch a movie at the cinema".' },
      { en: 'What kind of food are you craving?', vi: 'Bạn đang thèm ăn món gì nè?', note: 'Hỏi gu ăn uống tự nhiên hơn "What do you want to eat?"' },
      { en: 'Let’s grab a bite before the movie starts.', vi: 'Mình đi ăn chút gì đó trước khi phim chiếu nhé.', note: '"Grab a bite" mang sắc thái nhẹ nhàng, không quá cầu kỳ.' },
      { en: 'What showtime works best for you?', vi: 'Suất chiếu mấy giờ thì tiện nhất cho bạn?', note: 'Dùng "work best for you" để hỏi giờ phù hợp lịch của bạn bè.' },
      { en: 'I can book the tickets online right now.', vi: 'Để mình đặt vé online ngay bây giờ luôn nhé.', note: 'Chủ động nhận đặt vé để chốt kèo nhanh.' },
      { en: 'Sounds like a plan! Where should we meet up?', vi: 'Chốt kèo luôn! Tụi mình hẹn gặp ở đâu đây?', note: 'Câu chốt kèo cực kỳ bản xứ và hào hứng.' },
      { en: "Sorry, I'm tied up tonight. Can I take a rain check?", vi: 'Tiếc quá, tối nay mình bận rồi. Hẹn bạn dịp khác nhé?', note: 'Từ chối khéo léo nhưng vẫn thể hiện muốn đi lần sau.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Hey Minh! Are you free tomorrow night? Are you up for a movie?', vi: 'Ê Minh! Tối mai bạn rảnh không? Có hứng đi xem phim không?' },
      { speaker: 'B', en: "Yeah, I'd love to! What movie are you thinking of?", vi: 'Có chứ, thích quá! Bạn đang tính xem phim gì thế?' },
      { speaker: 'A', en: "There's a new sci-fi movie at 7:30 PM. Want to grab a bite beforehand?", vi: 'Có phim khoa học viễn tưởng mới chiếu lúc 7 rưỡi tối. Ăn gì đó trước khi xem không?' },
      { speaker: 'B', en: "Definitely! I'm craving Korean BBQ or ramen. How about the ramen place near the mall?", vi: 'Chắc chắn rồi! Mình đang thèm nướng Hàn Quốc hoặc mì ramen. Quán ramen gần trung tâm thương mại thì sao?' },
      { speaker: 'A', en: "Sounds like a plan! I'll book two good seats in the middle row right now.", vi: 'Chốt kèo luôn! Để mình đặt ngay hai ghế đẹp ở hàng giữa nhé.' },
      { speaker: 'B', en: "Awesome, thanks! Let's meet up at 6:00 PM outside the ramen shop.", vi: 'Tuyệt vời, cảm ơn nhé! Tụi mình gặp nhau lúc 6 giờ tối trước cửa quán ramen nha.' }
    ],
    quiz: [
      { q: 'Khi bạn rủ đi chơi và bạn hoàn toàn đồng ý chốt kèo, câu nào tự nhiên nhất?', options: ['Sounds like a plan!', 'Take a rain check!', 'Split the seat!'], answer: 0, explain: '"Sounds like a plan!" = Nghe hợp lý đấy, chốt kèo nhé!' },
      { q: 'Cụm "grab a bite" có nghĩa là gì?', options: ['Bị muỗi đốt', 'Đi ăn nhẹ / ăn một bữa nhanh gọn', 'Đặt vé xem phim'], answer: 1, explain: '"Grab a bite (to eat)" là cách nói thân mật để rủ đi ăn.' },
      { q: 'Khi muốn chia đều tiền ăn với bạn bè, bạn dùng cụm nào?', options: ['book the bill', 'split the bill', 'crave the bill'], answer: 1, explain: '"Split the bill" = chia hóa đơn (mỗi người trả phần của mình hoặc chia đều).' }
    ],
    aiScenario: {
      role: 'Người bạn thân năng động đang bàn kế hoạch đi chơi cuối tuần (Close Friend)',
      turns: [
        { ai: "Hey! Finally it's almost the weekend! Are you up for hanging out on Saturday night?", vi: 'Ê! Cuối cùng cũng sắp tới cuối tuần rồi! Tối thứ Bảy bạn có hứng đi chơi không?', hint: 'Đồng ý và gợi ý đi xem phim hoặc ăn uống: "Yes, I\'m free! Want to catch a movie and grab a bite?"' },
        { ai: 'Ooh yes! What kind of movie do you feel like watching — action, comedy, or horror?', vi: 'Ồ thích thế! Bạn muốn xem thể loại phim gì — hành động, hài hay kinh dị?', hint: 'Chọn thể loại phim và hỏi giờ chiếu tiện cho bạn ấy: "Let\'s watch a comedy! What showtime works best for you?"' },
        { ai: 'The 8:00 PM showtime is perfect! Should we eat before the movie? What are you craving?', vi: 'Suất 8 giờ tối là đẹp nhất! Mình ăn trước khi xem phim nhé? Bạn đang thèm món gì?', hint: 'Nói món bạn thèm và gợi ý quán: "I\'m craving sushi / pizza. Let\'s meet near the mall!"' },
        { ai: 'Sounds like a plan! Should I book the movie tickets online now and we can split the bill later?', vi: 'Chốt kèo luôn! Để mình đặt vé online trước rồi lát gặp tụi mình chia tiền nhé?', hint: 'Cảm ơn và chốt giờ hẹn gặp: "Awesome, thanks! Let\'s meet up at 6:30 PM."' }
      ]
    }
  },
  {
    id: 'comm-44',
    category: 'daily',
    icon: '🏋️',
    title: 'Đăng ký phòng gym & Nói về tập luyện thể thao',
    subtitle: 'Hỏi gói tập, xin buổi tập thử và trò chuyện về thói quen rèn luyện sức khỏe',
    vocab: [
      { word: 'membership', ipa: '/ˈmembəʃɪp/', meaning: 'gói hội viên phòng gym' },
      { word: 'free trial', ipa: '/friː ˈtraɪəl/', meaning: 'buổi tập thử miễn phí' },
      { word: 'personal trainer (PT)', ipa: '/ˈpɜːsənl ˈtreɪnə(r)/', meaning: 'huấn luyện viên cá nhân' },
      { word: 'work out', ipa: '/wɜːk aʊt/', meaning: 'tập thể dục, tập gym' },
      { word: 'warm up', ipa: '/wɔːm ʌp/', meaning: 'khởi động trước khi tập' },
      { word: 'stretch', ipa: '/stretʃ/', meaning: 'giãn cơ' },
      { word: 'cardio', ipa: '/ˈkɑːdiəʊ/', meaning: 'bài tập tim mạch (chạy bộ, đạp xe)' },
      { word: 'weightlifting', ipa: '/ˈweɪtlɪftɪŋ/', meaning: 'tập tạ' },
      { word: 'treadmill', ipa: '/ˈtredmɪl/', meaning: 'máy chạy bộ' },
      { word: 'locker room', ipa: '/ˈlɒkə ruːm/', meaning: 'phòng thay đồ và tủ gửi đồ' },
      { word: 'get in shape', ipa: '/ɡet ɪn ʃeɪp/', meaning: 'lấy lại vóc dáng, khỏe đẹp hơn' },
      { word: 'stay consistent', ipa: '/steɪ kənˈsɪstənt/', meaning: 'duy trì đều đặn' }
    ],
    patterns: [
      { en: "Hi, I'm interested in signing up for a gym membership.", vi: 'Chào bạn, mình đang muốn tìm hiểu đăng ký gói tập gym.', note: 'Câu mở đầu chuẩn khi tới quầy lễ tân phòng gym.' },
      { en: 'Do you offer a free trial pass before I join?', vi: 'Bên mình có cho tập thử miễn phí trước khi đăng ký không ạ?', note: 'Nhiều phòng gym có vé tập thử 1–3 ngày.' },
      { en: 'Are group classes like yoga and Zumba included?', vi: 'Gói này có bao gồm các lớp nhóm như yoga và Zumba không ạ?', note: 'Hỏi rõ quyền lợi đi kèm gói hội viên.' },
      { en: 'What are your opening hours?', vi: 'Phòng gym mở cửa từ mấy giờ đến mấy giờ ạ?', note: 'Quan trọng nếu bạn hay tập sáng sớm hoặc tối muộn.' },
      { en: 'How often do you work out?', vi: 'Bạn tập thể dục mấy buổi một tuần vậy?', note: 'Câu hỏi trò chuyện rất phổ biến về lối sống lành mạnh.' },
      { en: 'I usually work out three times a week to get in shape.', vi: 'Mình thường tập 3 buổi một tuần để giữ dáng và khỏe hơn.', note: 'Cấu trúc: work out + tần suất + to + mục tiêu.' },
      { en: 'Excuse me, are you still using this machine?', vi: 'Xin lỗi, bạn còn đang dùng máy này không?', note: 'Câu cực lịch sự và cần thiết trong phòng gym đông người.' },
      { en: "Don't forget to warm up before lifting weights!", vi: 'Đừng quên khởi động trước khi nâng tạ nhé!', note: 'Nhắc nhở an toàn tập luyện rất tự nhiên.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Hi! I'm thinking about joining this gym. Could you tell me about your membership plans?", vi: 'Chào bạn! Mình đang tính đăng ký tập ở đây. Bạn giới thiệu giúp mình các gói hội viên nhé?' },
      { speaker: 'B', en: 'Of course! Our monthly plan is $35, and it includes full access to cardio, weights, and group classes.', vi: 'Tất nhiên rồi! Gói tháng là 35 đô, bao gồm toàn bộ khu cardio, tạ và các lớp tập nhóm.' },
      { speaker: 'A', en: 'That sounds great. Do you offer a free trial so I can check out the equipment first?', vi: 'Nghe ổn đấy. Bên mình có buổi tập thử miễn phí để mình trải nghiệm máy móc trước không?' },
      { speaker: 'B', en: 'Yes, we offer a 3-day free trial! Would you also like a session with a personal trainer?', vi: 'Có ạ, tụi mình tặng 3 ngày tập thử miễn phí! Bạn có muốn thử một buổi với huấn luyện viên cá nhân không?' },
      { speaker: 'A', en: "I'd love that, since I'm a beginner and want to get in shape safely.", vi: 'Mình thích lắm, vì mình mới tập và muốn lấy lại vóc dáng an toàn.' },
      { speaker: 'B', en: 'Perfect! Let me show you the locker room and the treadmill area right now.', vi: 'Hoàn hảo! Để mình dẫn bạn tham quan phòng thay đồ và khu máy chạy bộ ngay nhé.' }
    ],
    quiz: [
      { q: 'Cụm động từ "work out" trong chủ đề thể thao có nghĩa là gì?', options: ['Đi làm thêm ngoài giờ', 'Tập thể dục / tập gym', 'Nghỉ tập ở nhà'], answer: 1, explain: '"Work out" là cụm động từ phổ biến nhất để nói về việc tập gym/tập thể dục.' },
      { q: 'Bạn muốn hỏi một người ở phòng gym xem họ còn dùng máy tập đó không, bạn nói:', options: ['Excuse me, are you still using this machine?', 'Give me this treadmill!', 'Do you own this locker?'], answer: 0, explain: '"Are you still using this machine?" là phép lịch sự chuẩn mực trong phòng gym.' },
      { q: 'Thành ngữ "get in shape" có nghĩa là gì?', options: ['Mua quần áo mới', 'Rèn luyện để có vóc dáng khỏe đẹp, săn chắc', 'Đo chiều cao'], answer: 1, explain: '"Get in shape" = cải thiện thể lực và vóc dáng.' }
    ],
    aiScenario: {
      role: 'Nhân viên tư vấn phòng gym năng lượng tích cực (Gym Receptionist)',
      turns: [
        { ai: 'Welcome to FitLife Gym! Are you looking to sign up for a membership or try a workout today?', vi: 'Chào mừng đến FitLife Gym! Hôm nay bạn muốn đăng ký gói hội viên hay tập thử vậy?', hint: 'Nói bạn muốn tìm hiểu gói hội viên và hỏi xem có tập thử miễn phí không: "Hi! I\'m interested in a membership. Do you offer a free trial?"' },
        { ai: 'Yes! You get a 3-day free trial. What are your main fitness goals — cardio, weightlifting, or group classes?', vi: 'Có luôn ạ! Bạn được tập thử 3 ngày miễn phí. Mục tiêu chính của bạn là cardio, tập tạ hay lớp nhóm?', hint: 'Chia sẻ mục tiêu tập luyện của bạn: "I want to get in shape and do both cardio and weightlifting."' },
        { ai: 'Awesome! Our monthly membership is $30 and includes locker rooms and showers. Any questions about opening hours?', vi: 'Tuyệt vời! Gói tháng là 30 đô, đã gồm tủ đồ và phòng tắm. Bạn có câu hỏi gì về giờ mở cửa không?', hint: 'Hỏi giờ mở cửa và xem có PT hướng dẫn không: "What are your opening hours? And do you have personal trainers?"' },
        { ai: "We're open from 6 AM to 10 PM daily, and your first PT session is free! Ready to start your trial today?", vi: 'Tụi mình mở từ 6 giờ sáng tới 10 giờ tối mỗi ngày, và tặng 1 buổi PT đầu tiên miễn phí! Bạn sẵn sàng tập thử hôm nay chưa?', hint: 'Hào hứng đồng ý: "That sounds awesome! Yes, I\'d love to start my free trial today."' }
      ]
    }
  },
  {
    id: 'comm-45',
    category: 'daily',
    icon: '✈️',
    title: 'Hỏi đáp hải quan & Nhập cảnh sân bay quốc tế',
    subtitle: 'Trả lời rõ ràng, tự tin các câu hỏi quen thuộc của nhân viên xuất nhập cảnh và hải quan',
    vocab: [
      { word: 'immigration', ipa: '/ˌɪmɪˈɡreɪʃn/', meaning: 'quầy kiểm soát xuất nhập cảnh' },
      { word: 'customs', ipa: '/ˈkʌstəmz/', meaning: 'hải quan (kiểm tra hành lý, hàng hóa)' },
      { word: 'boarding pass', ipa: '/ˈbɔːdɪŋ pɑːs/', meaning: 'thẻ lên máy bay' },
      { word: 'arrival card', ipa: '/əˈraɪvl kɑːd/', meaning: 'tờ khai nhập cảnh' },
      { word: 'purpose of visit', ipa: '/ˈpɜːpəs əv ˈvɪzɪt/', meaning: 'mục đích chuyến đi' },
      { word: 'return ticket', ipa: '/rɪˈtɜːn ˈtɪkɪt/', meaning: 'vé máy bay khứ hồi' },
      { word: 'accommodation', ipa: '/əˌkɒməˈdeɪʃn/', meaning: 'nơi lưu trú (khách sạn/nhà bạn)' },
      { word: 'declare', ipa: '/dɪˈkleə(r)/', meaning: 'khai báo (hàng hóa với hải quan)' },
      { word: 'nothing to declare', ipa: '/ˈnʌθɪŋ tuː dɪˈkleə(r)/', meaning: 'không có hàng hóa cần khai báo' },
      { word: 'baggage claim', ipa: '/ˈbæɡɪdʒ kleɪm/', meaning: 'khu vực nhận hành lý ký gửi' },
      { word: 'carry-on bag', ipa: '/ˈkæri ɒn bæɡ/', meaning: 'hành lý xách tay' },
      { word: 'fingerprint', ipa: '/ˈfɪŋɡəprɪnt/', meaning: 'dấu vân tay' }
    ],
    patterns: [
      { en: 'Here are my passport, visa, and boarding pass.', vi: 'Hộ chiếu, visa và thẻ lên máy bay của tôi đây ạ.', note: 'Chuẩn bị sẵn giấy tờ trên tay trước khi tới lượt.' },
      { en: "I'm here on vacation / for tourism.", vi: 'Tôi đến đây để đi du lịch.', note: 'Nếu đi công tác, nói: "I\'m here on business."' },
      { en: "I'll be staying for seven days.", vi: 'Tôi sẽ lưu trú ở đây trong 7 ngày.', note: 'Trả lời ngắn gọn, đúng với vé khứ hồi.' },
      { en: "I'm staying at the Grand Hotel in the city center.", vi: 'Tôi ở khách sạn Grand tại trung tâm thành phố.', note: 'Nên lưu sẵn địa chỉ khách sạn trên điện thoại hoặc in ra giấy.' },
      { en: 'Yes, I have my return ticket right here.', vi: 'Vâng, tôi có vé khứ hồi ngay đây ạ.', note: 'Nhân viên nhập cảnh rất hay hỏi để xác nhận ngày rời khỏi nước.' },
      { en: "I'm traveling alone / with my family.", vi: 'Tôi đi một mình / đi cùng gia đình.', note: 'Trả lời trung thực và dứt khoát.' },
      { en: 'I have nothing to declare.', vi: 'Tôi không có hàng hóa nào cần khai báo.', note: 'Nếu mang đồ ăn, tiền mặt lớn vượt mức quy định thì bắt buộc phải khai báo.' },
      { en: 'Excuse me, which way is baggage claim?', vi: 'Xin lỗi, khu vực nhận hành lý ký gửi đi lối nào vậy ạ?', note: 'Hỏi ngay sau khi qua cổng nhập cảnh.' }
    ],
    dialogue: [
      { speaker: 'A', en: 'Next, please. May I see your passport and arrival card?', vi: 'Mời người tiếp theo. Cho tôi xem hộ chiếu và tờ khai nhập cảnh của bạn?' },
      { speaker: 'B', en: 'Good afternoon. Here is my passport and my completed arrival card.', vi: 'Chào buổi chiều ạ. Đây là hộ chiếu và tờ khai nhập cảnh tôi đã điền.' },
      { speaker: 'A', en: 'Thank you. What is the purpose of your visit, and how long will you be staying?', vi: 'Cảm ơn. Mục đích chuyến đi của bạn là gì và bạn sẽ ở lại bao lâu?' },
      { speaker: 'B', en: "I'm here for tourism, and I'll be staying for six days.", vi: 'Tôi đến để du lịch và sẽ ở lại trong 6 ngày ạ.' },
      { speaker: 'A', en: 'Where will you be staying, and do you have a return ticket?', vi: 'Bạn sẽ lưu trú ở đâu và bạn có vé khứ hồi chứ?' },
      { speaker: 'B', en: "I'm staying at Sunset Hotel downtown, and yes, here is my return flight booking.", vi: 'Tôi ở khách sạn Sunset ở trung tâm, và vâng, đây là xác nhận vé bay khứ hồi của tôi ạ.' }
    ],
    quiz: [
      { q: 'Nhân viên nhập cảnh hỏi "What is the purpose of your visit?", nếu bạn đi du lịch bạn đáp:', options: ["I'm here for tourism.", "I'm here for baggage claim.", "I'm here for fingerprint."], answer: 0, explain: '"For tourism" hoặc "on vacation" là câu trả lời chuẩn khi đi du lịch.' },
      { q: 'Khi đi qua cửa hải quan và bạn không mang hàng cấm hay hàng vượt định mức, bạn đi vào làn nào?', options: ['Return ticket', 'Nothing to declare', 'Boarding pass'], answer: 1, explain: 'Cửa xanh "Nothing to declare" dành cho hành khách không có hàng hóa cần khai báo.' },
      { q: 'Khu vực lấy hành lý ký gửi sau khi hạ cánh gọi là gì?', options: ['immigration', 'arrival card', 'baggage claim'], answer: 2, explain: '"Baggage claim" là khu vực băng chuyền nhận lại hành lý ký gửi.' }
    ],
    aiScenario: {
      role: 'Nhân viên xuất nhập cảnh sân bay quốc tế (Immigration Officer)',
      turns: [
        { ai: 'Good morning. Passport and boarding pass, please. What is the purpose of your visit?', vi: 'Chào buổi sáng. Vui lòng xuất trình hộ chiếu và thẻ lên máy bay. Mục đích chuyến đi của bạn là gì?', hint: 'Đưa hộ chiếu và nói mục đích (du lịch hoặc công tác): "Good morning, here you go. I\'m here for tourism / on business."' },
        { ai: 'How long are you planning to stay, and where will you be staying?', vi: 'Bạn dự định ở lại bao lâu và sẽ lưu trú ở đâu?', hint: 'Nêu số ngày và tên khách sạn/nơi ở: "I\'ll be staying for 5 days at the Park Hotel downtown."' },
        { ai: 'Are you traveling alone, and do you have a return ticket?', vi: 'Bạn đi một mình phải không, và bạn có vé khứ hồi chứ?', hint: 'Trả lời rõ ràng: "I\'m traveling with a friend, and yes, I have my return ticket right here."' },
        { ai: 'Please look at the camera and place your right index finger on the scanner. Welcome to the country!', vi: 'Vui lòng nhìn vào camera và đặt ngón trỏ phải lên máy quét. Chào mừng đến đất nước chúng tôi!', hint: 'Cảm ơn lịch sự: "Thank you very much! Have a great day."' }
      ]
    }
  },
  {
    id: 'comm-46',
    category: 'daily',
    icon: '🍜',
    title: 'Giới thiệu món ăn Việt Nam cho bạn bè nước ngoài',
    subtitle: 'Tự tin mô tả hương vị, nguyên liệu và cách ăn đúng điệu của Phở, Bánh mì, Bún chả, Cà phê sữa đá',
    vocab: [
      { word: 'broth', ipa: '/brɒθ/', meaning: 'nước dùng (phở, bún)' },
      { word: 'crispy', ipa: '/ˈkrɪspi/', meaning: 'giòn rụm' },
      { word: 'savory', ipa: '/ˈseɪvəri/', meaning: 'đậm đà, mặn mà (không ngọt)' },
      { word: 'spicy', ipa: '/ˈspaɪsi/', meaning: 'cay' },
      { word: 'fresh herbs', ipa: '/freʃ hɜːbz/', meaning: 'rau thơm ăn kèm' },
      { word: 'dipping sauce', ipa: '/ˈdɪpɪŋ sɔːs/', meaning: 'nước chấm' },
      { word: 'fish sauce', ipa: '/fɪʃ sɔːs/', meaning: 'nước mắm' },
      { word: 'rice noodles', ipa: '/raɪs ˈnuːdlz/', meaning: 'bánh phở / sợi bún' },
      { word: 'grilled pork', ipa: '/ɡrɪld pɔːk/', meaning: 'thịt heo nướng' },
      { word: 'pickled vegetables', ipa: '/ˈpɪkld ˈvedʒtəblz/', meaning: 'đồ chua (cà rốt, củ cải ngâm)' },
      { word: 'condensed milk', ipa: '/kənˈdenst mɪlk/', meaning: 'sữa đặc' },
      { word: 'flavorful', ipa: '/ˈfleɪvəfl/', meaning: 'đậm vị, thơm ngon' }
    ],
    patterns: [
      { en: 'Have you ever tried Vietnamese [Pho / Banh Mi]?', vi: 'Bạn đã bao giờ thử [Phở / Bánh mì] Việt Nam chưa?', note: 'Câu mở đầu cực tự nhiên khi trò chuyện về ẩm thực.' },
      { en: "It's made with [rice noodles, tender beef, and slow-simmered broth].", vi: 'Món này làm từ [bánh phở, thịt bò mềm và nước dùng ninh kỹ].', note: 'Công thức "It\'s made with..." giúp mô tả mọi món ăn dễ dàng.' },
      { en: 'The bread is super crispy on the outside and soft inside.', vi: 'Vỏ bánh mì ngoài giòn rụm mà bên trong lại mềm xốp.', note: 'Mô tả kết cấu (texture) giúp người nghe thấy hấp dẫn ngay.' },
      { en: 'You eat it with fresh herbs and sweet-and-sour dipping sauce.', vi: 'Bạn ăn kèm món này với rau thơm và nước chấm chua ngọt nhé.', note: 'Hướng dẫn cách ăn đúng điệu của ẩm thực Việt.' },
      { en: 'You can add a squeeze of lime and some chili if you like spicy food.', vi: 'Bạn có thể vắt thêm chút chanh và thêm ớt nếu thích ăn cay.', note: '"A squeeze of lime" = một chút nước cốt chanh vắt vào.' },
      { en: 'Vietnamese iced coffee is strong, sweet, and creamy with condensed milk.', vi: 'Cà phê sữa đá Việt Nam đậm đà, ngọt béo nhờ có sữa đặc.', note: 'Rất dễ gây ấn tượng với bạn bè quốc tế mê cà phê.' },
      { en: "It's a perfect balance of sweet, sour, salty, and spicy flavors.", vi: 'Món này cân bằng hoàn hảo giữa vị ngọt, chua, mặn và cay.', note: 'Điểm đặc trưng nổi tiếng nhất của ẩm thực Việt Nam.' },
      { en: 'Let me take you to my favorite local spot to try it!', vi: 'Để mình dẫn bạn tới quán địa phương tủ của mình ăn thử nhé!', note: 'Lời mời thân thiện giúp gắn kết tình bạn quốc tế.' }
    ],
    dialogue: [
      { speaker: 'A', en: "I'm so excited to try real Vietnamese food! What should I eat first?", vi: 'Mình háo hức được thử đồ ăn Việt Nam chính gốc quá! Nên ăn món gì đầu tiên nhỉ?' },
      { speaker: 'B', en: 'You definitely have to try Banh Mi and Bun Cha! Have you had Bun Cha before?', vi: 'Bạn nhất định phải thử Bánh mì và Bún chả! Bạn ăn Bún chả bao giờ chưa?' },
      { speaker: 'A', en: "No, never! What is it made with?", vi: 'Chưa, chưa bao giờ! Món đó gồm những gì vậy?' },
      { speaker: 'B', en: "It's smoky grilled pork served in a sweet-and-sour fish sauce broth, with rice noodles and fresh herbs.", vi: 'Đó là thịt heo nướng thơm lừng ăn cùng nước chấm mắm chua ngọt, bún tươi và rau sống.' },
      { speaker: 'A', en: 'Whoa, that sounds super flavorful! Is it very spicy?', vi: 'Ồ, nghe đậm vị quá trời! Món đó có cay lắm không?' },
      { speaker: 'B', en: 'Not at all — you can add fresh chili yourself! And after that, we must grab a Vietnamese iced coffee.', vi: 'Không cay đâu — bạn tự thêm ớt tươi tùy thích nhé! Ăn xong tụi mình nhất định phải làm ly cà phê sữa đá.' }
    ],
    quiz: [
      { q: 'Để gọi "nước dùng" của món Phở trong tiếng Anh, từ nào chuẩn nhất?', options: ['broth', 'condensed milk', 'crispy'], answer: 0, explain: '"Broth" (nước dùng hầm từ xương và gia vị) là từ chính xác nhất cho Phở.' },
      { q: 'Muốn mô tả vỏ Bánh mì giòn rụm, bạn dùng tính từ nào?', options: ['spicy', 'crispy', 'salty'], answer: 1, explain: '"Crispy" = giòn tan, giòn rụm.' },
      { q: 'Cụm "dipping sauce" dùng để chỉ thành phần nào trên mâm cơm Việt?', options: ['Rau thơm', 'Sợi bún', 'Nước chấm'], answer: 2, explain: '"Dipping sauce" = nước chấm (như nước mắm chua ngọt, tương ớt...).' }
    ],
    aiScenario: {
      role: 'Người bạn nước ngoài lần đầu sang Việt Nam và rất mê khám phá ẩm thực (Foreign Friend)',
      turns: [
        { ai: "I just arrived in Vietnam and I'm starving! What Vietnamese dish should I try first?", vi: 'Mình vừa tới Việt Nam và đang đói meo đây! Mình nên thử món Việt nào đầu tiên nhỉ?', hint: 'Gợi ý 1 món nổi tiếng (Phở, Bánh mì, Bún chả) và hỏi xem bạn ấy đã thử chưa: "You must try Pho / Banh Mi! Have you ever tried it?"' },
        { ai: "I've heard of it, but I've never had the authentic version! What is it made with?", vi: 'Mình có nghe tên rồi nhưng chưa ăn bản chính gốc bao giờ! Món đó làm từ những gì vậy?', hint: 'Mô tả nguyên liệu và hương vị: "It\'s made with rice noodles, tender beef, rich broth, and fresh herbs."' },
        { ai: 'That sounds delicious! How do locals usually eat it? Is it spicy?', vi: 'Nghe ngon quá trời! Người bản địa thường ăn thế nào? Món này có cay không?', hint: 'Hướng dẫn cách ăn (vắt chanh, thêm rau thơm/ớt tùy thích): "It\'s not spicy unless you add chili. Add fresh herbs and a squeeze of lime!"' },
        { ai: 'Awesome! And what drink goes best with Vietnamese street food?', vi: 'Tuyệt vời! Vậy đồ uống nào hợp nhất với đồ ăn đường phố Việt Nam?', hint: 'Giới thiệu cà phê sữa đá hoặc trà đá: "You have to try Vietnamese iced coffee with condensed milk!"' }
      ]
    }
  },
  {
    id: 'comm-47',
    category: 'daily',
    icon: '📦',
    title: 'Gửi bưu kiện, nhận hàng ship & Đổi trả hàng lỗi',
    subtitle: 'Gửi gói hàng qua bưu điện, chỉ đường cho shipper và yêu cầu đổi trả khi nhận sản phẩm bị lỗi',
    vocab: [
      { word: 'package / parcel', ipa: '/ˈpækɪdʒ/', meaning: 'bưu kiện, gói hàng' },
      { word: 'shipping fee', ipa: '/ˈʃɪpɪŋ fiː/', meaning: 'phí vận chuyển' },
      { word: 'tracking number', ipa: '/ˈtrækɪŋ ˈnʌmbə(r)/', meaning: 'mã vận đơn theo dõi hàng' },
      { word: 'express delivery', ipa: '/ɪkˈspres dɪˈlɪvəri/', meaning: 'giao hàng hỏa tốc' },
      { word: 'fragile', ipa: '/ˈfrædʒaɪl/', meaning: 'hàng dễ vỡ' },
      { word: 'delivery driver', ipa: '/dɪˈlɪvəri ˈdraɪvə(r)/', meaning: 'nhân viên giao hàng (shipper)' },
      { word: 'leave at the front desk', ipa: '/liːv æt ðə frʌnt desk/', meaning: 'để ở quầy lễ tân' },
      { word: 'damaged', ipa: '/ˈdæmɪdʒd/', meaning: 'bị hư hỏng, móp méo' },
      { word: 'defective', ipa: '/dɪˈfektɪv/', meaning: 'bị lỗi kỹ thuật từ nhà sản xuất' },
      { word: 'wrong size / item', ipa: '/rɒŋ saɪz/', meaning: 'nhầm kích cỡ / nhầm sản phẩm' },
      { word: 'refund', ipa: '/ˈriːfʌnd/', meaning: 'hoàn tiền' },
      { word: 'exchange', ipa: '/ɪksˈtʃeɪndʒ/', meaning: 'đổi sang sản phẩm khác' }
    ],
    patterns: [
      { en: "Hi, I'd like to send this package to [Tokyo / Hanoi].", vi: 'Chào bạn, mình muốn gửi bưu kiện này đến [Tokyo / Hà Nội].', note: 'Câu mở đầu chuẩn tại bưu điện hoặc điểm gửi hàng.' },
      { en: 'How much is standard shipping versus express delivery?', vi: 'Phí giao thường so với giao hỏa tốc là bao nhiêu vậy ạ?', note: 'So sánh giá và thời gian giao trước khi chốt.' },
      { en: 'Please put a "Fragile" sticker on the box.', vi: 'Nhờ bạn dán tem "Hàng dễ vỡ" lên thùng giúp mình nhé.', note: 'Cần thiết khi gửi đồ thủy tinh, đồ điện tử.' },
      { en: 'Does this come with a tracking number?', vi: 'Gói gửi này có mã vận đơn để theo dõi không ạ?', note: 'Giúp bạn theo dõi hành trình gói hàng online.' },
      { en: "I'm not home right now. Could you leave the package at the front desk?", vi: 'Hiện mình không có ở nhà. Bạn để gói hàng ở quầy lễ tân giúp mình được không?', note: 'Câu cực hữu ích khi shipper gọi điện lúc bạn bận.' },
      { en: 'Hi, I just received my order, but the item arrived damaged.', vi: 'Chào shop, mình vừa nhận đơn hàng nhưng sản phẩm bị hư hỏng rồi.', note: 'Dùng khi nhắn tin hoặc gọi chăm sóc khách hàng.' },
      { en: "I'd like to return this and get a full refund, please.", vi: 'Mình muốn trả lại món này và được hoàn tiền đầy đủ ạ.', note: 'Nêu rõ mong muốn: hoàn tiền (refund) hay đổi mới (exchange).' },
      { en: 'Could I exchange this for a medium size instead?', vi: 'Mình có thể đổi món này sang size M được không ạ?', note: 'Lịch sự và rõ ràng khi mua quần áo/giày dép không vừa.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Hello! I'd like to send this parcel to Singapore. It has a glass mug inside, so it's fragile.", vi: 'Chào bạn! Mình muốn gửi bưu kiện này sang Singapore. Bên trong có ly thủy tinh nên dễ vỡ nhé.' },
      { speaker: 'B', en: "No problem, I'll mark it as fragile. Would you like standard shipping or express delivery?", vi: 'Không vấn đề gì, mình sẽ dán nhãn dễ vỡ. Bạn muốn gửi thường hay gửi hỏa tốc ạ?' },
      { speaker: 'A', en: 'How long does standard shipping take, and does it include a tracking number?', vi: 'Gửi thường mất bao lâu và có kèm mã vận đơn không ạ?' },
      { speaker: 'B', en: 'Standard takes 5 to 7 business days, costs $14, and yes, it includes full tracking.', vi: 'Gửi thường mất 5 đến 7 ngày làm việc, phí 14 đô và có đầy đủ mã theo dõi nhé.' },
      { speaker: 'A', en: "Great, I'll go with standard. Oh, if the box arrives damaged, is it insured?", vi: 'Tuyệt, mình chọn gửi thường nhé. À, nếu thùng hàng đến nơi bị hư hỏng thì có bảo hiểm không?' },
      { speaker: 'B', en: 'Yes, it covers up to $50. Here is your receipt with the tracking number on top.', vi: 'Có ạ, bảo hiểm tối đa 50 đô. Biên lai kèm mã vận đơn ở phía trên của bạn đây.' }
    ],
    quiz: [
      { q: 'Nhãn "Fragile" dán trên thùng hàng có ý nghĩa gì?', options: ['Hàng giao miễn phí', 'Hàng dễ vỡ, xin nhẹ tay', 'Hàng đã hoàn tiền'], answer: 1, explain: '"Fragile" = dễ vỡ, nhắc đơn vị vận chuyển cẩn thận khi bốc xếp.' },
      { q: 'Bạn nhận được đơn hàng bị lỗi và muốn được hoàn lại tiền, bạn dùng từ nào?', options: ['refund', 'shipping fee', 'tracking number'], answer: 0, explain: '"Refund" = hoàn tiền; "exchange" = đổi sang sản phẩm khác.' },
      { q: 'Khi shipper gọi nhưng bạn đang ở văn phòng, bạn nhờ gửi lễ tân tòa nhà thế nào?', options: ['Throw it away, please.', 'Could you leave it at the front desk, please?', 'Send it to Singapore.'], answer: 1, explain: '"Leave it at the front desk" = để lại ở quầy lễ tân.' }
    ],
    aiScenario: {
      role: 'Nhân viên chăm sóc khách hàng xử lý đơn hàng online (Customer Support Agent)',
      turns: [
        { ai: 'Hello! Thanks for contacting ShopEasy Support. How can I help you with your order today?', vi: 'Chào bạn! Cảm ơn đã liên hệ hỗ trợ ShopEasy. Hôm nay mình có thể giúp gì về đơn hàng của bạn?', hint: 'Nói đơn hàng vừa nhận bị lỗi hoặc nhầm size: "Hi, I just received my package, but the item is damaged / the wrong size."' },
        { ai: "I'm really sorry about that! Could you tell me your order number and what went wrong?", vi: 'Mình thật sự xin lỗi về sự cố này! Bạn cho mình xin mã đơn hàng và mô tả lỗi giúp mình nhé?', hint: 'Nêu mã đơn giả định và tình trạng hàng: "My order number is 4821, and the box arrived damaged."' },
        { ai: 'Thank you for letting us know. Would you prefer a free exchange for a new one or a full refund?', vi: 'Cảm ơn bạn đã báo cho tụi mình. Bạn muốn đổi miễn phí sản phẩm mới hay hoàn tiền đầy đủ ạ?', hint: 'Chọn đổi hàng hoặc hoàn tiền: "I would like a full refund, please." hoặc "Could I exchange it for a new one?"' },
        { ai: "Done! We've emailed you a free return shipping label. Just drop the parcel off at any post office.", vi: 'Xong rồi ạ! Tụi mình đã gửi email nhãn hoàn hàng miễn phí. Bạn chỉ cần mang gói hàng ra bất kỳ bưu điện nào nhé.', hint: 'Cảm ơn sự hỗ trợ nhanh chóng: "Thank you so much for your quick help!"' }
      ]
    }
  },
  {
    id: 'comm-48',
    category: 'daily',
    icon: '🎉',
    title: 'Mời bạn tới nhà chơi, dự tiệc & Chúc mừng dịp lễ',
    subtitle: 'Mời khách tới nhà ấm cúng, tiếp đón tự nhiên và gửi những lời chúc chân thành trong dịp lễ, sinh nhật',
    vocab: [
      { word: 'host', ipa: '/həʊst/', meaning: 'chủ nhà, người tổ chức tiệc' },
      { word: 'guest', ipa: '/ɡest/', meaning: 'khách mời' },
      { word: 'housewarming party', ipa: '/ˈhaʊswɔːmɪŋ ˈpɑːti/', meaning: 'tiệc tân gia' },
      { word: 'come over', ipa: '/kʌm ˈəʊvə(r)/', meaning: 'ghé qua nhà chơi' },
      { word: 'make yourself at home', ipa: '/meɪk jɔːˈself æt həʊm/', meaning: 'cứ tự nhiên như ở nhà nhé' },
      { word: 'bring along', ipa: '/brɪŋ əˈlɒŋ/', meaning: 'mang theo (đồ ăn/đồ uống)' },
      { word: 'cheers', ipa: '/tʃɪəz/', meaning: 'cụng ly, chúc sức khỏe!' },
      { word: 'toast', ipa: '/təʊst/', meaning: 'lời nâng ly chúc mừng' },
      { word: 'congratulations', ipa: '/kənˌɡrætʃəˈleɪʃnz/', meaning: 'xin chúc mừng' },
      { word: 'wishing you', ipa: '/ˈwɪʃɪŋ juː/', meaning: 'chúc bạn...' },
      { word: 'thoughtful gift', ipa: '/ˈθɔːtfl ɡɪft/', meaning: 'món quà tinh tế, chu đáo' },
      { word: 'have a blast', ipa: '/hæv ə blɑːst/', meaning: 'vui chơi hết mình, cực kỳ vui' }
    ],
    patterns: [
      { en: 'Would you like to come over for dinner this Sunday?', vi: 'Chủ nhật này bạn ghé nhà mình ăn tối nhé?', note: '"Come over" là cụm cực thân thiện để mời bạn tới nhà.' },
      { en: "We're throwing a small birthday party — hope you can make it!", vi: 'Tụi mình tổ chức tiệc sinh nhật nho nhỏ — hy vọng bạn thu xếp tới được nhé!', note: '"Throw a party" = tổ chức tiệc; "make it" = đến dự được.' },
      { en: 'Can I bring anything, like drinks or dessert?', vi: 'Mình có cần mang thêm gì không, như đồ uống hay tráng miệng ấy?', note: 'Câu hỏi cực kỳ lịch sự khi được mời tới nhà bạn.' },
      { en: 'Welcome! Come on in and make yourself at home.', vi: 'Chào mừng bạn! Vào nhà đi, cứ tự nhiên như ở nhà nhé.', note: 'Câu đón khách kinh điển tạo cảm giác ấm áp ngay lập tức.' },
      { en: 'Thank you for having me! This place looks amazing.', vi: 'Cảm ơn bạn đã mời mình! Nhà bạn đẹp tuyệt luôn.', note: '"Thank you for having me" là câu cảm ơn chủ nhà chuẩn bản xứ.' },
      { en: 'Happy Birthday! Wishing you health, happiness, and success!', vi: 'Chúc mừng sinh nhật! Chúc bạn thật nhiều sức khỏe, hạnh phúc và thành công!', note: 'Mẫu câu chúc dùng được cho cả sinh nhật lẫn năm mới.' },
      { en: 'Cheers! Let’s raise a glass to our friendship!', vi: 'Dô nào! Cùng nâng ly chúc cho tình bạn của chúng ta!', note: 'Dùng khi cụng ly trong bữa tiệc.' },
      { en: 'Thanks for coming! Let me know when you get home safely.', vi: 'Cảm ơn bạn đã đến nhé! Về tới nhà an toàn nhớ nhắn mình nha.', note: 'Lời tiễn khách cực kỳ tinh tế và chu đáo.' }
    ],
    dialogue: [
      { speaker: 'A', en: "Hey Anna! Welcome to my new apartment! Come on in and make yourself at home.", vi: 'Chào Anna! Chào mừng tới căn hộ mới của mình! Vào đi, cứ tự nhiên như ở nhà nhé.' },
      { speaker: 'B', en: 'Congratulations on your new place! I brought a bottle of wine for your housewarming party.', vi: 'Chúc mừng nhà mới nhé! Mình có mang chai rượu vang tặng tiệc tân gia của bạn.' },
      { speaker: 'A', en: "Aww, you didn't have to! That's such a thoughtful gift. Can I get you something to drink?", vi: 'Ôi, bạn khách sáo quá! Món quà tinh tế ghê. Mình lấy gì cho bạn uống nhé?' },
      { speaker: 'B', en: 'Some iced tea would be lovely, thanks! Your living room looks so cozy.', vi: 'Cho mình ít trà đá là tuyệt rồi, cảm ơn bạn! Phòng khách nhà bạn nhìn ấm cúng quá.' },
      { speaker: 'A', en: "Thank you! Everyone's here now — let's raise a glass! Cheers to new beginnings!", vi: 'Cảm ơn bạn! Mọi người tới đủ rồi — cùng nâng ly nào! Chúc mừng những khởi đầu mới!' },
      { speaker: 'B', en: "Cheers! Thank you for having me, I'm already having a blast!", vi: 'Cụng ly nào! Cảm ơn bạn đã mời mình, nãy giờ mình vui cực kỳ luôn!' }
    ],
    quiz: [
      { q: 'Khi đón bạn vào nhà và muốn bảo bạn "cứ tự nhiên như ở nhà nhé", bạn nói:', options: ['Make yourself at home!', 'Go back home!', 'Buy yourself a home!'], answer: 0, explain: '"Make yourself at home" là câu đón khách thân thiện và phổ biến nhất.' },
      { q: 'Khi được mời tới nhà ai đó ăn tối, câu cảm ơn chủ nhà tự nhiên nhất là:', options: ['Thank you for buying me.', 'Thank you for having me!', 'Thank you for leaving me.'], answer: 1, explain: '"Thank you for having me" = Cảm ơn bạn đã mời và tiếp đón mình.' },
      { q: 'Cụm "housewarming party" có nghĩa là bữa tiệc gì?', options: ['Tiệc chia tay công ty', 'Tiệc tân gia mừng nhà mới', 'Tiệc nướng ngoài trời'], answer: 1, explain: '"Housewarming party" là tiệc mừng tân gia khi ai đó mới chuyển vào nhà mới.' }
    ],
    aiScenario: {
      role: 'Người bạn thân mời bạn đến dự tiệc tân gia tại căn hộ mới (Warm Host)',
      turns: [
        { ai: "Hey! I'm throwing a small housewarming party this Saturday at 6 PM. Would you like to come over?", vi: 'Ê! Thứ Bảy này lúc 6 giờ tối mình làm tiệc tân gia nhỏ. Bạn ghé nhà mình chơi nhé?', hint: 'Hào hứng nhận lời và hỏi có cần mang theo gì không: "I\'d love to! Can I bring anything, like drinks or dessert?"' },
        { ai: 'Just bring yourself — or maybe some fruit if you want! (Saturday arrives) Welcome! Come on in and make yourself at home!', vi: 'Chỉ cần bạn tới thôi — hoặc ít trái cây nếu bạn thích! (Thứ Bảy tới) Chào mừng bạn! Vào đi, cứ tự nhiên như ở nhà nhé!', hint: 'Chúc mừng nhà mới và khen ngôi nhà: "Congratulations on your new place! Thank you for having me — it looks amazing!"' },
        { ai: "Thank you so much! Can I get you some juice, tea, or wine? Dinner will be ready in ten minutes.", vi: 'Cảm ơn bạn nhiều lắm! Bạn uống nước ép, trà hay rượu vang nhé? Mười phút nữa là có bữa tối rồi.', hint: 'Chọn đồ uống và hỏi xem có cần phụ gì không: "Some juice would be great, thanks! Can I help with anything?"' },
        { ai: "Everything's set! Everyone, let's raise a glass! Would you like to say a quick toast?", vi: 'Xong hết rồi! Mọi người ơi nâng ly nào! Bạn muốn gửi một lời chúc ngắn không?', hint: 'Gửi lời chúc tân gia và cụng ly: "Cheers! Wishing you lots of happiness and great memories in your new home!"' }
      ]
    }
  }
];
