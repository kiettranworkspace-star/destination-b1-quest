// Each exchange contains an English cue, a possible reply, and their Vietnamese meanings.
// 40 everyday situations (30 Easy / 'Dễ', 10 Medium / 'Trung bình'), 6 exchanges each.
export const SITUATIONS = [
  // 1. Café seat & outlet (Dễ)
  ['Dễ', [
    ["Excuse me, is anyone sitting here?", "No, go ahead.", "Xin lỗi, có ai ngồi đây chưa?", "Chưa, bạn cứ ngồi đi."],
    ["Thanks. Is there an outlet nearby?", "Yes, there's one under the table.", "Cảm ơn. Gần đây có ổ cắm nào không?", "Có, một cái ở dưới bàn."],
    ["Oh, great! Do you mind if I plug in my laptop?", "Not at all. Go right ahead.", "Tuyệt quá! Bạn có phiền nếu mình cắm sạc laptop không?", "Không sao đâu. Bạn cứ cắm đi."],
    ["By the way, do you know the Wi-Fi password?", "Yes, it's written on the receipt. It's 'coffee123'.", "À nhân tiện, bạn có biết mật khẩu Wi-Fi không?", "Có, nó ghi trên hóa đơn ấy. Là 'coffee123'."],
    ["Thank you so much. Is it always this quiet here?", "Usually in the morning, yes. It gets busy after lunch.", "Cảm ơn bạn nhiều nhé. Ở đây lúc nào cũng yên tĩnh thế này à?", "Thường buổi sáng thì yên tĩnh. Sau giờ trưa sẽ đông hơn."],
    ["Good to know! Have a nice day.", "Thanks, you too!", "Biết vậy thì tốt quá! Chúc bạn một ngày vui vẻ.", "Cảm ơn, bạn cũng vậy nhé!"]
  ]],

  // 2. Ordering iced tea at a café (Dễ)
  ['Dễ', [
    ["Can I get you something to drink?", "Could I have an iced tea, please?", "Bạn muốn uống gì?", "Cho tôi một ly trà đá nhé."],
    ["Would you like lemon with that?", "Yes, please. No sugar, though.", "Bạn có muốn thêm chanh không?", "Có, cảm ơn. Nhưng đừng thêm đường nhé."],
    ["Sure thing. What size would you like?", "A medium is fine, thanks.", "Được ngay. Bạn muốn cỡ nào ạ?", "Cỡ vừa là được rồi, cảm ơn."],
    ["Would you like anything to eat with your tea?", "No, just the drink for now.", "Bạn có muốn gọi thêm đồ ăn kèm trà không?", "Không, tạm thời chỉ nước uống thôi."],
    ["Okay, that'll be three dollars. Cash or card?", "I'll pay by card, please.", "Vâng, hết ba đô la ạ. Bạn trả tiền mặt hay thẻ?", "Tôi thanh toán bằng thẻ nhé."],
    ["Here's your receipt. Your iced tea will be ready in a minute.", "Great, thank you!", "Hóa đơn của bạn đây. Trà đá sẽ xong sau một phút nữa.", "Tuyệt, cảm ơn bạn!"]
  ]],

  // 3. Holding the door (Dễ)
  ['Dễ', [
    ["Sorry, could you hold the door?", "Of course. Take your time.", "Xin lỗi, bạn giữ cửa giúp mình được không?", "Được chứ. Bạn cứ từ từ."],
    ["Thanks! My hands are full.", "No problem. Do you need a hand?", "Cảm ơn! Tay mình đang xách đầy đồ.", "Không có gì. Bạn có cần mình giúp không?"],
    ["If you don't mind, could you grab that small bag?", "Sure, I've got it. Where are you heading?", "Nếu bạn không phiền thì cầm giúp mình cái túi nhỏ kia được không?", "Được chứ, để mình cầm. Bạn đang đi đâu vậy?"],
    ["Just to the elevator down the hall.", "Okay, I'm going that way too.", "Chỉ ra thang máy cuối hành lang thôi.", "Ổn đấy, mình cũng đi hướng đó."],
    ["Which floor are you going to?", "The fourth floor. How about you?", "Bạn lên tầng mấy?", "Tầng bốn. Còn bạn?"],
    ["The third floor. Thanks again for helping me!", "Anytime! Have a great afternoon.", "Tầng ba. Cảm ơn bạn lần nữa vì đã giúp mình nhé!", "Có gì đâu! Chúc bạn buổi chiều vui vẻ."]
  ]],

  // 4. Taking the bus downtown (Dễ)
  ['Dễ', [
    ["Does this bus go downtown?", "Yes, but it takes about twenty minutes.", "Xe buýt này có đi vào trung tâm không?", "Có, nhưng mất khoảng hai mươi phút."],
    ["Where should I get off for the library?", "Get off at the next stop.", "Đến thư viện thì tôi xuống ở đâu?", "Bạn xuống ở trạm kế tiếp nhé."],
    ["Is the library far from the bus stop?", "No, it's just a two-minute walk.", "Thư viện có xa trạm xe buýt không?", "Không, đi bộ chỉ mất hai phút thôi."],
    ["Should I turn left or right after I get off?", "Turn left at the corner. You'll see a big brick building.", "Xuống xe xong tôi rẽ trái hay rẽ phải?", "Rẽ trái ở góc đường. Bạn sẽ thấy một tòa nhà gạch lớn."],
    ["Got it. Do I need to press the stop button?", "Yes, press the red button before the next corner.", "Tôi hiểu rồi. Tôi có cần bấm nút xin xuống không?", "Có, bạn bấm nút đỏ trước khi tới góc đường tới nhé."],
    ["Thanks a lot for your help!", "You're welcome! Enjoy your visit.", "Cảm ơn bạn rất nhiều vì đã giúp đỡ!", "Không có gì! Chúc bạn đi vui vẻ."]
  ]],

  // 5. Grabbing a bite after work (Dễ)
  ['Dễ', [
    ["Do you have any plans after work?", "Not yet. Why?", "Tan làm bạn có kế hoạch gì chưa?", "Chưa. Có chuyện gì vậy?"],
    ["Want to grab a bite?", "Sure. How about somewhere nearby?", "Đi ăn gì đó nhé?", "Được. Hay mình tìm chỗ nào gần đây?"],
    ["What kind of food are you in the mood for?", "Maybe noodles or a quick rice bowl.", "Bạn đang thèm món gì?", "Chắc là mì hoặc cơm phần ăn nhanh."],
    ["There's a nice noodle shop two blocks away. Have you been there?", "No, I haven't. Is it good?", "Có quán mì ngon cách đây hai dãy nhà. Bạn từng ăn ở đó chưa?", "Chưa nữa. Ở đó ngon không?"],
    ["Yeah, the broth is really tasty and it's not expensive.", "Sounds great! What time should we leave?", "Ừ, nước dùng đậm đà lắm mà giá cũng rẻ.", "Nghe hấp dẫn đấy! Mấy giờ mình đi?"],
    ["Let's meet by the front door at five thirty.", "Deal! See you then.", "Gặp nhau ở cửa trước lúc năm rưỡi nhé.", "Chốt luôn! Hẹn gặp bạn lúc đó."]
  ]],

  // 6. Forgotten umbrella (Dễ)
  ['Dễ', [
    ["Did you leave your umbrella by the door?", "I think so. Is it the blue one?", "Bạn để quên ô cạnh cửa phải không?", "Chắc vậy. Có phải cái màu xanh không?"],
    ["Yes, that's the one.", "Thanks for letting me know. I'll grab it.", "Ừ, đúng cái đó.", "Cảm ơn đã nhắc. Mình sẽ ra lấy."],
    ["Is it still raining outside?", "Just a light drizzle now.", "Ngoài trời vẫn đang mưa à?", "Giờ chỉ còn mưa phùn nhẹ thôi."],
    ["Good, I don't want to get soaked on my way home.", "Do you live far from here?", "May quá, mình không muốn bị ướt sũng trên đường về.", "Nhà bạn có xa đây không?"],
    ["About ten minutes on foot.", "Then you definitely need the umbrella.", "Đi bộ khoảng mười phút.", "Vậy thì bạn chắc chắn cần mang ô rồi."],
    ["True! Thanks again and get home safely.", "You too! See you tomorrow.", "Đúng thật! Cảm ơn bạn lần nữa và về nhà cẩn thận nhé.", "Bạn cũng vậy! Hẹn gặp ngày mai."]
  ]],

  // 7. Taking a photo (Dễ)
  ['Dễ', [
    ["Could you take a picture of us?", "Sure. Would you like it vertical or horizontal?", "Bạn chụp giúp chúng tôi một tấm ảnh được không?", "Được chứ. Bạn muốn chụp dọc hay ngang?"],
    ["Horizontal, please. Thanks!", "You're welcome. One, two, three!", "Chụp ngang nhé. Cảm ơn!", "Không có gì. Một, hai, ba!"],
    ["Wait, can we take one more just in case?", "Of course. Ready? Smile!", "Khoan đã, chụp thêm một tấm nữa cho chắc được không?", "Được chứ. Sẵn sàng chưa? Cười lên nào!"],
    ["Let me see how they look. Oh, these are awesome!", "I'm glad you like them!", "Để mình xem ảnh thế nào. Ồ, đẹp quá!", "Vui quá vì các bạn thích!"],
    ["Are you visiting here on vacation too?", "Yes, we arrived yesterday morning.", "Bạn cũng đang đi du lịch ở đây à?", "Ừ, tụi mình mới đến sáng hôm qua."],
    ["Have a wonderful trip! Thanks again.", "Thank you! Enjoy your day.", "Chúc bạn có chuyến đi thật vui! Cảm ơn lần nữa nhé.", "Cảm ơn bạn! Chúc bạn ngày vui vẻ."]
  ]],

  // 8. Trying on shoes (Dễ)
  ['Dễ', [
    ["These shoes feel a little tight.", "Would you like to try a bigger size?", "Đôi giày này hơi chật.", "Bạn có muốn thử cỡ lớn hơn không?"],
    ["Yes, please. Do you have these in a nine?", "Let me check in the back.", "Có, cảm ơn. Mẫu này có cỡ chín không?", "Để tôi vào kho kiểm tra."],
    ["Here you go—size nine in black. How do they feel?", "Much better! There's plenty of room for my toes.", "Của bạn đây—cỡ chín màu đen. Bạn thấy thế nào?", "Thoải mái hơn nhiều rồi! Ngón chân có đủ chỗ."],
    ["Do you want to walk around a bit to be sure?", "Sure. Yeah, they're really light and comfortable.", "Bạn có muốn đi thử vài vòng cho chắc không?", "Được. Ừm, giày nhẹ và êm lắm."],
    ["Would you like to take them today?", "Yes, I'll take this pair.", "Bạn muốn lấy đôi này hôm nay luôn chứ?", "Vâng, tôi lấy đôi này."],
    ["Great! I'll bring them to the checkout counter for you.", "Thanks so much.", "Tuyệt vời! Tôi sẽ mang ra quầy thu ngân cho bạn nhé.", "Cảm ơn bạn nhiều."]
  ]],

  // 9. Weekend movie chat (Dễ)
  ['Dễ', [
    ["How was your weekend?", "Pretty good. I stayed home and watched a movie.", "Cuối tuần của bạn thế nào?", "Khá vui. Mình ở nhà xem phim."],
    ["Was it any good?", "Yeah, I'd watch it again.", "Phim có hay không?", "Hay đấy. Mình muốn xem lại."],
    ["What kind of movie was it?", "It was a comedy about a family road trip.", "Đó là thể loại phim gì vậy?", "Phim hài về chuyến đi phượt của một gia đình."],
    ["Oh, I love comedies! What's it called?", "It's called 'Long Way Home'.", "Ồ, mình thích phim hài lắm! Phim tên gì thế?", "Tên là 'Long Way Home'."],
    ["Is it on Netflix?", "Yes, it just came out this week.", "Phim có trên Netflix không?", "Có, phim mới ra tuần này thôi."],
    ["Nice, I'll watch it tonight. Thanks for the tip!", "Hope you enjoy it!", "Hay quá, tối nay mình sẽ xem. Cảm ơn đã gợi ý nhé!", "Chúc bạn xem phim vui vẻ!"]
  ]],

  // 10. Asking for Wi-Fi at a coffee shop (Dễ)
  ['Dễ', [
    ["Excuse me, do you have free Wi-Fi here?", "Yes, we do!", "Xin lỗi, ở đây có Wi-Fi miễn phí không ạ?", "Có bạn nhé!"],
    ["What's the network name?", "It's 'BeanHouse_Guest'.", "Tên mạng Wi-Fi là gì ạ?", "Là 'BeanHouse_Guest' nhé."],
    ["And does it need a password?", "Yes, it's 'freshcoffee', all lowercase.", "Và có cần mật khẩu không ạ?", "Có, là 'freshcoffee', viết thường hết nhé."],
    ["Let me try... Hmm, it's connecting now. Thanks!", "No problem. Let me know if it's slow.", "Để tôi thử... Ừm, đang kết nối rồi. Cảm ơn bạn!", "Không có gì. Nếu mạng chậm cứ báo tôi nhé."],
    ["Is it okay if I study here for an hour?", "Of course! Make yourself comfortable.", "Tôi ngồi học ở đây khoảng một tiếng có ổn không?", "Thoải mái đi bạn! Cứ tự nhiên nhé."],
    ["Thank you! I'll order another drink later.", "Sounds great, take your time.", "Cảm ơn bạn! Lát nữa tôi sẽ gọi thêm nước.", "Tuyệt vời, bạn cứ tự nhiên nhé."]
  ]],

  // 11. Asking for directions to an ATM (Dễ)
  ['Dễ', [
    ["Excuse me, is there an ATM near here?", "Yes, there's one right across the street.", "Xin lỗi, gần đây có cây ATM nào không?", "Có, có một cây ngay bên kia đường."],
    ["Next to the pharmacy?", "Yes, right next to the green sign.", "Cạnh hiệu thuốc phải không?", "Đúng rồi, ngay cạnh bảng hiệu màu xanh lá."],
    ["Do you know if it's open twenty-four hours?", "I think so. It's outside the bank.", "Bạn có biết cây đó có mở 24/24 không?", "Chắc là có. Nó nằm ở bên ngoài ngân hàng."],
    ["Great. Can I cross the street at that light?", "Yes, use the crosswalk right over there.", "Tốt quá. Tôi qua đường ở chỗ đèn giao thông kia được không?", "Được, bạn đi vạch sang đường ngay đằng kia nhé."],
    ["Thanks! I just ran out of cash.", "Happens to me all the time.", "Cảm ơn! Tôi vừa mới hết tiền mặt.", "Mình cũng hay bị vậy suốt."],
    ["Really appreciate your help!", "No problem at all. Take care!", "Cảm ơn bạn đã giúp đỡ nhé!", "Không có gì đâu. Đi cẩn thận nhé!"]
  ]],

  // 12. Buying fruit at a market (Dễ)
  ['Dễ', [
    ["Hi! How much are these mangoes?", "They're two dollars a kilo.", "Chào bạn! Xoài này bao nhiêu tiền một ký vậy?", "Hai đô la một ký bạn nhé."],
    ["Are they sweet?", "Very sweet! They're fresh from this morning.", "Xoài có ngọt không?", "Ngọt lắm! Mới hái sáng nay luôn đấy."],
    ["Nice! Can I get two kilos, please?", "Sure. Would you like ripe ones or slightly firm ones?", "Ngon quá! Cho mình lấy hai ký nhé.", "Được ngay. Bạn muốn lấy quả chín mềm hay hơi cứng một chút?"],
    ["Slightly firm, please. I'll eat them tomorrow.", "Got it. I'll pick the best ones for you.", "Hơi cứng một chút nhé. Ngày mai mình mới ăn.", "Hiểu rồi. Để mình chọn những quả ngon nhất cho bạn."],
    ["Do you also have any bananas?", "Yes, right here. One dollar a bunch.", "Bạn có bán chuối nữa không?", "Có, ngay đây. Một đô la một nải."],
    ["I'll take one bunch too. Here's five dollars.", "Thanks! Here's your bag. Have a good day!", "Cho mình thêm một nải nữa nhé. Năm đô của bạn đây.", "Cảm ơn! Túi của bạn đây. Chúc ngày vui vẻ!"]
  ]],

  // 13. Supermarket checkout (Dễ)
  ['Dễ', [
    ["Hi! Did you find everything you needed?", "Yes, thank you.", "Chào bạn! Bạn đã tìm đủ mọi thứ cần mua chưa?", "Rồi, cảm ơn bạn."],
    ["Would you like a bag for your groceries?", "No thanks, I brought my own bag.", "Bạn có cần túi đựng đồ không?", "Không cần đâu, mình có mang túi riêng rồi."],
    ["Awesome. Do you have a member card?", "Yes, here's my phone number instead.", "Tuyệt vời. Bạn có thẻ thành viên không?", "Có, mình đọc số điện thoại thay thế nhé."],
    ["Got it. Your total is twelve fifty.", "Can I pay with Apple Pay?", "Được rồi. Tổng của bạn là mười hai đô năm mươi.", "Mình thanh toán bằng Apple Pay được không?"],
    ["Of course. Just tap your phone right here.", "Okay, done!", "Được chứ. Bạn chỉ cần chạm điện thoại vào đây.", "Ok, xong rồi!"],
    ["Would you like your receipt?", "Yes, please. Thanks and have a nice day!", "Bạn có muốn lấy hóa đơn không?", "Có, cho mình xin nhé. Cảm ơn và chúc ngày vui vẻ!"]
  ]],

  // 14. Borrowing a pen from a classmate (Dễ)
  ['Dễ', [
    ["Hey, do you have an extra pen I could borrow?", "Sure, here you go.", "Này, bạn có dư cây bút nào cho mình mượn không?", "Có chứ, của bạn đây."],
    ["Thanks! Mine just ran out of ink.", "No worries. Keep it for the whole class.", "Cảm ơn! Bút của mình vừa hết mực.", "Không sao. Bạn cứ dùng cả buổi học đi."],
    ["Wait, what page are we on right now?", "Page forty-two, exercise B.", "Khoan, tụi mình đang học tới trang mấy rồi?", "Trang bốn mươi hai, bài tập B."],
    ["Oh, thanks. Did the teacher mention any homework?", "Not yet. She'll tell us at the end.", "Ồ, cảm ơn nhé. Cô giáo có nhắc bài tập về nhà chưa?", "Chưa. Cuối giờ cô sẽ dặn."],
    ["Great. I'll give your pen back right after class.", "Sounds good!", "Tuyệt. Tan học mình sẽ trả bút cho bạn ngay.", "Ok luôn!"],
    ["You're a lifesaver!", "Haha, anytime!", "Bạn đúng là cứu tinh!", "Haha, có gì đâu!"]
  ]],

  // 15. Talking about the weather (Dễ)
  ['Dễ', [
    ["Wow, it's really hot outside today!", "I know! It feels like thirty-five degrees.", "Trời ơi, hôm nay ngoài trời nóng thật đấy!", "Đúng luôn! Cảm giác phải ba mươi lăm độ ấy."],
    ["Are you walking home later?", "I was planning to, but maybe I'll take a bus.", "Lát nữa bạn định đi bộ về à?", "Mình định thế, nhưng chắc đi xe buýt thôi."],
    ["Good idea. Did you check if it's going to rain tonight?", "Yes, my weather app says heavy rain around six.", "Ý hay đấy. Bạn có xem tối nay trời có mưa không?", "Có, app thời tiết báo mưa to khoảng sáu giờ."],
    ["Oh no, I didn't bring a raincoat!", "You should leave a little early before it starts.", "Thôi chết, mình không mang áo mưa!", "Bạn nên về sớm một chút trước khi mưa."],
    ["Yeah, I'll wrap up my work by five.", "Smart move. Stay cool!", "Ừ, mình sẽ làm xong việc trước năm giờ.", "Quá hợp lý. Giữ mát nhé!"],
    ["Thanks! See you tomorrow morning.", "See you then!", "Cảm ơn! Hẹn gặp bạn sáng mai.", "Hẹn gặp lại nhé!"]
  ]],

  // 16. Meeting a new neighbor (Dễ)
  ['Dễ', [
    ["Hi! I think you just moved in next door.", "Yes! I moved in yesterday. I'm Minh.", "Chào bạn! Hình như bạn mới chuyển tới căn kế bên.", "Đúng rồi! Mình mới dọn vào hôm qua. Mình là Minh."],
    ["Nice to meet you, Minh. I'm Alex.", "Nice to meet you too, Alex!", "Rất vui được gặp Minh. Mình là Alex.", "Mình cũng rất vui được gặp Alex!"],
    ["How's the unpacking going?", "Pretty well, just a few boxes left.", "Việc dọn đồ sao rồi?", "Khá ổn, chỉ còn vài thùng nữa thôi."],
    ["Let me know if you need any help or tools.", "Thanks! Actually, where do we put the trash?", "Nếu cần giúp hay mượn đồ nghề cứ bảo mình nhé.", "Cảm ơn! À, tụi mình bỏ rác ở đâu vậy bạn?"],
    ["There's a trash room on the first floor, next to the stairs.", "Oh, easy to find. Thank you!", "Có phòng rác ở tầng một, ngay cạnh cầu thang ấy.", "Ồ, dễ tìm quá. Cảm ơn bạn nhé!"],
    ["Welcome to the building! See you around.", "Thanks so much! See you around.", "Chào mừng bạn đến tòa nhà! Gặp lại sau nhé.", "Cảm ơn nhiều! Hẹn gặp lại."]
  ]],

  // 17. Ordering breakfast at a diner (Dễ)
  ['Dễ', [
    ["Good morning! Ready to order?", "Good morning! Yes, I'd like the breakfast set, please.", "Chào buổi sáng! Bạn sẵn sàng gọi món chưa?", "Chào buổi sáng! Cho tôi một phần ăn sáng nhé."],
    ["How would you like your eggs?", "Scrambled, please.", "Bạn muốn trứng làm kiểu gì ạ?", "Trứng bác nhé."],
    ["And white toast or whole wheat toast?", "Whole wheat toast, please.", "Bánh mì nướng trắng hay nguyên cám ạ?", "Bánh mì nguyên cám nhé."],
    ["Would you like coffee or orange juice with that?", "A cup of hot black coffee, please.", "Bạn uống cà phê hay nước cam kèm theo ạ?", "Cho tôi một tách cà phê đen nóng nhé."],
    ["Coming right up! Anything else?", "Could I also have a glass of water?", "Có ngay ạ! Bạn cần thêm gì nữa không?", "Cho tôi thêm một ly nước lọc nữa được không?"],
    ["Of course. I'll bring your drinks first.", "Thank you very much!", "Được ngay. Tôi sẽ mang đồ uống ra trước nhé.", "Cảm ơn bạn rất nhiều!"]
  ]],

  // 18. Asking about the next train (Dễ)
  ['Dễ', [
    ["Excuse me, do you have the time?", "Sure, it's ten fifteen.", "Xin lỗi, bạn có biết mấy giờ rồi không?", "Có, mười giờ mười lăm rồi."],
    ["Thanks! When does the next train to the airport leave?", "Let me check the board. At ten twenty-five.", "Cảm ơn! Chuyến tàu tiếp theo đi sân bay mấy giờ chạy?", "Để tôi xem bảng điện tử. Lúc mười giờ hai lăm."],
    ["Which platform is it on?", "Platform three, just down the escalator.", "Tàu ở sân ga số mấy vậy?", "Sân ga số ba, ngay dưới thang cuốn."],
    ["Is it a direct train?", "Yes, it goes straight to Terminal One.", "Đó có phải tàu đi thẳng không?", "Đúng rồi, đi thẳng tới Nhà ga số 1 luôn."],
    ["How long is the ride?", "About thirty minutes.", "Đi mất bao lâu vậy?", "Khoảng ba mươi phút."],
    ["Great, I have plenty of time. Thanks so much!", "You're welcome. Have a safe flight!", "May quá, tôi vẫn còn dư thời gian. Cảm ơn bạn nhiều!", "Không có gì. Chúc bạn bay an toàn!"]
  ]],

  // 19. Buying a movie ticket (Dễ)
  ['Dễ', [
    ["Hi! What movie would you like to see?", "One ticket for the seven o'clock action movie, please.", "Chào bạn! Bạn muốn xem phim nào ạ?", "Cho tôi một vé phim hành động suất bảy giờ nhé."],
    ["Where would you like to sit?", "Somewhere in the middle, if possible.", "Bạn muốn ngồi vị trí nào ạ?", "Ở khu vực giữa nếu còn chỗ nhé."],
    ["Row G, seat eight is open. Does that work?", "Yes, that's perfect!", "Hàng G, ghế số 8 đang trống. Bạn thấy ổn không?", "Vâng, quá ổn luôn!"],
    ["Would you like popcorn or a drink?", "Just a small bottle of water, please.", "Bạn có muốn mua thêm bắp rang hay nước không?", "Chỉ một chai nước suối nhỏ thôi nhé."],
    ["Okay, that's nine dollars total.", "Here you go—ten dollars.", "Vâng, tổng cộng là chín đô la.", "Của bạn đây—mười đô."],
    ["Here's your ticket and one dollar change. Room four is on your left.", "Thanks! Have a good evening.", "Vé của bạn và một đô tiền thừa đây. Phòng số 4 ở bên trái nhé.", "Cảm ơn! Chúc bạn buổi tối vui vẻ."]
  ]],

  // 20. Checking in at a gym (Dễ)
  ['Dễ', [
    ["Hi, welcome! Are you a member here?", "Yes, here's my member card.", "Chào mừng bạn! Bạn là hội viên ở đây phải không?", "Đúng rồi, thẻ hội viên của mình đây."],
    ["Thanks, you're all checked in. Do you need a towel today?", "Yes, please. Just a small one.", "Cảm ơn, bạn đã check-in xong. Hôm nay bạn có cần khăn không?", "Có, cho mình xin một cái khăn nhỏ nhé."],
    ["Here you go. Do you also need a locker key?", "No thanks, I brought my own lock.", "Của bạn đây. Bạn có cần chìa khóa tủ đồ không?", "Không cần đâu, mình có mang ổ khóa riêng."],
    ["Great. The water fountain is near the treadmills.", "Got it. What time do you close tonight?", "Tuyệt. Máy lọc nước ở gần khu máy chạy bộ nhé.", "Mình biết rồi. Tối nay phòng tập đóng cửa mấy giờ?"],
    ["We're open until ten o'clock.", "Nice, I have plenty of time.", "Tụi mình mở cửa tới mười giờ tối.", "Tốt quá, mình có nhiều thời gian."],
    ["Have a great workout!", "Thanks a lot!", "Chúc bạn tập luyện thật sung nhé!", "Cảm ơn bạn nhiều!"]
  ]],

  // 21. Asking for a restaurant recommendation (Dễ)
  ['Dễ', [
    ["Hey, do you know any good places to eat around here?", "Sure! What kind of food do you like?", "Này, bạn có biết quán nào ăn ngon quanh đây không?", "Biết chứ! Bạn thích ăn món gì?"],
    ["I'd love some good Vietnamese or Thai food.", "There's a great Thai place right around the corner.", "Mình thích đồ Việt hoặc đồ Thái ngon.", "Có một quán Thái ngon lắm ngay góc đường kia."],
    ["What's your favorite dish there?", "Their pad thai and green curry are amazing.", "Món tủ của bạn ở đó là gì?", "Pad Thái và cà ri xanh ở đó ngon xuất sắc."],
    ["Is it usually crowded at lunchtime?", "A little bit, so going before twelve is best.", "Buổi trưa ở đó có hay đông không?", "Hơi đông một chút, nên đi trước mười hai giờ là đẹp nhất."],
    ["How are the prices?", "Very reasonable—about eight dollars a meal.", "Giá cả thế nào bạn?", "Rất hợp lý—khoảng tám đô một phần."],
    ["Awesome, I'll check it out today. Thanks!", "Enjoy your lunch!", "Tuyệt vời, hôm nay mình sẽ ghé thử. Cảm ơn nhé!", "Chúc bạn ăn trưa ngon miệng!"]
  ]],

  // 22. Asking for water & napkins at a restaurant (Dễ)
  ['Dễ', [
    ["Excuse me, could we get some water?", "Of course! Ice water or room temperature?", "Xin lỗi, cho chúng tôi xin chút nước được không?", "Được ngay! Nước đá hay nước thường ạ?"],
    ["Two glasses of ice water, please.", "Sure thing. How's your food so far?", "Hai ly nước đá nhé.", "Vâng ạ. Đồ ăn hôm nay các bạn thấy thế nào?"],
    ["Everything is delicious, thank you!", "I'm so glad to hear that.", "Món nào cũng ngon hết, cảm ơn bạn!", "Nghe vậy tôi vui lắm."],
    ["Could we also have some extra napkins?", "No problem, I'll bring them right over.", "Cho chúng tôi thêm ít giấy ăn nữa được không?", "Được chứ, tôi mang ra ngay đây."],
    ["And do you have chili sauce?", "Yes, we have both mild and spicy.", "Và quán có tương ớt không ạ?", "Có ạ, có cả loại cay nhẹ và cay nhiều."],
    ["The spicy one, please. Thank you!", "Coming right up!", "Cho loại cay nhiều nhé. Cảm ơn bạn!", "Có ngay ạ!"]
  ]],

  // 23. Choosing a birthday gift (Dễ)
  ['Dễ', [
    ["Hi! Can I help you find something today?", "Yes, I'm looking for a birthday gift for my sister.", "Chào bạn! Tôi có thể giúp bạn tìm gì hôm nay?", "Vâng, tôi đang tìm quà sinh nhật cho chị gái."],
    ["That's sweet! What does she like?", "She loves tea, candles, and cozy things.", "Dễ thương quá! Chị bạn thích gì?", "Chị ấy thích trà, nến thơm và mấy đồ ấm cúng."],
    ["We have a lovely tea mug and lavender candle set over here.", "Oh, that looks really nice! How much is it?", "Bên này có bộ ly trà và nến hương oải hương xinh lắm.", "Ồ, nhìn đẹp thật đấy! Bộ này bao nhiêu tiền?"],
    ["It's twenty-five dollars.", "That fits my budget. Do you do gift wrapping?", "Hai mươi lăm đô la ạ.", "Đúng tầm ngân sách của mình. Quán có gói quà không?"],
    ["Yes, gift wrapping is free! Would you like a birthday card too?", "Yes, a simple card would be great.", "Có, gói quà miễn phí luôn! Bạn có muốn lấy thêm thiệp sinh nhật không?", "Có, một tấm thiệp đơn giản là tuyệt vời."],
    ["I'll wrap it up for you right now.", "Thank you so much!", "Để tôi gói lại cho bạn ngay nhé.", "Cảm ơn bạn nhiều lắm!"]
  ]],

  // 24. Chatting about a new pet (Dễ)
  ['Dễ', [
    ["Hey! I heard you got a new puppy!", "Yes! I adopted him last weekend.", "Này! Mình nghe nói bạn mới nuôi cún con à!", "Đúng rồi! Mình mới nhận nuôi bé cuối tuần trước."],
    ["Aww, what's his name?", "His name is Milo.", "Ôi dễ thương quá, bé tên gì thế?", "Bé tên là Milo."],
    ["How old is he?", "He's about three months old.", "Bé được mấy tháng rồi?", "Bé được khoảng ba tháng tuổi."],
    ["Is he playful?", "Super playful! He loves chasing tennis balls.", "Bé có nghịch không?", "Nghịch cực kỳ! Bé mê đuổi theo bóng tennis lắm."],
    ["Do you have a picture of him?", "Of course! Here, look at this one.", "Bạn có ảnh của bé không?", "Có chứ! Đây, nhìn tấm này nè."],
    ["Oh my gosh, he's adorable! I have to meet him sometime.", "Definitely! Come over this weekend.", "Trời ơi, cưng xỉu! Hôm nào mình phải qua gặp bé mới được.", "Chắc chắn rồi! Cuối tuần này ghé chơi nhé."]
  ]],

  // 25. Coffee run at the office (Dễ)
  ['Dễ', [
    ["Hey, I'm going to grab a coffee. Do you want anything?", "Oh, that's so nice of you! Yes, please.", "Này, mình sắp đi mua cà phê. Bạn có muốn uống gì không?", "Ồ, bạn chu đáo quá! Có chứ, cảm ơn nhé."],
    ["What would you like?", "An iced latte, please.", "Bạn muốn uống món gì?", "Cho mình một ly latte đá nhé."],
    ["Regular milk or oat milk?", "Oat milk, if they have it.", "Sữa tươi thường hay sữa yến mạch?", "Sữa yến mạch nếu quán có nhé."],
    ["Got it. Do you want it sweet or less sugar?", "Less sugar is great.", "Ok luôn. Bạn uống ngọt hay ít đường?", "Ít đường là chuẩn bài."],
    ["Cool, I'll be back in about ten minutes.", "Thanks! Let me know how much it is so I can pay you back.", "Ok, khoảng mười phút nữa mình về.", "Cảm ơn! Nhớ báo giá để mình gửi lại tiền nhé."],
    ["No rush, I'll text you the receipt.", "You're the best!", "Không vội đâu, lát mình nhắn hóa đơn cho.", "Bạn là số một!"]
  ]],

  // 26. Buying a local SIM card (Dễ)
  ['Dễ', [
    ["Hello! How can I help you today?", "Hi, I need a prepaid SIM card with data.", "Xin chào! Tôi có thể giúp gì cho bạn hôm nay?", "Chào bạn, tôi cần mua một SIM trả trước có gói dữ liệu."],
    ["How long are you staying?", "Just for two weeks.", "Bạn ở đây trong bao lâu ạ?", "Chỉ khoảng hai tuần thôi."],
    ["Then our fifteen-day unlimited data plan is perfect. It's ten dollars.", "Does it include local calls too?", "Vậy gói data không giới hạn 15 ngày rất hợp. Giá là mười đô la.", "Gói đó có bao gồm gọi nội địa không?"],
    ["Yes, fifty minutes of local calls are included.", "Great, I'll take that one.", "Có ạ, tặng kèm năm mươi phút gọi nội địa.", "Tuyệt, tôi lấy gói đó nhé."],
    ["Can I see your passport and your phone?", "Sure, here they are.", "Cho tôi xem hộ chiếu và điện thoại của bạn được không?", "Được chứ, đây ạ."],
    ["All set! Your data is active now.", "Awesome, thank you so much!", "Xong hết rồi! Mạng của bạn đã hoạt động rồi nhé.", "Tuyệt vời, cảm ơn bạn nhiều!"]
  ]],

  // 27. Simple hotel check-in (Dễ)
  ['Dễ', [
    ["Good afternoon! Welcome to Sunny Hotel.", "Hi, I'd like to check in, please.", "Chào buổi chiều! Chào mừng bạn đến khách sạn Sunny.", "Chào bạn, tôi muốn làm thủ tục nhận phòng."],
    ["May I have your name?", "It's Tran Kiet.", "Cho tôi xin tên của bạn được không?", "Tên tôi là Trần Kiệt."],
    ["Got it—one double room for two nights, right?", "Yes, that's right.", "Thấy rồi—một phòng đôi cho hai đêm phải không ạ?", "Đúng rồi ạ."],
    ["Could I see your ID for a moment?", "Sure, here you go.", "Tôi xem giấy tờ tùy thân một lát được không?", "Được chứ, đây ạ."],
    ["Thank you. Here's your key card—room 405 on the fourth floor.", "Thanks! What time is breakfast?", "Cảm ơn bạn. Thẻ phòng của bạn đây—phòng 405 ở tầng bốn.", "Cảm ơn! Bữa sáng phục vụ mấy giờ vậy?"],
    ["Breakfast is from seven to ten in the lobby.", "Great, thanks a lot!", "Bữa sáng từ bảy đến mười giờ ở sảnh chính ạ.", "Tuyệt, cảm ơn bạn nhiều!"]
  ]],

  // 28. Asking at the library (Dễ)
  ['Dễ', [
    ["Hi, can I help you?", "Hi! Is there a quiet study room available?", "Chào bạn, tôi giúp gì được cho bạn?", "Chào bạn! Hiện có phòng tự học yên tĩnh nào trống không?"],
    ["Let me check. Yes, Room B is open right now.", "Great! How long can I use it?", "Để tôi kiểm tra. Có, Phòng B đang trống ngay lúc này.", "Tuyệt! Tôi có thể dùng trong bao lâu?"],
    ["You can book it for up to two hours.", "Two hours is perfect. Do I need my library card?", "Bạn có thể đặt tối đa hai tiếng.", "Hai tiếng là vừa đẹp. Tôi có cần thẻ thư viện không?"],
    ["Yes, just scan it here.", "Okay, done. Does the room have air conditioning?", "Có, bạn chỉ cần quét thẻ ở đây.", "Ok, xong rồi. Phòng đó có điều hòa không ạ?"],
    ["Yes, and there's a whiteboard inside too.", "Awesome! Where is Room B?", "Có, và bên trong còn có bảng trắng nữa.", "Tuyệt vời! Phòng B ở chỗ nào vậy?"],
    ["Go straight past the computers and turn right.", "Thank you so much!", "Bạn đi thẳng qua khu máy tính rồi rẽ phải nhé.", "Cảm ơn bạn rất nhiều!"]
  ]],

  // 29. Picking up a takeout order (Dễ)
  ['Dễ', [
    ["Hi! Are you picking up an order?", "Yes, I ordered online about fifteen minutes ago.", "Chào bạn! Bạn đến lấy đơn mang đi phải không?", "Đúng rồi, mình đặt online khoảng mười lăm phút trước."],
    ["What's the name on the order?", "It's under Kiet.", "Tên đặt đơn là gì bạn nhỉ?", "Tên Kiệt nhé."],
    ["Ah, one grilled chicken salad and a mango smoothie?", "Yes, that's mine!", "À, một salad gà nướng và một sinh tố xoài phải không?", "Đúng, đơn của mình đấy!"],
    ["It's all packed and ready. Do you need utensils?", "Just a fork and a straw, please.", "Đóng gói sẵn sàng hết rồi. Bạn có cần đồ ăn kèm không?", "Cho mình một cái nĩa và ống hút thôi nhé."],
    ["No problem, I'll put them in the bag.", "Thanks! Is the dressing on the side?", "Được ngay, mình bỏ vào túi cho bạn.", "Cảm ơn! Nước sốt để riêng phải không bạn?"],
    ["Yes, it's in the little cup on top. Enjoy your meal!", "Awesome, thank you!", "Đúng rồi, nằm trong hũ nhỏ ở trên cùng. Chúc bạn ngon miệng!", "Tuyệt vời, cảm ơn bạn!"]
  ]],

  // 30. Chatting about daily routines (Dễ)
  ['Dễ', [
    ["What time do you usually wake up on weekdays?", "Usually around six thirty.", "Ngày thường bạn hay thức dậy lúc mấy giờ?", "Thường khoảng sáu rưỡi."],
    ["Whoa, that's early! Do you work out in the morning?", "Sometimes, or I study English for twenty minutes.", "Ồ, sớm thế! Buổi sáng bạn có tập thể dục không?", "Thỉnh thoảng, hoặc mình học tiếng Anh hai mươi phút."],
    ["That's a great habit. What do you have for breakfast?", "Usually oatmeal or eggs with coffee.", "Thói quen tốt quá. Bữa sáng bạn hay ăn gì?", "Thường là yến mạch hoặc trứng kèm cà phê."],
    ["Do you cook dinner after work?", "Yes, I meal-prep on Sundays so weeknights are easy.", "Tan làm bạn có nấu bữa tối không?", "Có, mình chuẩn bị sẵn đồ ăn vào Chủ nhật để tối ngày thường đỡ bận."],
    ["Smart! What time do you usually go to bed?", "I try to sleep by eleven.", "Thông minh đấy! Bạn thường đi ngủ lúc mấy giờ?", "Mình cố gắng ngủ trước mười một giờ."],
    ["I need to copy your routine!", "Start small and it gets super easy!", "Mình phải học theo lịch sinh hoạt của bạn mới được!", "Cứ bắt đầu từ những việc nhỏ là quen ngay ấy mà!"]
  ]],

  // 31. Missing coffee in an order (Trung bình)
  ['Trung bình', [
    ["I think this is our order, but we asked for two coffees.", "Let me check. What did you order exactly?", "Có vẻ đây là đơn của chúng tôi, nhưng chúng tôi gọi hai ly cà phê.", "Để tôi kiểm tra. Cụ thể bạn đã gọi món gì?"],
    ["Two coffees and a blueberry muffin.", "Got it. I'll bring the other coffee right out.", "Hai ly cà phê và một bánh muffin việt quất.", "Tôi hiểu rồi. Tôi sẽ mang ly còn lại ra ngay."],
    ["Was the second coffee iced or hot?", "It was an iced americano with no sugar.", "Ly cà phê thứ hai là đá hay nóng ạ?", "Là americano đá không đường nhé."],
    ["My apologies for the mix-up. Give me just two minutes.", "No worries, it looks really busy in here today.", "Tôi xin lỗi vì sự nhầm lẫn này. Cho tôi hai phút nhé.", "Không sao đâu, hôm nay quán trông đông thật."],
    ["Here's your iced americano, fresh off the bar.", "Thank you! Could we also get a couple of stirrers?", "Americano đá của bạn đây, mới pha xong luôn.", "Cảm ơn! Cho tụi mình thêm vài que khuấy được không?"],
    ["Right here. Sorry again and enjoy your drinks!", "Thanks, appreciate it!", "Ngay đây ạ. Xin lỗi lần nữa và chúc các bạn ngon miệng!", "Cảm ơn bạn nhiều nhé!"]
  ]],

  // 32. Rescheduling a meeting (Trung bình)
  ['Trung bình', [
    ["Something came up. Can we move our meeting to tomorrow?", "Sure. Would ten in the morning work for you?", "Mình có việc đột xuất. Dời cuộc hẹn sang ngày mai được không?", "Được. Mười giờ sáng bạn có tiện không?"],
    ["Ten works. Sorry for the change.", "No worries. See you tomorrow.", "Mười giờ được. Xin lỗi vì phải đổi lịch.", "Không sao. Hẹn gặp bạn ngày mai."],
    ["Should we keep the same Zoom link?", "Yes, I'll update the calendar invite with the same link.", "Tụi mình giữ nguyên link Zoom cũ nhé?", "Ừ, mình sẽ cập nhật lịch mời với link cũ."],
    ["Will we still need a full hour?", "Probably thirty minutes is enough if we review the slides first.", "Mình vẫn cần đủ một tiếng chứ?", "Chắc ba mươi phút là đủ nếu tụi mình xem trước slide."],
    ["Good point. I'll send the updated slides tonight.", "Awesome, I'll take a look before ten.", "Hợp lý. Tối nay mình sẽ gửi bản slide mới.", "Tuyệt, mình sẽ xem trước mười giờ."],
    ["Thanks for being flexible!", "Anytime. Talk tomorrow!", "Cảm ơn bạn đã linh động nhé!", "Không có gì. Mai nói chuyện nhé!"]
  ]],

  // 33. Clarifying a deadline (Trung bình)
  ['Trung bình', [
    ["Sorry, I didn't catch the last part.", "No problem. I said we need it by Friday.", "Xin lỗi, mình không nghe kịp phần cuối.", "Không sao. Mình nói là chúng ta cần nó trước hoặc trong thứ Sáu."],
    ["Do you mean Friday morning or the end of the day?", "Any time before five is fine.", "Ý bạn là sáng thứ Sáu hay cuối ngày?", "Lúc nào trước năm giờ cũng được."],
    ["Should I send it by email or upload it to Drive?", "Upload it to the shared folder and drop the link in chat.", "Mình gửi qua email hay tải lên Drive?", "Tải lên thư mục dùng chung rồi gửi link vào nhóm chat nhé."],
    ["Got it. Do you need the raw files or just the final PDF?", "Just the final PDF is fine for now.", "Hiểu rồi. Bạn cần file gốc hay chỉ bản PDF hoàn chỉnh?", "Tạm thời chỉ cần bản PDF hoàn chỉnh thôi."],
    ["Okay, I'll double-check all the numbers before uploading.", "Sounds great. Let me know if anything is unclear.", "Ok, mình sẽ kiểm tra lại hết số liệu trước khi tải lên.", "Tuyệt. Có gì chưa rõ cứ nhắn mình nhé."],
    ["Will do. Thanks for clarifying!", "You're welcome!", "Nhất trí. Cảm ơn bạn đã làm rõ nhé!", "Không có gì!"]
  ]],

  // 34. Picking up a package (Trung bình)
  ['Trung bình', [
    ["Hi, I'm here to pick up a package.", "May I have the name on the package?", "Chào bạn, tôi đến nhận một bưu kiện.", "Cho tôi xin tên ghi trên bưu kiện được không?"],
    ["It's under Linh Nguyen. Do you need my ID?", "Yes, please. Then I'll grab it for you.", "Tên Linh Nguyen. Bạn có cần xem giấy tờ của tôi không?", "Có, cho tôi xem nhé. Rồi tôi sẽ lấy bưu kiện cho bạn."],
    ["Here's my ID. I got a text saying it arrived this morning.", "Thanks. Give me a second to check the shelf.", "Giấy tờ của tôi đây. Tôi nhận được tin nhắn báo hàng tới sáng nay.", "Cảm ơn. Chờ tôi một giây kiểm tra trên kệ nhé."],
    ["Found it! It's a medium brown box—is it fragile?", "Yes, it has glassware inside, so thanks for being careful.", "Thấy rồi! Hộp nâu cỡ vừa—đồ bên trong có dễ vỡ không?", "Có, bên trong là đồ thủy tinh, cảm ơn bạn đã cẩn thận."],
    ["Could you sign right here on the tablet?", "Sure, all signed.", "Bạn ký xác nhận ngay đây trên máy tính bảng giúp tôi nhé.", "Được rồi, tôi ký xong rồi."],
    ["Here's your box. Have a great day!", "Thank you so much!", "Hộp của bạn đây. Chúc bạn một ngày tốt lành!", "Cảm ơn bạn nhiều!"]
  ]],

  // 35. Fixing a microphone issue on a call (Trung bình)
  ['Trung bình', [
    ["Hey, your microphone is on, but I can't hear you.", "Let me switch to my headset. How about now?", "Mic của bạn đang bật nhưng mình không nghe thấy.", "Để mình chuyển sang tai nghe. Bây giờ thì sao?"],
    ["Much better. Could you start that sentence again?", "Sure. I was talking about our plan for next week.", "Rõ hơn nhiều rồi. Bạn nói lại câu đó được không?", "Được chứ. Mình đang nói về kế hoạch tuần sau."],
    ["Wait, there's a tiny echo on your side.", "Oh, let me mute my laptop speakers. Better?", "Khoan, bên bạn hơi bị vọng tiếng một chút.", "Ồ, để mình tắt loa laptop. Đỡ hơn chưa?"],
    ["Yes, crystal clear now!", "Awesome. Can you see my shared screen too?", "Rồi, nghe rõ mồn một luôn!", "Tuyệt. Bạn có thấy màn hình mình đang chia sẻ không?"],
    ["Yep, I see the timeline slide.", "Perfect, let's walk through the three milestones.", "Có, mình thấy slide tiến độ rồi.", "Chuẩn rồi, mình cùng đi qua ba cột mốc nhé."],
    ["Sounds good, go ahead!", "Great, starting with phase one...", "Ok, bạn nói tiếp đi!", "Tuyệt, bắt đầu với giai đoạn một nhé..."]
  ]],

  // 36. Splitting the bill (Trung bình)
  ['Trung bình', [
    ["Could we split the bill?", "Of course. Do you want to pay separately?", "Chúng tôi chia hóa đơn được không?", "Được chứ. Các bạn muốn thanh toán riêng à?"],
    ["Actually, could you just split it in half?", "Sure. I'll bring the card reader over.", "Hay bạn chia đôi hóa đơn giúp chúng tôi nhé?", "Được. Tôi sẽ mang máy quẹt thẻ qua."],
    ["Is the service charge already included?", "Yes, a ten percent service charge is included.", "Phí phục vụ đã tính sẵn trong hóa đơn chưa ạ?", "Rồi ạ, đã bao gồm 10% phí phục vụ."],
    ["Good to know. Here's the first card.", "Great, first half is approved. Ready for the second?", "Biết vậy thì tốt. Thẻ đầu tiên đây ạ.", "Xong, nửa đầu đã thanh toán. Sẵn sàng cho thẻ thứ hai chưa?"],
    ["Yes, here you go. Could we get a paper receipt?", "Of course, printing it now.", "Vâng, đây ạ. Cho chúng tôi xin hóa đơn giấy nhé.", "Được ngay, tôi đang in đây."],
    ["Here you are. Thanks for dining with us!", "Everything was lovely, thank you!", "Của bạn đây. Cảm ơn các bạn đã dùng bữa tại quán!", "Mọi thứ đều tuyệt vời, cảm ơn bạn!"]
  ]],

  // 37. Turning in a found wallet (Trung bình)
  ['Trung bình', [
    ["I found this wallet on the sidewalk. Is there a lost and found?", "Yes, you can leave it with me at the front desk.", "Tôi nhặt được ví này trên vỉa hè. Ở đây có chỗ nhận đồ thất lạc không?", "Có. Bạn có thể gửi lại cho tôi ở quầy lễ tân."],
    ["Great. Should I leave my phone number?", "That would help. Thank you for bringing it in.", "Tốt quá. Tôi có nên để lại số điện thoại không?", "Vậy thì tốt. Cảm ơn bạn đã mang ví đến."],
    ["Where exactly did you find it?", "Right outside the coffee shop near the crosswalk.", "Cụ thể bạn nhặt được nó ở đâu vậy?", "Ngay bên ngoài quán cà phê gần vạch sang đường."],
    ["Got it, I'll log the time and location.", "I didn't open it, so everything should still be inside.", "Tôi hiểu rồi, tôi sẽ ghi lại giờ và địa điểm.", "Tôi chưa mở ra đâu, nên chắc mọi thứ vẫn còn nguyên bên trong."],
    ["We'll check for an ID so we can contact the owner.", "Hopefully they come back looking for it soon.", "Chúng tôi sẽ kiểm tra giấy tờ để liên hệ chủ nhân.", "Hy vọng họ sớm quay lại tìm."],
    ["Thanks again for being so honest!", "Happy to help. Have a good day!", "Cảm ơn bạn lần nữa vì sự trung thực nhé!", "Giúp được là vui rồi. Chúc bạn ngày tốt lành!"]
  ]],

  // 38. Exchanging a shirt (Trung bình)
  ['Trung bình', [
    ["Hi, I bought this shirt yesterday, but it doesn't fit.", "No problem. Do you have the receipt?", "Chào bạn, hôm qua mình mua chiếc áo này nhưng mặc không vừa.", "Không sao ạ. Bạn có giữ hóa đơn không?"],
    ["Yes, right here. The tag is still on too.", "Great. Would you like a refund or an exchange?", "Có, ngay đây. Mác áo vẫn còn nguyên nhé.", "Tốt quá. Bạn muốn hoàn tiền hay đổi cỡ khác ạ?"],
    ["I'd like to exchange it for a medium, please.", "Let me check if we have medium in navy blue.", "Mình muốn đổi sang cỡ M nhé.", "Để tôi kiểm tra xem màu xanh navy còn cỡ M không."],
    ["Lucky! We have one medium left. Want to try it on?", "Yes, just to be sure. Where are the fitting rooms?", "May quá! Còn đúng một chiếc cỡ M. Bạn muốn thử không?", "Có, cho chắc ăn. Phòng thử đồ ở đâu vậy?"],
    ["Right at the back on the left.", "Thanks! ... Yep, this fits much better!", "Ngay phía cuối bên trái ạ.", "Cảm ơn! ... Ừ, chiếc này vừa hơn hẳn!"],
    ["Awesome, I'll update your receipt and you're all set.", "Thanks so much for your help!", "Tuyệt vời, tôi cập nhật lại hóa đơn là xong ngay.", "Cảm ơn bạn nhiều vì đã hỗ trợ!"]
  ]],

  // 39. Booking a dinner table by phone (Trung bình)
  ['Trung bình', [
    ["Good afternoon, Harbor Bistro. How may I help you?", "Hi, I'd like to book a table for tonight.", "Chào buổi chiều, nhà hàng Harbor Bistro xin nghe. Tôi giúp gì được cho bạn?", "Chào bạn, tôi muốn đặt bàn cho tối nay."],
    ["Sure! For how many people and what time?", "For four people at seven thirty, please.", "Được ạ! Cho mấy người và lúc mấy giờ ạ?", "Cho bốn người lúc bảy giờ ba mươi nhé."],
    ["Let me check... We have a table indoors or on the patio.", "Indoors, please—it might rain tonight.", "Để tôi kiểm tra... Quán còn bàn trong nhà hoặc ngoài sân.", "Trong nhà nhé—tối nay trời có thể mưa."],
    ["Got it. Any food allergies or special requests?", "One of us is vegetarian, if that's okay.", "Hiểu rồi. Có ai bị dị ứng đồ ăn hay yêu cầu đặc biệt không ạ?", "Nhóm tôi có một người ăn chay, có ổn không?"],
    ["Of course, we have plenty of vegetarian dishes. May I have your name?", "It's Kiet Tran, and my phone number ends in 720.", "Được chứ, quán có rất nhiều món chay. Cho tôi xin tên bạn nhé.", "Tên tôi là Kiệt Trần, số điện thoại đuôi 720."],
    ["All confirmed for four at seven thirty. See you tonight!", "Thank you! See you then.", "Đã xác nhận bàn bốn người lúc bảy rưỡi. Hẹn gặp tối nay ạ!", "Cảm ơn bạn! Hẹn gặp lại."]
  ]],

  // 40. Delayed luggage at the airport (Trung bình)
  ['Trung bình', [
    ["Excuse me, my suitcase didn't come out on the belt.", "I'm sorry to hear that. May I see your boarding pass and bag tag?", "Xin lỗi, vali của tôi không thấy chạy ra trên băng chuyền.", "Rất tiếc vì sự cố này. Cho tôi xem thẻ lên máy bay và tem hành lý nhé."],
    ["Here they are. It's a dark gray hard-shell suitcase.", "Let me scan the barcode and track it in our system.", "Đây ạ. Nó là vali vỏ cứng màu xám đậm.", "Để tôi quét mã vạch và kiểm tra trên hệ thống."],
    ["Good news—it's on the next flight, arriving in two hours.", "Oh, what a relief! Can you deliver it to my hotel?", "Tin vui đây—vali đang ở chuyến bay kế tiếp, hai tiếng nữa sẽ tới.", "Ồ, nhẹ cả người! Các bạn có thể giao về khách sạn giúp tôi không?"],
    ["Yes, of course. Could you write your hotel address and phone number here?", "Sure, I'm staying at the Grand Hotel downtown.", "Được chứ ạ. Bạn ghi địa chỉ khách sạn và số điện thoại vào đây giúp tôi nhé.", "Được, tôi ở khách sạn Grand ở trung tâm."],
    ["We'll text you as soon as the driver leaves the airport.", "Roughly what time should I expect it?", "Chúng tôi sẽ nhắn tin ngay khi tài xế rời sân bay.", "Khoảng mấy giờ thì tôi nhận được ạ?"],
    ["Likely before nine tonight. Here's your reference number.", "Thank you for sorting this out so quickly!", "Chắc trước chín giờ tối nay. Mã hồ sơ của bạn đây ạ.", "Cảm ơn bạn đã xử lý nhanh gọn nhé!"]
  ]]
];
