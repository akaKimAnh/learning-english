const weeklyVideoUrls = {
  2: "https://www.youtube.com/watch?v=wOc0YY_FrqY",
  3: "https://www.youtube.com/watch?v=3Tu1jN65slw",
  4: "https://www.youtube.com/watch?v=8wYeZzmnjEw",
  5: "https://www.youtube.com/watch?v=4zXys7i8Zrc",
  6: "https://www.youtube.com/watch?v=PLhAzAymMsY",
  7: "https://www.youtube.com/watch?v=QWBwCoecvkM",
  8: "https://www.youtube.com/watch?v=MI3S3kdkofo",
  9: "https://www.youtube.com/watch?v=i2kbZXoT34Q",
  10: "https://www.youtube.com/watch?v=PldEOp3upQc",
  11: "https://www.youtube.com/watch?v=Sq2SDdz1i8U",
  12: "https://www.youtube.com/watch?v=D7d3ycszTMI",
  13: "https://www.youtube.com/watch?v=cf0_KQQeTjc",
  14: "https://www.youtube.com/watch?v=wtl5UrrgU8c",
  15: "https://www.youtube.com/watch?v=lwuk7vq8Yfo",
  16: "https://www.youtube.com/watch?v=6Y8qOFs4HUA",
  17: "https://www.youtube.com/watch?v=b9y5t2ynZAY",
  18: "https://www.youtube.com/watch?v=_NY-Mw97UsU",
  19: "https://www.youtube.com/watch?v=Ed2A7iE_uvE",
  20: "https://www.youtube.com/watch?v=kXPLgh-TLnE",
  21: "https://www.youtube.com/watch?v=k0d_H7RlUNs",
  22: "https://www.youtube.com/watch?v=e4kYvMEQU3w",
  23: "https://www.youtube.com/watch?v=DvPhO3I_02g",
  24: "https://www.youtube.com/watch?v=v3Bcy9IVr_Y",
};

const phraseIpa = {
  "I am learning this topic today.": "/aɪ əm ˈlɜːrnɪŋ ðɪs ˈtɑːpɪk təˈdeɪ/",
  "The main goal is clear communication.": "/ðə meɪn ɡoʊl ɪz klɪr kəˌmjuːnɪˈkeɪʃən/",
  "I will practice for 20 minutes.": "/aɪ wɪl ˈpræktɪs fər ˈtwenti ˈmɪnɪts/",
  "What does this word mean?": "/wʌt dʌz ðɪs wɜːrd miːn/",
  "Could you say that again?": "/kʊd ju seɪ ðæt əˈɡen/",
  "Let me check the pronunciation.": "/let mi tʃek ðə prəˌnʌnsiˈeɪʃən/",
  "Listen and repeat.": "/ˈlɪsən ənd rɪˈpiːt/",
  "Please speak more slowly.": "/pliːz spiːk mɔːr ˈsloʊli/",
  "I will try that sentence again.": "/aɪ wɪl traɪ ðæt ˈsentəns əˈɡen/",
  "Could you help me with this?": "/kʊd ju help mi wɪð ðɪs/",
  "I would like to share an update.": "/aɪ wʊd laɪk tə ʃer ən ˈʌpdeɪt/",
  "What do you think about this idea?": "/wʌt də ju θɪŋk əˈbaʊt ðɪs aɪˈdiːə/",
  "Here is my progress so far.": "/hɪr ɪz maɪ ˈprɑːɡres soʊ fɑːr/",
  "The next step is to...": "/ðə nekst step ɪz tə/",
  "I need a little more time to finish.": "/aɪ niːd ə ˈlɪtl mɔːr taɪm tə ˈfɪnɪʃ/",
  "Could you give me some feedback?": "/kʊd ju ɡɪv mi sʌm ˈfiːdbæk/",
  "One thing I can improve is...": "/wʌn θɪŋ aɪ kən ɪmˈpruːv ɪz/",
  "I understand the correction.": "/aɪ ˌʌndərˈstænd ðə kəˈrekʃən/",
  "To sum up, I learned...": "/tə sʌm ʌp aɪ lɜːrnd/",
  "I can use this in my work.": "/aɪ kən juːz ðɪs ɪn maɪ wɜːrk/",
  "I am ready for the next week.": "/aɪ əm ˈredi fər ðə nekst wiːk/",
  "How was your weekend?": "/haʊ wəz jʊr ˈwiːkend/",
  "Let us get started.": "/let ʌs ɡet ˈstɑːrtɪd/",
  "I see your point, but I have a concern.": "/aɪ siː jʊr pɔɪnt bət aɪ hæv ə kənˈsɜːrn/",
  "Would you like to add anything?": "/wʊd ju laɪk tə æd ˈeniθɪŋ/",
  "Could we reschedule our meeting to Thursday?": "/kʊd wiː ˌriːˈskedʒuːl aʊər ˈmiːtɪŋ tə ˈθɜːrzdeɪ/",
};

const vocabularyByMonth = [
  [
    ["team", "/tiːm/", "đội nhóm"], ["meeting", "/ˈmiːtɪŋ/", "cuộc họp"], ["report", "/rɪˈpɔːrt/", "báo cáo"],
    ["deadline", "/ˈdedlaɪn/", "hạn chót"], ["task", "/tæsk/", "nhiệm vụ"], ["schedule", "/ˈskedʒuːl/", "lịch trình"],
    ["email", "/ˈiːmeɪl/", "email"], ["file", "/faɪl/", "tệp"], ["project", "/ˈprɑːdʒekt/", "dự án"],
    ["office", "/ˈɔːfɪs/", "văn phòng"], ["manager", "/ˈmænɪdʒər/", "quản lý"], ["colleague", "/ˈkɑːliːɡ/", "đồng nghiệp"],
  ],
  [
    ["request", "/rɪˈkwest/", "yêu cầu"], ["confirm", "/kənˈfɜːrm/", "xác nhận"], ["available", "/əˈveɪləbl/", "có sẵn"],
    ["attach", "/əˈtætʃ/", "đính kèm"], ["forward", "/ˈfɔːrwərd/", "chuyển tiếp"], ["reply", "/rɪˈplaɪ/", "phản hồi"],
    ["reschedule", "/ˌriːˈskedʒuːl/", "đổi lịch"], ["cancel", "/ˈkænsl/", "hủy"], ["appointment", "/əˈpɔɪntmənt/", "cuộc hẹn"],
    ["polite", "/pəˈlaɪt/", "lịch sự"], ["purpose", "/ˈpɜːrpəs/", "mục đích"], ["update", "/ˈʌpdeɪt/", "cập nhật"],
  ],
  [
    ["introduce", "/ˌɪntrəˈduːs/", "giới thiệu"], ["opinion", "/əˈpɪnjən/", "ý kiến"], ["agree", "/əˈɡriː/", "đồng ý"],
    ["concern", "/kənˈsɜːrn/", "băn khoăn"], ["discuss", "/dɪˈskʌs/", "thảo luận"], ["suggest", "/səˈdʒest/", "gợi ý"],
    ["agenda", "/əˈdʒendə/", "chương trình họp"], ["decision", "/dɪˈsɪʒn/", "quyết định"], ["action", "/ˈækʃn/", "hành động"],
    ["present", "/prɪˈzent/", "trình bày"], ["clarify", "/ˈklærəfaɪ/", "làm rõ"], ["summarize", "/ˈsʌməraɪz/", "tóm tắt"],
  ],
  [
    ["data", "/ˈdeɪtə/", "dữ liệu"], ["result", "/rɪˈzʌlt/", "kết quả"], ["target", "/ˈtɑːrɡɪt/", "mục tiêu"],
    ["increase", "/ɪnˈkriːs/", "tăng"], ["decrease", "/dɪˈkriːs/", "giảm"], ["trend", "/trend/", "xu hướng"],
    ["issue", "/ˈɪʃuː/", "vấn đề"], ["impact", "/ˈɪmpækt/", "tác động"], ["solution", "/səˈluːʃn/", "giải pháp"],
    ["risk", "/rɪsk/", "rủi ro"], ["progress", "/ˈprɑːɡres/", "tiến độ"], ["priority", "/praɪˈɔːrəti/", "ưu tiên"],
  ],
  [
    ["experience", "/ɪkˈspɪriəns/", "kinh nghiệm"], ["strength", "/streŋθ/", "điểm mạnh"], ["skill", "/skɪl/", "kỹ năng"],
    ["achievement", "/əˈtʃiːvmənt/", "thành tựu"], ["challenge", "/ˈtʃælɪndʒ/", "thách thức"], ["improve", "/ɪmˈpruːv/", "cải thiện"],
    ["responsibility", "/rɪˌspɑːnsəˈbɪləti/", "trách nhiệm"], ["leadership", "/ˈliːdərʃɪp/", "khả năng lãnh đạo"], ["confident", "/ˈkɑːnfɪdənt/", "tự tin"],
    ["audience", "/ˈɔːdiəns/", "khán giả"], ["visual", "/ˈvɪʒuəl/", "hình ảnh trực quan"], ["question", "/ˈkwestʃən/", "câu hỏi"],
  ],
  [
    ["negotiate", "/nɪˈɡoʊʃieɪt/", "đàm phán"], ["partner", "/ˈpɑːrtnər/", "đối tác"], ["customer", "/ˈkʌstəmər/", "khách hàng"],
    ["complaint", "/kəmˈpleɪnt/", "khiếu nại"], ["empathy", "/ˈempəθi/", "sự đồng cảm"], ["resolve", "/rɪˈzɑːlv/", "giải quyết"],
    ["quality", "/ˈkwɑːləti/", "chất lượng"], ["maintain", "/meɪnˈteɪn/", "duy trì"], ["support", "/səˈpɔːrt/", "hỗ trợ"],
    ["feedback", "/ˈfiːdbæk/", "phản hồi"], ["professional", "/prəˈfeʃənl/", "chuyên nghiệp"], ["opportunity", "/ˌɑːpərˈtuːnəti/", "cơ hội"],
  ],
];

const pronunciationTips = [
  { title: "Nối âm phụ âm + nguyên âm", example: "pick it up → /pɪkɪtʌp/", detail: "Âm cuối của từ trước nối liền với nguyên âm đầu của từ sau." },
  { title: "Nuốt âm trong câu hỏi", example: "What does → /wʌdʌz/", detail: "Âm /t/ thường rất nhẹ hoặc biến mất khi đứng giữa các âm khác." },
  { title: "Giảm âm từ chức năng", example: "and → /ən/ · to → /tə/", detail: "Không nhấn mạnh and, to, for; đọc nhẹ để câu tự nhiên hơn." },
  { title: "Nối âm trong câu dài", example: "Could you → /kʊdʒə/", detail: "Âm /d/ nối với /j/ tạo thành âm /dʒ/ trong lời nói nhanh." },
  { title: "Giảm âm want to", example: "want to → /ˈwɑːnə/ (thân mật)", detail: "Dùng trong hội thoại thân mật; khi nói trang trọng vẫn phát âm đầy đủ." },
  { title: "Nuốt âm phụ âm cuối", example: "next week → /neks wiːk/", detail: "Giữ nhịp câu, không cần bật quá mạnh mọi phụ âm cuối." },
  { title: "Nhấn từ quan trọng", example: "I can USE this in my WORK.", detail: "Nhấn động từ và từ khóa; các từ nhỏ đọc nhanh và nhẹ hơn." },
];

const weeklyPhraseSets = [
  ["I am learning this topic today.", "The main goal is clear communication.", "I will practice for 20 minutes."],
  ["What does this word mean?", "Could you say that again?", "Let me check the pronunciation."],
  ["Listen and repeat.", "Please speak more slowly.", "I will try that sentence again."],
  ["Could you help me with this?", "I would like to share an update.", "What do you think about this idea?"],
  ["Here is my progress so far.", "The next step is to...", "I need a little more time to finish."],
  ["Could you give me some feedback?", "One thing I can improve is...", "I understand the correction."],
  ["To sum up, I learned...", "I can use this in my work.", "I am ready for the next week."],
  ["Could you help me with this?", "Please speak more slowly.", "I will practice for 20 minutes."],
  ["I would like to share an update.", "Here is my progress so far.", "Could you say that again?"],
  ["What does this word mean?", "I understand the correction.", "Let me check the pronunciation."],
  ["What do you think about this idea?", "One thing I can improve is...", "I can use this in my work."],
  ["The next step is to...", "Could you give me some feedback?", "I will try that sentence again."],
  ["How was your weekend?", "Let us get started.", "I see your point, but I have a concern."],
  ["Would you like to add anything?", "To sum up, I learned...", "Could we reschedule our meeting to Thursday?"],
  ["I am learning this topic today.", "What do you think about this idea?", "Please speak more slowly."],
  ["Could you say that again?", "I would like to share an update.", "I need a little more time to finish."],
  ["Here is my progress so far.", "Could you give me some feedback?", "The main goal is clear communication."],
  ["The next step is to...", "I understand the correction.", "I am ready for the next week."],
  ["I will practice for 20 minutes.", "What does this word mean?", "Could you help me with this?"],
  ["Let me check the pronunciation.", "One thing I can improve is...", "I can use this in my work."],
  ["Listen and repeat.", "I will try that sentence again.", "Could you give me some feedback?"],
  ["What do you think about this idea?", "Here is my progress so far.", "To sum up, I learned..."],
  ["I am learning this topic today.", "Could you say that again?", "I understand the correction."],
  ["The main goal is clear communication.", "I would like to share an update.", "I am ready for the next week."],
];

export function createDailyLessons(week) {
  const weeklyVideoUrl = weeklyVideoUrls[week.id];
  const lessons = [
    { title: "Làm quen chủ đề", goal: `Hiểu bối cảnh và mục tiêu của tuần ${week.id}.`, keywords: `${week.title} English beginner lesson`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=2pxrDWjEBoE", phrases: ["I am learning this topic today.", "The main goal is clear communication.", "I will practice for 20 minutes."], ipa: [phraseIpa["I am learning this topic today."], phraseIpa["The main goal is clear communication."], phraseIpa["I will practice for 20 minutes."]], homework: "Viết 3 câu giới thiệu mục tiêu học tuần này hoặc ghi âm 30 giây." },
    { title: "Từ khóa cốt lõi", goal: "Nhận diện và phát âm đúng nhóm từ quan trọng.", keywords: `${week.title} vocabulary pronunciation workplace English`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=q7SAt9h4sd0", phrases: ["What does this word mean?", "Could you say that again?", "Let me check the pronunciation."], ipa: [phraseIpa["What does this word mean?"], phraseIpa["Could you say that again?"], phraseIpa["Let me check the pronunciation."]], homework: "Chọn 5 từ mới, viết nghĩa tiếng Việt và ghi âm từng từ trong một câu." },
    { title: "Nghe và bắt chước", goal: "Bắt nhịp, trọng âm và ngữ điệu từ video mẫu.", keywords: `${week.title} listening shadowing English practice`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=MrrxN6GZJaU", phrases: ["Listen and repeat.", "Please speak more slowly.", "I will try that sentence again."], ipa: [phraseIpa["Listen and repeat."], phraseIpa["Please speak more slowly."], phraseIpa["I will try that sentence again."]], homework: "Ghi âm 60 giây bắt chước một đoạn trong video, sau đó ghi lại một lỗi cần sửa." },
    { title: "Mẫu câu công sở", goal: "Dùng mẫu câu vào một tình huống làm việc thật.", keywords: `${week.title} business English phrases office conversation`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=NtTJ5Es4I9M", phrases: ["Could you help me with this?", "I would like to share an update.", "What do you think about this idea?"], ipa: [phraseIpa["Could you help me with this?"], phraseIpa["I would like to share an update."], phraseIpa["What do you think about this idea?"]], homework: "Viết một đoạn hội thoại 6 câu giữa bạn và đồng nghiệp về chủ đề tuần." },
    { title: "Thực hành nhiệm vụ", goal: "Hoàn thành nhiệm vụ chính của tuần với đầu ra cụ thể.", keywords: `${week.title} English speaking task for work`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=1AmS9h8g3E4", phrases: ["Here is my progress so far.", "The next step is to...", "I need a little more time to finish."], ipa: [phraseIpa["Here is my progress so far."], phraseIpa["The next step is to..."], phraseIpa["I need a little more time to finish."]], homework: week.actionTask },
    { title: "Phản hồi và sửa lỗi", goal: "Nghe lại phần nói, tự sửa một lỗi phát âm hoặc ngữ pháp.", keywords: `${week.title} English speaking correction feedback`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=2oC-dXJUYqY", phrases: ["Could you give me some feedback?", "One thing I can improve is...", "I understand the correction."], ipa: [phraseIpa["Could you give me some feedback?"], phraseIpa["One thing I can improve is..."], phraseIpa["I understand the correction."]], homework: "Ghi âm lại bài hôm qua sau khi sửa lỗi; viết 2 câu mô tả sự tiến bộ." },
    { title: "Tổng kết tuần", goal: "Tự kiểm tra khả năng dùng kiến thức mà không nhìn tài liệu.", keywords: `${week.title} English review quiz workplace`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=dEcr9M0xKE4", phrases: ["To sum up, I learned...", "I can use this in my work.", "I am ready for the next week."], ipa: [phraseIpa["To sum up, I learned..."], phraseIpa["I can use this in my work."], phraseIpa["I am ready for the next week."]], homework: "Nói 2 phút tổng kết tuần, sau đó nhấn ‘Đánh dấu hoàn thành’ ở cuối trang." },
  ];

  return lessons.map((lesson, index) => ({
    ...lesson,
    phrases: weeklyPhraseSets[week.id - 1].slice(index % 3).concat(weeklyPhraseSets[week.id - 1].slice(0, index % 3)),
    ipa: weeklyPhraseSets[week.id - 1].map((phrase) => phraseIpa[phrase]),
    vocabulary: vocabularyByMonth[week.month - 1].slice(((week.week - 1) * 3 + index * 3) % 12, ((week.week - 1) * 3 + index * 3) % 12 + 3),
    pronunciationTip: pronunciationTips[index],
  }));
}

export function getAllDailyLessons(weeks) {
  return weeks.map((week) => ({ weekId: week.id, days: createDailyLessons(week) }));
}
