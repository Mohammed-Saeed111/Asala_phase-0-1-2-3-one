import { useVoice } from "../context/VoiceContext.jsx";
export default function Speakable({ say, as: Tag = "div", children, className = "", onClick, ...rest }) {
  const { simpleMode, speak } = useVoice();
  const handleClick = (e) => { if (simpleMode && say) speak(say); onClick && onClick(e); };
  return <Tag className={`speakable ${className}`} onClick={handleClick} role={simpleMode && say ? "button" : undefined} tabIndex={simpleMode && say ? 0 : undefined} {...rest}>{children}</Tag>;
}
