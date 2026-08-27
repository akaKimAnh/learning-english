export const MONTHS = [
  { id: 1, label: "Tháng 1", title: "Phát âm & văn phòng", accent: "emerald" },
  { id: 2, label: "Tháng 2", title: "Ngữ pháp & email", accent: "sky" },
  { id: 3, label: "Tháng 3", title: "Small talk & họp", accent: "violet" },
  { id: 4, label: "Tháng 4", title: "Báo cáo & tài liệu", accent: "amber" },
  { id: 5, label: "Tháng 5", title: "Phỏng vấn & trình bày", accent: "rose" },
  { id: 6, label: "Tháng 6", title: "Thực chiến doanh nghiệp", accent: "orange" },
];

const lessonGroups = [
  [
    ["Nền tảng IPA", "Nhận diện 12 nguyên âm đơn và khẩu hình cơ bản.", "Âm /i:/ trong team kéo dài hơn âm /ɪ/ trong sit.", "Luyện đọc 20 từ có /i:/ và /ɪ/, tự ghi âm 1 phút.", "IPA, nguyên âm"],
    ["Phụ âm & nối âm", "Phát âm rõ phụ âm cuối và làm quen nối âm tự nhiên.", "Please send it - Vui lòng gửi nó.", "Đọc to 10 câu công sở, đánh dấu 5 phụ âm cuối dễ quên.", "Phụ âm, nối âm"],
    ["Trọng âm từ và câu", "Biết nhấn đúng từ khóa để câu nói dễ hiểu hơn.", "I NEED the report today. - Tôi cần báo cáo hôm nay.", "Ghi âm cùng một câu với 3 vị trí trọng âm khác nhau.", "Trọng âm"],
    ["Chào hỏi đồng nghiệp", "Tự tin giới thiệu bản thân và bắt chuyện trong văn phòng.", "Nice to meet you. I am in the Marketing team. - Rất vui được gặp bạn.", "Quay video giới thiệu bản thân 60 giây trong bối cảnh ngày đầu đi làm.", "Chào hỏi, giới thiệu"],
  ],
  [
    ["Thiết bị văn phòng", "Gọi tên và mô tả các thiết bị thường gặp.", "Could you pass me the stapler? - Bạn đưa tôi chiếc dập ghim được không?", "Tạo danh sách 15 từ về bàn làm việc và đọc thành tiếng.", "Thiết bị, vật dụng"],
    ["Thời gian biểu công việc", "Nói về lịch làm việc, thời hạn và cuộc hẹn.", "The meeting starts at 9 a.m. - Cuộc họp bắt đầu lúc 9 giờ sáng.", "Nói 8 câu mô tả lịch ngày mai của bạn bằng tiếng Anh.", "Thời gian, lịch"],
    ["Mô tả công việc", "Giới thiệu nhiệm vụ và trách nhiệm trong vai trò của bạn.", "I am responsible for customer support. - Tôi phụ trách hỗ trợ khách hàng.", "Viết và nói đoạn mô tả công việc dài 80 từ.", "Vai trò, trách nhiệm"],
    ["Ôn tập tháng 1", "Kết hợp phát âm và từ vựng thành một đoạn hội thoại ngắn.", "Could you help me with this file? - Bạn có thể giúp tôi file này không?", "Thực hiện hội thoại 2 phút: chào hỏi, nhờ hỗ trợ và cảm ơn.", "Ôn tập"],
  ],
  [
    ["Câu hỏi lịch sự", "Dùng Could và Would để đưa ra yêu cầu chuyên nghiệp.", "Could you check this document? - Bạn kiểm tra tài liệu này giúp tôi được không?", "Viết 5 yêu cầu lịch sự cho một ngày làm việc.", "Could, Would"],
    ["Hiện tại đơn & tiếp diễn", "Phân biệt thói quen, lịch trình và việc đang diễn ra.", "I work from home on Fridays. - Tôi làm tại nhà vào thứ Sáu.", "Viết 8 câu về công việc thường ngày và hôm nay.", "Thì hiện tại"],
    ["Cấu trúc email chuẩn", "Viết email có tiêu đề, lời chào, mục đích và lời kết rõ ràng.", "I am writing to ask about the project timeline. - Tôi viết email để hỏi về tiến độ dự án.", "Soạn email 50 từ hỏi tiến độ một dự án.", "Email, cấu trúc"],
    ["Gửi file đính kèm", "Thông báo file đính kèm và hướng dẫn người nhận xem file.", "Please find the report attached. - Vui lòng xem báo cáo được đính kèm.", "Viết email gửi một file báo cáo cho đồng nghiệp.", "Đính kèm, email"],
  ],
  [
    ["Xin nghỉ phép", "Đề xuất ngày nghỉ và bàn giao công việc lịch sự.", "I would like to request two days off next week. - Tôi muốn xin nghỉ hai ngày tuần tới.", "Viết email xin nghỉ phép 70 từ, có phương án bàn giao.", "Nghỉ phép"],
    ["Đề xuất và xác nhận", "Đề xuất lịch, xác nhận thông tin và xử lý thay đổi.", "Would Tuesday at 2 p.m. work for you? - Thứ Ba lúc 2 giờ có phù hợp với bạn không?", "Viết 6 câu đề xuất và xác nhận một cuộc họp.", "Lịch họp"],
    ["Quá khứ đơn trong công việc", "Kể lại việc đã hoàn thành và kết quả đạt được.", "We completed the testing yesterday. - Chúng tôi đã hoàn tất kiểm thử hôm qua.", "Viết cập nhật công việc 80 từ dùng ít nhất 5 động từ quá khứ.", "Quá khứ đơn"],
    ["Ôn tập email", "Viết email ngắn, lịch sự, đúng cấu trúc và dễ hành động.", "Thank you for your support. - Cảm ơn sự hỗ trợ của bạn.", "Viết email hoàn chỉnh xin hỗ trợ một vấn đề thật trong công việc.", "Ôn tập"],
  ],
  [
    ["Small talk đầu giờ", "Bắt chuyện tự nhiên về ngày làm việc, thời tiết và sở thích.", "How was your weekend? - Cuối tuần của bạn thế nào?", "Thực hành 10 câu hỏi small talk trước gương.", "Small talk"],
    ["Mở đầu cuộc họp", "Chào người tham dự, nêu mục tiêu và chương trình họp.", "Let us get started. - Chúng ta bắt đầu nhé.", "Ghi âm phần mở đầu cuộc họp dài 90 giây.", "Cuộc họp"],
    ["Nêu ý kiến", "Đưa ra ý kiến, lý do và ví dụ ngắn gọn.", "In my view, we should focus on quality first. - Theo tôi, chúng ta nên ưu tiên chất lượng.", "Nêu quan điểm về một thay đổi trong công ty bằng 6 câu.", "Ý kiến"],
    ["Đồng ý và bất đồng", "Phản hồi khác biệt một cách tôn trọng, hướng về giải pháp.", "I see your point, but I have a concern. - Tôi hiểu ý bạn, nhưng tôi có một băn khoăn.", "Đóng vai hai người tranh luận và tìm một điểm thống nhất.", "Phản biện"],
  ],
  [
    ["Điều phối thảo luận", "Mời người khác phát biểu và giữ cuộc họp đúng trọng tâm.", "Would you like to add anything? - Bạn có muốn bổ sung điều gì không?", "Viết kịch bản điều phối một cuộc họp 5 phút.", "Điều phối"],
    ["Tóm tắt quyết định", "Tóm tắt quyết định, người phụ trách và thời hạn sau cuộc họp.", "To recap, Anna will send the draft by Friday. - Tóm lại, Anna sẽ gửi bản nháp trước thứ Sáu.", "Viết biên bản họp 100 từ với 3 đầu việc.", "Tóm tắt, quyết định"],
    ["Ngôn ngữ hẹn lại", "Xin lỗi, giải thích và sắp xếp lại lịch một cách chuyên nghiệp.", "Could we reschedule our meeting to Thursday? - Chúng ta có thể dời cuộc họp sang thứ Năm không?", "Soạn tin nhắn dời lịch họp vì một lý do thực tế.", "Dời lịch"],
    ["Ôn tập tháng 3", "Kết hợp small talk, ý kiến và điều phối thành một buổi họp ngắn.", "Let us hear from everyone before we decide. - Hãy nghe ý kiến mọi người trước khi quyết định.", "Thực hiện mô phỏng cuộc họp 3 phút và tự đánh giá độ rõ ràng.", "Ôn tập"],
  ],
  [
    ["Đọc tài liệu chuyên ngành", "Đọc nhanh tiêu đề, từ khóa và ý chính của tài liệu.", "The key objective is to reduce response time. - Mục tiêu chính là giảm thời gian phản hồi.", "Đọc một tài liệu ngành 300 từ và tóm tắt bằng 5 gạch đầu dòng.", "Đọc hiểu"],
    ["Từ vựng số liệu", "Mô tả xu hướng tăng, giảm và so sánh số liệu.", "Sales increased by 15% this quarter. - Doanh số tăng 15% trong quý này.", "Mô tả một biểu đồ đơn giản bằng 8 câu.", "Số liệu, xu hướng"],
    ["Weekly Report", "Viết báo cáo tuần có kết quả, trở ngại và kế hoạch tiếp theo.", "This week, we completed the first phase. - Tuần này, chúng tôi đã hoàn thành giai đoạn đầu.", "Viết Weekly Report 120 từ cho một tuần làm việc.", "Báo cáo tuần"],
    ["Ôn tập báo cáo", "Chọn thông tin quan trọng và trình bày báo cáo dễ quét.", "The main risk is a delay in receiving the data. - Rủi ro chính là chậm nhận dữ liệu.", "Chuyển một ghi chú dài thành báo cáo 3 phần.", "Ôn tập"],
  ],
  [
    ["Báo cáo sự cố", "Mô tả sự cố, tác động và trạng thái xử lý rõ ràng.", "The system has been unavailable since 10 a.m. - Hệ thống đã không khả dụng từ 10 giờ sáng.", "Viết thông báo sự cố 80 từ cho người dùng nội bộ.", "Sự cố"],
    ["Trễ deadline", "Thông báo trễ hạn, nguyên nhân và thời hạn mới có trách nhiệm.", "We need two more days to complete the review. - Chúng tôi cần thêm hai ngày để hoàn tất việc xem xét.", "Soạn email báo trễ deadline, kèm kế hoạch khắc phục.", "Deadline"],
    ["Đưa ra phản hồi", "Góp ý cụ thể, cân bằng điểm tốt và hướng cải thiện.", "One strength is..., and one area to improve is... - Một điểm mạnh là..., một điểm cần cải thiện là...", "Viết phản hồi 100 từ cho một bài thuyết trình.", "Phản hồi"],
    ["Ôn tập tháng 4", "Viết và trình bày một báo cáo công việc có số liệu.", "Here is a brief update on our progress. - Đây là cập nhật ngắn về tiến độ của chúng ta.", "Trình bày báo cáo 2 phút, có một rủi ro và một đề xuất.", "Ôn tập"],
  ],
  [
    ["Elevator Pitch", "Giới thiệu bản thân, năng lực và giá trị bạn mang lại.", "I help teams turn customer feedback into better products. - Tôi giúp các đội ngũ biến phản hồi khách hàng thành sản phẩm tốt hơn.", "Quay video giới thiệu bản thân trong 60 giây.", "Giới thiệu bản thân"],
    ["Phỏng vấn theo STAR", "Trả lời câu hỏi hành vi bằng Situation, Task, Action, Result.", "The situation was... My action was... The result was... - Tình huống là... Hành động của tôi là... Kết quả là...", "Viết câu trả lời STAR cho một lần giải quyết vấn đề.", "STAR"],
    ["Thành tựu và điểm mạnh", "Nói về thành tựu bằng số liệu và ví dụ cụ thể.", "I reduced processing time by 20%. - Tôi đã giảm thời gian xử lý 20%.", "Chuẩn bị 3 câu trả lời về thành tựu và điểm mạnh.", "Thành tựu"],
    ["Ôn tập phỏng vấn", "Mô phỏng phần giới thiệu và 3 câu hỏi phỏng vấn thường gặp.", "Why should we hire you? - Vì sao chúng tôi nên tuyển bạn?", "Tự quay một buổi phỏng vấn 5 phút và ghi lại điểm cần sửa.", "Ôn tập"],
  ],
  [
    ["Cấu trúc trình bày 2 phút", "Mở bài, ba ý chính và kết luận trong thời gian ngắn.", "Today I will cover three points. - Hôm nay tôi sẽ trình bày ba ý.", "Viết dàn ý và trình bày một chủ đề công việc trong 2 phút.", "Thuyết trình"],
    ["Ngôn ngữ trực quan", "Mô tả biểu đồ, hình ảnh và thông tin nổi bật.", "As you can see, the largest segment is... - Như bạn có thể thấy, phần lớn nhất là...", "Trình bày một biểu đồ với 10 câu tiếng Anh.", "Biểu đồ"],
    ["Trả lời Q&A", "Lắng nghe, xác nhận câu hỏi và trả lời có cấu trúc.", "That is a good question. Let me explain... - Đó là một câu hỏi hay. Hãy để tôi giải thích...", "Viết câu trả lời cho 5 câu hỏi khó về chủ đề của bạn.", "Q&A"],
    ["Ôn tập tháng 5", "Kết hợp elevator pitch và thuyết trình ngắn trong một phiên hoàn chỉnh.", "Thank you for listening. - Cảm ơn mọi người đã lắng nghe.", "Quay video 3 phút gồm giới thiệu, trình bày và trả lời một câu hỏi.", "Ôn tập"],
  ],
  [
    ["Đàm phán deadline", "Đề xuất thời hạn thực tế và bảo vệ chất lượng công việc.", "To maintain quality, we would need until Friday. - Để đảm bảo chất lượng, chúng tôi cần đến thứ Sáu.", "Đóng vai đàm phán deadline với quản lý trong 2 phút.", "Đàm phán"],
    ["Đón tiếp đối tác", "Chào đón, giới thiệu văn phòng và hướng dẫn khách lịch sự.", "Welcome to our office. Let me show you around. - Chào mừng bạn đến văn phòng.", "Viết kịch bản đón tiếp một đối tác nước ngoài.", "Đối tác"],
    ["Xử lý phàn nàn", "Thể hiện đồng cảm, xin lỗi, làm rõ và đưa ra giải pháp.", "I understand how frustrating this must be. - Tôi hiểu việc này gây khó chịu như thế nào.", "Thực hành cuộc gọi xử lý phàn nàn dài 3 phút.", "Khách hàng"],
    ["Tổng kết hành trình", "Tổng hợp tiến bộ, điểm mạnh và kế hoạch duy trì sau 6 tháng.", "I have improved my confidence in workplace communication. - Tôi đã tự tin hơn khi giao tiếp công sở.", "Viết bài tổng kết 200 từ và cam kết kế hoạch học tiếp theo.", "Tổng kết"],
  ],
];

export const COURSE_WEEKS = lessonGroups.flatMap((month, monthIndex) => month.map((lesson, weekIndex) => {
  const [title, objective, example, actionTask, tagText] = lesson;
  const separatorIndex = example.lastIndexOf(" - ");
  return {
    id: monthIndex * 4 + weekIndex + 1,
    month: monthIndex + 1,
    week: weekIndex + 1,
    title,
    objective,
    theory: separatorIndex > -1 ? example.slice(0, separatorIndex) : example,
    translation: separatorIndex > -1 ? example.slice(separatorIndex + 3) : "",
    actionTask,
    tags: tagText.split(", "),
  };
}));

export const TOTAL_WEEKS = COURSE_WEEKS.length;
