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

export function createDailyLessons(week) {
  const weeklyVideoUrl = weeklyVideoUrls[week.id];
  return [
    { title: "Làm quen chủ đề", goal: `Hiểu bối cảnh và mục tiêu của tuần ${week.id}.`, keywords: `${week.title} English beginner lesson`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=2pxrDWjEBoE", phrases: ["I am learning this topic today.", "The main goal is clear communication.", "I will practice for 20 minutes."], homework: "Viết 3 câu giới thiệu mục tiêu học tuần này hoặc ghi âm 30 giây." },
    { title: "Từ khóa cốt lõi", goal: "Nhận diện và phát âm đúng nhóm từ quan trọng.", keywords: `${week.title} vocabulary pronunciation workplace English`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=q7SAt9h4sd0", phrases: ["What does this word mean?", "Could you say that again?", "Let me check the pronunciation."], homework: "Chọn 5 từ mới, viết nghĩa tiếng Việt và ghi âm từng từ trong một câu." },
    { title: "Nghe và bắt chước", goal: "Bắt nhịp, trọng âm và ngữ điệu từ video mẫu.", keywords: `${week.title} listening shadowing English practice`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=MrrxN6GZJaU", phrases: ["Listen and repeat.", "Please speak more slowly.", "I will try that sentence again."], homework: "Ghi âm 60 giây bắt chước một đoạn trong video, sau đó ghi lại một lỗi cần sửa." },
    { title: "Mẫu câu công sở", goal: "Dùng mẫu câu vào một tình huống làm việc thật.", keywords: `${week.title} business English phrases office conversation`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=NtTJ5Es4I9M", phrases: ["Could you help me with this?", "I would like to share an update.", "What do you think about this idea?"], homework: "Viết một đoạn hội thoại 6 câu giữa bạn và đồng nghiệp về chủ đề tuần." },
    { title: "Thực hành nhiệm vụ", goal: "Hoàn thành nhiệm vụ chính của tuần với đầu ra cụ thể.", keywords: `${week.title} English speaking task for work`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=1AmS9h8g3E4", phrases: ["Here is my progress so far.", "The next step is to...", "I need a little more time to finish."], homework: week.actionTask },
    { title: "Phản hồi và sửa lỗi", goal: "Nghe lại phần nói, tự sửa một lỗi phát âm hoặc ngữ pháp.", keywords: `${week.title} English speaking correction feedback`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=2oC-dXJUYqY", phrases: ["Could you give me some feedback?", "One thing I can improve is...", "I understand the correction."], homework: "Ghi âm lại bài hôm qua sau khi sửa lỗi; viết 2 câu mô tả sự tiến bộ." },
    { title: "Tổng kết tuần", goal: "Tự kiểm tra khả năng dùng kiến thức mà không nhìn tài liệu.", keywords: `${week.title} English review quiz workplace`, videoUrl: weeklyVideoUrl || "https://www.youtube.com/watch?v=dEcr9M0xKE4", phrases: ["To sum up, I learned...", "I can use this in my work.", "I am ready for the next week."], homework: "Nói 2 phút tổng kết tuần, sau đó nhấn ‘Đánh dấu hoàn thành’ ở cuối trang." },
  ];
}

export function getAllDailyLessons(weeks) {
  return weeks.map((week) => ({ weekId: week.id, days: createDailyLessons(week) }));
}
