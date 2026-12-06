import { useEffect, useRef, useState } from 'react';
import { FaCommentDots, FaTimes, FaPaperPlane } from 'react-icons/fa';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I’m the Golden Nails assistant. Ask me about hours, services, prices, or how to book." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const nextMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      if (data?.reply) {
        setMessages([...nextMessages, { role: 'assistant', content: data.reply }]);
      } else {
        setMessages([...nextMessages, { role: 'assistant', content: "Sorry—I couldn’t get an answer right now." }]);
      }
    } catch (err) {
      setMessages([...nextMessages, { role: 'assistant', content: "Error contacting the assistant. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-ink px-5 h-14 text-white shadow-lift hover:bg-brand-deep transition active:scale-95"
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
      >
        {open ? <FaTimes /> : <FaCommentDots className="text-lg" />}
        <span className="text-[15px] font-semibold">{open ? 'Close' : 'Ask us'}</span>
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm bg-white rounded-3xl shadow-lift border border-ink/10 flex flex-col overflow-hidden">
          <div className="bg-ink text-white px-5 py-4">
            <p className="font-display text-lg leading-none">Golden Nails Assistant</p>
            <p className="text-xs text-white/60 mt-1">Hours, services, prices and booking</p>
          </div>

          <div className="p-4 h-80 overflow-y-auto space-y-3 bg-cream/60">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-[15px] leading-relaxed ${
                  m.role === 'assistant'
                    ? 'bg-white border border-ink/10 text-ink rounded-bl-md'
                    : 'bg-brand-soft text-ink ml-auto rounded-br-md'
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="flex gap-1.5 px-2 py-1" aria-label="Assistant is typing">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-2 w-2 rounded-full bg-ink/40" style={{ animation: 'dot 1.2s infinite', animationDelay: `${d * 0.2}s` }} />
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={sendMessage} className="border-t border-ink/10 p-3 flex gap-2 bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services, hours, booking…"
              className="field !py-2.5 flex-1"
              aria-label="Your message"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white hover:bg-brand-deep disabled:opacity-50 transition"
            >
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
