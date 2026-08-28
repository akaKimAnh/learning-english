import { useEffect, useState } from "react";
import { Ear, Lightbulb, Mic, Pause, Play, Save, Square, Volume2 } from "lucide-react";
import { scoreSpeaking } from "../domain/speakingScoring";

export default function ShadowingPractice({ lesson, day, savedScore, onSaveScore }) {
  const [selectedSentence, setSelectedSentence] = useState(0);
  const [recording, setRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    setSelectedSentence(0);
    setRecording(false);
    setIsSpeaking(false);
    setTranscript("");
    setStatus("");
  }, [day, lesson.title]);

  const currentSentence = lesson.phrases[selectedSentence];
  const currentIpa = lesson.ipa?.[selectedSentence] || "IPA đang được cập nhật";

  const readSentence = (rate = 0.82) => {
    window.speechSynthesis.cancel();
    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(currentSentence);
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const startRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatus("Trình duyệt chưa hỗ trợ microphone. Bạn có thể nhập transcript thủ công.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onstart = () => { setRecording(true); setStatus("Đang nghe, hãy nhái lại câu vừa nghe..."); };
    recognition.onresult = (event) => setTranscript(Array.from(event.results).map((result) => result[0].transcript).join(" "));
    recognition.onerror = () => { setRecording(false); setStatus("Không đọc được giọng nói. Kiểm tra quyền microphone hoặc nhập transcript."); };
    recognition.onend = () => setRecording(false);
    if (recording) recognition.stop();
    else recognition.start();
    window.currentSpeechRecognition = recognition;
  };

  const submit = () => {
    if (!transcript.trim()) {
      setStatus("Hãy nghe và nhái lại câu trước khi chấm điểm.");
      return;
    }
    const result = scoreSpeaking(transcript, lesson);
    onSaveScore(day, { ...result, transcript, sentence: currentSentence, savedAt: new Date().toISOString() });
    setStatus("Đã lưu kết quả luyện câu này.");
  };

  return (
    <section className="mt-3 rounded-[1.5rem] border border-emerald-100 bg-emerald-50 p-3 sm:mt-5 sm:p-5">
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-700"><Ear size={15} /> Shadowing practice</div>
          <p className="mt-1 text-xs leading-5 font-semibold text-emerald-950 sm:text-sm">Nghe, nhái lại và tự ghi âm.</p>

      <div className="mt-4 space-y-2">
        {lesson.phrases.map((phrase, index) => (
          <button key={phrase} type="button" onClick={() => setSelectedSentence(index)} className={`w-full rounded-xl p-3 text-left transition ${selectedSentence === index ? "bg-white shadow-sm ring-1 ring-emerald-200" : "hover:bg-white/70"}`}>
            <span className="block text-xs font-bold leading-5 text-slate-800 sm:text-sm">{index + 1}. {phrase}</span>
            <span className="mt-1 block font-mono text-[11px] text-emerald-700 sm:text-xs">{lesson.ipa?.[index] || "IPA đang được cập nhật"}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Câu đang luyện</p>
        <p className="mt-2 text-lg font-black leading-7 text-slate-900 sm:text-xl sm:leading-8">{currentSentence}</p>
        <p className="mt-1 break-words font-mono text-xs text-emerald-700 sm:text-sm">{currentIpa}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => readSentence()} className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white">{isSpeaking ? <Pause size={15} /> : <Play size={15} />} {isSpeaking ? "Dừng nghe" : "Nghe câu"}</button>
          <button type="button" onClick={() => readSentence(0.58)} className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800"><Volume2 size={15} /> Nghe chậm</button>
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-3 sm:mt-4 sm:p-4">
        <div className="flex items-start gap-2"><Lightbulb size={17} className="mt-0.5 shrink-0 text-amber-600" /><div><p className="text-xs font-black uppercase tracking-wider text-amber-700">Mẹo nuốt âm hôm nay</p><p className="mt-1 text-sm font-bold text-amber-950">{lesson.pronunciationTip?.title}</p><p className="mt-1 text-sm text-amber-900">{lesson.pronunciationTip?.detail}</p><p className="mt-2 font-mono text-sm font-bold text-amber-800">{lesson.pronunciationTip?.example}</p></div></div>
      </div>

      <button type="button" onClick={startRecording} className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black ${recording ? "bg-rose-600 text-white" : "bg-emerald-600 text-white"}`}>{recording ? <Square size={16} /> : <Mic size={16} />}{recording ? "Dừng ghi âm" : "Nhái theo và ghi âm"}</button>
      <textarea value={transcript} onChange={(event) => setTranscript(event.target.value)} placeholder="Transcript phần bạn vừa nhái lại..." className="mt-3 min-h-20 w-full rounded-xl border border-emerald-200 bg-white p-3 text-sm leading-6 outline-none focus:border-emerald-500" />
      <button type="button" onClick={submit} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-bold text-white"><Save size={15} /> Chấm điểm câu nói</button>
      {status && <p className="mt-2 text-xs font-semibold text-emerald-800">{status}</p>}
      {savedScore && <p className="mt-2 text-sm font-bold text-emerald-800">Điểm gần nhất: {savedScore.score}/100</p>}
    </section>
  );
}
