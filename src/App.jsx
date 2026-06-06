import React, { useState, useRef, useEffect, useCallback } from "react";

/* 魅力学 AI相談室 — フロント。/api/chat 経由でClaudeに問い合わせる（キーは出ない） */

const C = {
  red: "#C8102E", navy: "#001F5B", gold: "#B8975A",
  rose: "#F7E8EA", roseMid: "#EDD5D9", cream: "#FDFAF7",
  wine: "#5A2030", text: "#2A2235", mid: "#7A6E80", soft: "#B0A8B8",
};
const FONT = "'Hiragino Kaku Gothic ProN','Yu Gothic','Noto Sans JP',sans-serif";
const AVATAR_SRC = "data:image/jpeg;base64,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";

const SUGGESTIONS = [
  "第一印象はどのくらいで決まりますか？",
  "お辞儀の角度の使い分けを教えて",
  "名刺交換の正しい作法は？",
  "おもてなしで大切なことは何ですか？",
];

const uid = () => Math.random().toString(36).slice(2);
const now = () => new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });

function Avatar({ size = 34, ring = true, online = false }) {
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <div style={{
        width: size, height: size, borderRadius: "50%",
        border: ring ? `1.5px solid ${C.gold}` : "none", padding: ring ? 2 : 0,
        background: "#fff", overflow: "hidden", boxSizing: "border-box",
      }}>
        <img src={AVATAR_SRC} alt="理事長AIアバター" style={{
          width: "100%", height: "100%", borderRadius: "50%",
          objectFit: "cover", objectPosition: "center top", display: "block",
        }} />
      </div>
      {online && <div style={{
        position: "absolute", bottom: 1, right: 1, width: size * 0.23, height: size * 0.23,
        background: "#4ADE80", border: "2px solid #fff", borderRadius: "50%",
      }} />}
    </div>
  );
}

export default function App() {
  const welcome = useCallback(() => ({
    id: "welcome", role: "assistant",
    content: "こんにちは。魅力学・理事長のAIアバターです。\n挨拶・笑顔・身だしなみ・言葉遣い・態度・メンタル、そしてビジネスマナーや食事の作法、おもてなしまで——「現代礼法」に関するご相談に、テキストの教えに沿ってお答えしますね。どんな小さなことでも、遠慮なくお聞きください。",
    time: now(),
  }), []);

  const [messages, setMessages] = useState([welcome()]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const endRef = useRef(null);
  const taRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  useEffect(() => {
    if (taRef.current) {
      taRef.current.style.height = "auto";
      taRef.current.style.height = Math.min(taRef.current.scrollHeight, 120) + "px";
    }
  }, [input]);

  const newChat = () => { setMessages([welcome()]); setInput(""); };

  const send = async () => {
    const txt = input.trim();
    if (!txt || streaming) return;
    setInput(""); setStreaming(true);

    const base = messages.filter((m) => m.id !== "welcome");
    const userMsg = { id: uid(), role: "user", content: txt, time: now() };
    const newMsgs = [...base, userMsg];
    setMessages([welcome(), ...newMsgs]);

    const aiId = uid();
    setMessages((prev) => [...prev, { id: aiId, role: "assistant", content: "", time: now(), pending: true }]);

    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMsgs.map((m) => ({ role: m.role, content: m.content })) }),
      });
      const data = await resp.json();
      const finalText = data.text || data.error || "申し訳ありません。うまくお答えできませんでした。もう一度お試しくださいね。";

      let acc = "";
      const chars = [...finalText];
      const step = Math.max(1, Math.ceil(chars.length / 80));
      for (let i = 0; i < chars.length; i += step) {
        acc += chars.slice(i, i + step).join("");
        setMessages((prev) => prev.map((m) => m.id === aiId ? { ...m, content: acc, pending: false } : m));
        await new Promise((r) => setTimeout(r, 18));
      }
      setMessages((prev) => prev.map((m) => m.id === aiId ? { ...m, content: finalText, pending: false } : m));
    } catch (e) {
      setMessages((prev) => prev.map((m) => m.id === aiId
        ? { ...m, content: "申し訳ありません。通信エラーが発生しました。少し時間をおいて、もう一度お試しくださいね。", pending: false } : m));
    } finally {
      setStreaming(false);
    }
  };

  const showChips = messages.length === 1;

  return (
    <div style={{
      fontFamily: FONT, background: "#F5F0F2", minHeight: "100vh",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "20px 14px 28px", color: C.text,
    }}>
      <div style={{
        width: "100%", maxWidth: 720, height: "min(82vh, 780px)",
        display: "flex", flexDirection: "column",
        borderRadius: 20, overflow: "hidden", background: C.cream,
        boxShadow: "0 4px 40px rgba(180,130,150,.18)",
      }}>
        <div style={{
          padding: "14px 20px", borderBottom: `0.5px solid ${C.roseMid}`,
          background: "#fff", display: "flex", alignItems: "center", gap: 13,
        }}>
          <Avatar size={48} online />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: C.navy }}>魅力学 理事長 AIアバター</div>
            <div style={{ fontSize: 11, color: C.soft, marginTop: 1 }}>現代礼法 相談室 ｜ 一般社団法人 魅力学協会</div>
          </div>
          <button onClick={newChat} style={{
            padding: "6px 12px", borderRadius: 20, border: `1px solid ${C.roseMid}`,
            background: "#fff", color: C.red, fontSize: 11, fontWeight: 500,
            cursor: "pointer", fontFamily: FONT, whiteSpace: "nowrap",
          }}>＋ 新しい相談</button>
          <div style={{
            background: C.rose, color: C.red, fontSize: 10, padding: "4px 10px",
            borderRadius: 20, border: `0.5px solid ${C.roseMid}`, fontWeight: 500, whiteSpace: "nowrap",
          }}>✦ AI生成</div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "20px 18px", display: "flex", flexDirection: "column", gap: 18 }}>
          {messages.map((m) => <Bubble key={m.id} m={m} />)}
          {showChips && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, paddingLeft: 44 }}>
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => setInput(s)} style={{
                  background: "#fff", border: `0.5px solid ${C.roseMid}`, borderRadius: 20,
                  padding: "6px 14px", fontSize: 11.5, color: C.mid, cursor: "pointer", fontFamily: FONT,
                }}>{s}</button>
              ))}
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div style={{ padding: "12px 16px 14px", borderTop: `0.5px solid ${C.roseMid}`, background: "#fff" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
            <textarea ref={taRef} value={input} rows={1}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              placeholder="✦  気軽に、なんでも聞いてみてください…"
              style={{
                flex: 1, minHeight: 44, maxHeight: 120, border: `1px solid ${C.roseMid}`, borderRadius: 14,
                padding: "11px 16px", fontSize: 13.5, fontFamily: FONT, resize: "none",
                background: "#FDF8FA", color: C.text, outline: "none", lineHeight: 1.5,
                opacity: streaming ? 0.6 : 1, boxSizing: "border-box",
              }} />
            <button onClick={send} disabled={streaming || !input.trim()} aria-label="送信" style={{
              width: 42, height: 42, borderRadius: 12, border: "none",
              background: streaming || !input.trim() ? C.roseMid : C.red,
              cursor: streaming || !input.trim() ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
          <p style={{ textAlign: "center", fontSize: 10, color: C.soft, marginTop: 8, fontStyle: "italic" }}>
            このアシスタントはAIであり、理事長本人ではありません ｜ 回答は魅力学テキストに基づきます
          </p>
        </div>
      </div>
      <style>{`@keyframes iaaBounce{0%,80%,100%{transform:translateY(0);opacity:.4}40%{transform:translateY(-5px);opacity:1}}`}</style>
    </div>
  );
}

function Bubble({ m }) {
  if (m.role === "user") {
    return (
      <div style={{ display: "flex", gap: 10, maxWidth: "86%", alignSelf: "flex-end", flexDirection: "row-reverse" }}>
        <div style={{
          width: 34, height: 34, borderRadius: "50%", background: C.roseMid, display: "flex",
          alignItems: "center", justifyContent: "center", fontSize: 14, color: C.red, flexShrink: 0,
        }}>あ</div>
        <div>
          <div style={{
            padding: "12px 16px", fontSize: 13.5, lineHeight: 1.75,
            background: `linear-gradient(135deg,${C.rose} 0%,${C.roseMid} 100%)`, color: C.wine,
            border: `0.5px solid ${C.roseMid}`, borderRadius: "16px 4px 16px 16px",
            whiteSpace: "pre-wrap", wordBreak: "break-word",
          }}>{m.content}</div>
          <div style={{ fontSize: 10, color: C.soft, marginTop: 5, textAlign: "right" }}>{m.time}</div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", gap: 10, maxWidth: "88%" }}>
      <Avatar size={34} />
      <div style={{ flex: 1 }}>
        <div style={{
          padding: "12px 16px", fontSize: 13.5, lineHeight: 1.8, background: "#fff",
          border: `0.5px solid ${C.roseMid}`, borderRadius: "4px 16px 16px 16px", color: C.text,
          whiteSpace: "pre-wrap", wordBreak: "break-word", minWidth: m.pending ? 60 : undefined,
        }}>
          {m.pending && !m.content ? (
            <div style={{ display: "flex", gap: 5, alignItems: "center", padding: "4px 0" }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{
                  width: 7, height: 7, borderRadius: "50%", background: C.gold,
                  animation: "iaaBounce 1.2s infinite", animationDelay: `${i * 0.15}s`,
                }} />
              ))}
            </div>
          ) : m.content}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 5 }}>
          <span style={{ background: C.rose, color: C.red, padding: "1px 6px", borderRadius: 4, fontSize: 9, fontWeight: 500 }}>AI生成</span>
          <span style={{ fontSize: 10, color: C.soft }}>{m.time}</span>
        </div>
      </div>
    </div>
  );
}
