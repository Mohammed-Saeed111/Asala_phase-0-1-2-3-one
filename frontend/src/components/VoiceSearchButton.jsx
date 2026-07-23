import { useState } from "react";
import { FaMicrophone } from "react-icons/fa6";
import { useVoice } from "../context/VoiceContext.jsx";
export default function VoiceSearchButton({ onResult, className = "" }) {
  const { listen, listening, sttSupported, speak } = useVoice();
  const [err, setErr] = useState("");
  if (!sttSupported) return null;
  const start = async () => {
    setErr("");
    try { speak("اتكلم دلوقتي، أنا بسمعك", { force: true }); const text = await listen(); if (text && onResult) onResult(text); }
    catch (e) { setErr("لم أتمكن من السماع، حاول مرة أخرى"); }
  };
  return (
    <button type="button" onClick={start} aria-label="ابحث بصوتك" title="ابحث بصوتك" className={`inline-flex items-center justify-center rounded-full w-11 h-11 shrink-0 transition ${listening ? "bg-danger text-white is-speaking" : "bg-terracotta text-white hover:bg-terracotta-dark"} ${className}`}>
      <FaMicrophone />
      {err && <span className="sr-only">{err}</span>}
    </button>
  );
}
