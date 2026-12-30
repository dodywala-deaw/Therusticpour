import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import {
  CHAT_QUICK_REPLIES,
  Language,
  SOCIAL_LINKS,
  UI_COPY,
} from '../data/content';
import { LogoMark } from './Logo';
import { WhatsAppIcon } from './SocialIcons';

interface ChatMessage {
  id: string;
  sender: 'shop' | 'guest';
  text: string;
}

interface SupportChatWidgetProps {
  lang: Language;
}

export function SupportChatWidget({ lang }: SupportChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: 'welcome', sender: 'shop', text: UI_COPY.chat.welcome[lang] },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ id: 'welcome', sender: 'shop', text: UI_COPY.chat.welcome[lang] }];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
  }, [open, messages]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  const replyForQuery = (raw: string): string => {
    const normalized = raw.toLowerCase();
    const matched = CHAT_QUICK_REPLIES.find((item) =>
      item.keywords.some((kw) => normalized.includes(kw))
    );
    return matched ? matched.answer[lang] : UI_COPY.chat.fallbackAnswer[lang];
  };

  const pushConversation = (guestText: string, shopText: string) => {
    const stamp = Date.now().toString();
    setMessages((prev) => [
      ...prev,
      { id: `g-${stamp}`, sender: 'guest', text: guestText },
      { id: `s-${stamp}`, sender: 'shop', text: shopText },
    ]);
  };

  const handleQuickReply = (id: string) => {
    const item = CHAT_QUICK_REPLIES.find((q) => q.id === id);
    if (!item) return;
    pushConversation(item.label[lang], item.answer[lang]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    pushConversation(trimmed, replyForQuery(trimmed));
    setInput('');
  };

  const whatsappHref =
    lang === 'en' ? SOCIAL_LINKS.whatsapp : SOCIAL_LINKS.whatsappId;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <section
          role="dialog"
          aria-label={UI_COPY.chat.buttonLabel[lang]}
          className="animate-ticket-enter w-[calc(100vw-2rem)] sm:w-[370px] max-h-[min(540px,78vh)] flex flex-col overflow-hidden bg-foam border-2 border-espresso kopi-shadow-lg"
        >
          {/* Header styled as roasted espresso shot */}
          <div className="flex items-center justify-between gap-3 bg-roast px-4 py-3 text-foam border-b-2 border-espresso">
            <div className="flex items-center gap-3 min-w-0">
              <LogoMark size={34} />
              <div className="min-w-0">
                <p className="font-display text-base font-bold leading-tight truncate">
                  {UI_COPY.chat.headerTitle[lang]}
                </p>
                <p className="font-mono text-[11px] text-marigold truncate">
                  {UI_COPY.chat.headerSub[lang]}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-foam/35 text-foam hover:bg-foam hover:text-espresso transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>
          <div className="kopi-layer-bar shrink-0 border-b-2 border-espresso" />

          {/* Conversation */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-foam">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'guest' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed border-2 border-espresso ${
                    msg.sender === 'guest'
                      ? 'bg-marigold text-espresso font-medium kopi-shadow-sm'
                      : 'bg-latte text-espresso'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Quick Replies */}
            <div className="pt-2 border-t-2 border-dotted border-espresso/25">
              <p className="font-mono text-[11px] font-semibold text-caramel mb-2">
                {UI_COPY.chat.quickTitle[lang]}
              </p>
              <div className="flex flex-wrap gap-2">
                {CHAT_QUICK_REPLIES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickReply(item.id)}
                    className="border-2 border-espresso bg-paper px-3 py-1.5 text-xs font-semibold text-espresso hover:bg-marigold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {item.label[lang]}
                  </button>
                ))}
              </div>
            </div>
            <div ref={endRef} />
          </div>

          {/* WhatsApp Handoff + Composer */}
          <div className="border-t-2 border-espresso bg-paper px-3.5 py-3 space-y-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 border-2 border-espresso bg-vermilion px-4 py-2 text-xs font-bold text-paper kopi-shadow-sm hover:bg-vermilion-dark transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{UI_COPY.chat.whatsappHandoff[lang]}</span>
            </a>

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={UI_COPY.chat.placeholder[lang]}
                className="flex-1 min-w-0 border-2 border-espresso bg-foam px-3 py-2 text-sm text-espresso placeholder:text-mocha/65 focus:bg-paper focus:outline-none"
              />
              <button
                type="submit"
                aria-label={UI_COPY.chat.sendLabel[lang]}
                className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-espresso bg-espresso text-marigold hover:bg-cobalt hover:text-paper transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" strokeWidth={2.25} />
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Stamped floating toggle button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={UI_COPY.chat.buttonLabel[lang]}
        className="kopi-lift flex h-12 sm:h-13 items-center gap-2.5 border-2 border-espresso bg-foam px-4 sm:px-5 text-sm font-bold text-espresso kopi-shadow cursor-pointer whitespace-nowrap shrink-0"
      >
        <span className="flex h-7 w-7 items-center justify-center border-2 border-espresso bg-vermilion text-paper shrink-0">
          {open ? (
            <X className="h-4 w-4" strokeWidth={2.5} />
          ) : (
            <MessageCircle className="h-4 w-4" strokeWidth={2.25} />
          )}
        </span>
        <span>{UI_COPY.chat.buttonLabel[lang]}</span>
      </button>
    </div>
  );
}
