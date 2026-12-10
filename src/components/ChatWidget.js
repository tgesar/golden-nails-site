import { useEffect, useRef, useState } from 'react';
import { FaCommentDots, FaTimes, FaPaperPlane } from 'react-icons/fa';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SwapIcon from './SwapIcon';
import { press } from '@/utils/press';

const FALLBACK = 'Sorry, I can’t answer right now. Please call us at (763) 746-4049 and we’ll help.';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I’m the Golden Nails assistant. Ask me about hours, services, prices, or how to book." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const reduce = useReducedMotion();

  // Escape closes the chat.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, open]);

  const sendMessage = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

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
      const data = await res.json().catch(() => null);
      setMessages([...nextMessages, { role: 'assistant', content: data?.reply || FALLBACK }]);
    } catch (err) {
      setMessages([...nextMessages, { role: 'assistant', content: FALLBACK }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Dim the page behind the chat so the conversation has the focus. */}
      <AnimatePresence>
        {open && (
          <motion.div key="dim" aria-hidden onClick={() => setOpen(false)}
            className="fixed inset-0 z-[55] bg-ink/40"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <button
        {...press(() => setOpen((v) => !v))}
        className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full bg-ink px-5 h-14 text-white shadow-lift hover:bg-ink/85 transition-colors"
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
      >
        <SwapIcon name={open ? 'close' : 'chat'} className="text-lg">{open ? <FaTimes /> : <FaCommentDots />}</SwapIcon>
        <span className="text-[15px] font-semibold">{open ? 'Close' : 'Ask us'}</span>
      </button>

      {/* Panel: grows out of the button's corner so the eye never loses it. */}
      <AnimatePresence>
        {open && (
          <motion.div key="panel" role="dialog" aria-label="Chat with Golden Nails"
            style={{ transformOrigin: 'bottom right' }}
            initial={reduce ? false : { opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 20 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed bottom-24 right-5 z-[60] w-[calc(100vw-2.5rem)] max-w-sm max-h-[calc(100dvh-7.5rem)] bg-white rounded-3xl shadow-lift border border-ink/10 flex flex-col overflow-hidden">
            <div className="bg-ink text-white px-5 py-4">
              <p className="font-display text-lg leading-none">Ask Golden Nails</p>
              <p className="text-xs text-white/75 mt-1.5">Hours, services, prices and booking</p>
            </div>

            <div className="p-4 h-80 min-h-0 overflow-y-auto overscroll-contain space-y-3 bg-cream/60" aria-live="polite">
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
                <div className="flex gap-1.5 px-2 py-1" role="status" aria-label="Assistant is typing">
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
                placeholder="Ask about hours or prices"
                className="field !py-2.5 !rounded-full flex-1"
                aria-label="Your message"
                autoFocus
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-ink hover:bg-[#B8963F] disabled:opacity-40 transition-colors"
              >
                <FaPaperPlane />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
