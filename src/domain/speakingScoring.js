export function scoreSpeaking(transcript, lesson) {
  const normalized = transcript.toLowerCase();
  const matchedPhrases = lesson.phrases.filter((phrase) => normalized.includes(phrase.toLowerCase().replace(/[?.!]/g, "")));
  const keywordWords = lesson.keywords.toLowerCase().split(" ").filter((word) => word.length > 3);
  const matchedKeywords = keywordWords.filter((word) => normalized.includes(word)).length;
  const wordCount = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;
  const grammarScore = Math.min(25, Math.round((wordCount > 0 ? 15 : 0) + (normalized.match(/\b(am|is|are|have|will|can|could|would)\b/g) || []).length * 2));
  const vocabularyScore = Math.min(25, Math.round((matchedKeywords / Math.max(1, Math.min(5, keywordWords.length))) * 25));
  const structureScore = Math.min(25, Math.round((matchedPhrases.length / 3) * 25));
  const fluencyScore = wordCount >= 40 ? 25 : Math.round((wordCount / 40) * 25);
  const score = Math.round(Math.min(100, grammarScore + vocabularyScore + structureScore + fluencyScore));
  const grammarErrors = [];
  if (/\bi am agree\b/i.test(transcript)) grammarErrors.push({ original: "I am agree", correction: "I agree", reason: "Agree là động từ, không dùng với am." });
  if (/\bi work yesterday\b/i.test(transcript)) grammarErrors.push({ original: "I work yesterday", correction: "I worked yesterday", reason: "Sự việc đã xảy ra dùng thì quá khứ đơn." });
  if (!grammarErrors.length) grammarErrors.push({ original: "Chưa phát hiện lỗi rõ ràng", correction: "Tiếp tục duy trì cấu trúc câu hiện tại", reason: "Hãy nói thêm để có dữ liệu phân tích sâu hơn." });
  return { score, wordCount, matchedPhrases: matchedPhrases.length, matchedKeywords, grammarScore, vocabularyScore, structureScore, fluencyScore, grammarErrors, feedback: score >= 80 ? "Rất tốt. Bạn đã dùng đúng mẫu câu, bám chủ đề và nói đủ ý." : score >= 50 ? "Khá tốt. Hãy bổ sung mẫu câu bắt buộc và kéo dài phần nói thêm một chút." : "Hãy xem lại video, luyện từng câu rồi thử ghi âm lại chậm và rõ hơn." };
}
