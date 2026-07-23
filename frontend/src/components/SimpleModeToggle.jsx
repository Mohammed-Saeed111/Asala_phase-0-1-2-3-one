import { FaEarListen } from "react-icons/fa6";
import { useVoice } from "../context/VoiceContext.jsx";
export default function SimpleModeToggle({ variant = "chip" }) {
  const { simpleMode, toggleSimpleMode, ttsSupported } = useVoice();
  if (!ttsSupported) return null;
  if (variant === "big") {
    return (
      <button onClick={toggleSimpleMode} className={`w-full flex items-center gap-4 rounded-2xl border-2 p-4 transition ${simpleMode ? "border-deepgreen bg-deepgreen/10" : "border-sand-dark bg-white"}`}>
        <span className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl text-white ${simpleMode ? "bg-deepgreen" : "bg-charcoal-light"}`}><FaEarListen /></span>
        <span className="text-right flex-1">
          <span className="block font-bold text-charcoal">الوضع الصوتي (لمن لا يقرأ)</span>
          <span className="block text-sm text-charcoal-light">المس أي شيء لأقرأه لك بصوت عالٍ</span>
        </span>
        <span className={`w-12 h-7 rounded-full relative transition ${simpleMode ? "bg-deepgreen" : "bg-sand-dark"}`}>
          <span className={`absolute top-0.5 w-6 h-6 rounded-full bg-white transition-all ${simpleMode ? "left-0.5" : "right-0.5"}`} />
        </span>
      </button>
    );
  }
  return (
    <button onClick={toggleSimpleMode} title="الوضع الصوتي للأميّين" className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition ${simpleMode ? "bg-deepgreen text-white" : "bg-white text-charcoal border border-sand-dark"}`}>
      <FaEarListen /> {simpleMode ? "الصوت مفعّل" : "وضع صوتي"}
    </button>
  );
}
