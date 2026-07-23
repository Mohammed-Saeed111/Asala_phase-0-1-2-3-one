import { createContext, useContext, useEffect, useState, useCallback } from "react";

const VoiceContext = createContext(null);

export const VoiceProvider = ({ children }) => {
  const [simpleMode, setSimpleMode] = useState(() => localStorage.getItem("asala_simple_mode") === "true");
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [ttsSupported] = useState(() => typeof window !== "undefined" && "speechSynthesis" in window);
  const [sttSupported] = useState(() => typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window));

  useEffect(() => {
    localStorage.setItem("asala_simple_mode", simpleMode);
    document.body.classList.toggle("simple-mode", simpleMode);
  }, [simpleMode]);

  const speak = useCallback((text, { force = false } = {}) => {
    if (!ttsSupported || !text) return;
    if (!simpleMode && !force) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = "ar-EG"; u.rate = 0.95; u.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      const ar = voices.find((v) => v.lang && v.lang.startsWith("ar"));
      if (ar) u.voice = ar;
      u.onstart = () => setSpeaking(true);
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
    } catch (_) { setSpeaking(false); }
  }, [simpleMode, ttsSupported]);

  const stopSpeaking = useCallback(() => { if (ttsSupported) window.speechSynthesis.cancel(); setSpeaking(false); }, [ttsSupported]);

  const listen = useCallback(() => new Promise((resolve, reject) => {
    if (!sttSupported) return reject(new Error("البحث الصوتي غير مدعوم"));
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = "ar-EG"; rec.interimResults = false; rec.maxAlternatives = 1;
    rec.onstart = () => setListening(true);
    rec.onresult = (e) => { setListening(false); resolve(e.results[0][0].transcript); };
    rec.onerror = (e) => { setListening(false); reject(new Error(e.error)); };
    rec.onend = () => setListening(false);
    rec.start();
  }), [sttSupported]);

  const toggleSimpleMode = () => {
    const next = !simpleMode;
    setSimpleMode(next);
    if (next) speak("تم تفعيل الوضع الصوتي المبسّط. المس أي شيء لأسمعه لك.", { force: true });
  };

  return <VoiceContext.Provider value={{ simpleMode, toggleSimpleMode, setSimpleMode, speak, stopSpeaking, speaking, listen, listening, ttsSupported, sttSupported }}>{children}</VoiceContext.Provider>;
};

export const useVoice = () => useContext(VoiceContext);
