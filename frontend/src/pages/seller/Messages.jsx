import { useEffect, useState, useRef } from "react";
import { FaPaperPlane, FaTag, FaCircle } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import { sellerService } from "../../services/api.js";
import { getSocket, joinConversation, leaveConversation, emitMessage } from "../../services/socket.js";

const TEMPLATES = ["أهلاً بك! كيف أساعدك؟", "المنتج متوفر ويمكن شحنه اليوم.", "نعم، يمكن تخصيص المنتج حسب طلبك.", "شكرًا لتواصلك مع معرض الأصالة 🌟"];

export default function Messages() {
  const [convos, setConvos] = useState([]);
  const [active, setActive] = useState(null);
  const [text, setText] = useState("");
  const [offer, setOffer] = useState("");
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const bottomRef = useRef(null);

  const load = () => { setLoading(true); sellerService.conversations().then((r) => { setConvos(r.data.conversations); if (r.data.conversations[0]) setActive((a) => a || r.data.conversations[0]); }).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  // اتصال Socket.io واستقبال الرسائل اللحظية
  useEffect(() => {
    const socket = getSocket();
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onMessage = (payload) => {
      setActive((cur) => { if (cur && payload.conversationId === cur._id) return { ...cur, messages: [...cur.messages, payload.message] }; return cur; });
      setConvos((cs) => cs.map((c) => (c._id === payload.conversationId ? { ...c, messages: [...c.messages, payload.message], lastMessageAt: new Date() } : c)));
    };
    socket.on("connect", onConnect); socket.on("disconnect", onDisconnect); socket.on("message", onMessage);
    if (socket.connected) setConnected(true);
    return () => { socket.off("connect", onConnect); socket.off("disconnect", onDisconnect); socket.off("message", onMessage); };
  }, []);

  // الانضمام لغرفة المحادثة النشطة
  useEffect(() => {
    if (!active) return;
    joinConversation(active._id);
    return () => leaveConversation(active._id);
  }, [active?._id]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [active?.messages?.length]);

  const send = async () => {
    if (!text.trim() && !offer) return;
    const body = { text: text || `عرض سعر خاص: ${offer} ج.م`, offerPrice: offer ? Number(offer) : undefined };
    const { data } = await sellerService.reply(active._id, body);
    const lastMsg = data.messages[data.messages.length - 1];
    setActive(data);
    setConvos((cs) => cs.map((c) => (c._id === data._id ? data : c)));
    emitMessage({ conversationId: data._id, message: lastMsg }); // بث لحظي
    setText(""); setOffer("");
  };

  return (
    <SellerLayout title="الرسائل" actions={<span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${connected ? "text-success" : "text-charcoal-light"}`}><FaCircle className="text-[8px]" /> {connected ? "متصل لحظيًا" : "غير متصل"}</span>}>
      {loading ? <div className="card h-96 animate-pulse bg-sand/50" /> : convos.length === 0 ? (
        <div className="card text-center py-16"><div className="text-6xl mb-4">💬</div><p className="text-lg font-bold text-charcoal">لا توجد رسائل بعد</p><p className="text-charcoal-light">ستظهر هنا استفسارات المشترين عن منتجاتك.</p></div>
      ) : (
        <div className="grid lg:grid-cols-[300px_1fr] gap-4 h-[70vh]">
          <div className="card !p-2 overflow-y-auto">
            {convos.map((c) => (
              <button key={c._id} onClick={() => setActive(c)} className={`w-full text-right rounded-xl p-3 flex items-center gap-3 transition ${active?._id === c._id ? "bg-terracotta-50" : "hover:bg-sand"}`}>
                <span className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-xl shrink-0">{c.productEmoji}</span>
                <div className="min-w-0 flex-1"><p className="font-bold text-charcoal text-sm truncate">{c.buyerName}</p><p className="text-xs text-charcoal-light truncate">{c.messages[c.messages.length - 1]?.text}</p></div>
              </button>
            ))}
          </div>
          {active && (
            <div className="card !p-0 flex flex-col overflow-hidden">
              <div className="p-3 border-b border-sand flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-sand flex items-center justify-center">{active.productEmoji}</span><div><p className="font-bold text-charcoal text-sm">{active.buyerName}</p><p className="text-xs text-charcoal-light">بخصوص: {active.productName}</p></div></div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-sand-light">
                {active.messages.map((m, i) => (
                  <div key={i} className={`flex ${m.sender === "seller" ? "justify-start" : "justify-end"}`}>
                    <div className={`max-w-[75%] rounded-2xl px-4 py-2 ${m.sender === "seller" ? "bg-terracotta text-white" : "bg-white border border-sand-dark text-charcoal"}`}>
                      {m.offerPrice ? <p className="font-bold flex items-center gap-1"><FaTag /> عرض خاص: {m.offerPrice} ج.م</p> : <p className="text-sm">{m.text}</p>}
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>
              <div className="px-3 pt-2 flex gap-2 flex-wrap border-t border-sand">{TEMPLATES.map((t, i) => <button key={i} onClick={() => setText(t)} className="text-xs bg-sand rounded-full px-3 py-1 text-charcoal hover:bg-terracotta-50">{t}</button>)}</div>
              <div className="p-3 flex items-center gap-2">
                <input value={offer} onChange={(e) => setOffer(e.target.value)} type="number" placeholder="عرض ج.م" className="field-input !py-2 w-24 text-sm" />
                <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="اكتب ردك..." className="field-input !py-2 flex-1" />
                <button onClick={send} className="w-11 h-11 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0"><FaPaperPlane /></button>
              </div>
            </div>
          )}
        </div>
      )}
    </SellerLayout>
  );
}
