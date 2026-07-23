import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";
import { useVoice } from "../context/VoiceContext.jsx";
export default function ReadAloudButton({ text, label = "اسمع", size = "md", className = "" }) {
  const { speak, stopSpeaking, speaking, ttsSupported } = useVoice();
  if (!ttsSupported) return null;
  const dim = size === "sm" ? "text-sm px-3 py-1.5" : size === "lg" ? "text-lg px-5 py-3" : "px-4 py-2";
  const handle = () => { if (speaking) stopSpeaking(); else speak(text, { force: true }); };
  return (
    <button type="button" onClick={handle} aria-label={speaking ? "إيقاف الصوت" : "استمع للنص"} className={`inline-flex items-center gap-2 rounded-full bg-trustblue/10 text-trustblue font-semibold hover:bg-trustblue/20 transition ${dim} ${speaking ? "is-speaking" : ""} ${className}`}>
      {speaking ? <HiSpeakerXMark className="shrink-0" /> : <HiSpeakerWave className="shrink-0" />}
      <span>{speaking ? "إيقاف" : label}</span>
    </button>
  );
}
