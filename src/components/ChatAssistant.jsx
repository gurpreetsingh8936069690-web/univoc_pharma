import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  MessageCircle,
  RotateCcw,
  Send,
  ShoppingBag,
  X,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../data/products";
import {
  INITIAL_PROMPTS,
  WELCOME_MESSAGE,
  getAssistantReply,
} from "../utils/productAssistant";

function createWelcomeMessage() {
  return {
    id: "welcome",
    role: "assistant",
    text: WELCOME_MESSAGE,
    products: [],
    links: [],
    suggestions: INITIAL_PROMPTS,
  };
}

export function ChatAssistant() {
  const { addToCart } = useStore();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [launcherBottom, setLauncherBottom] = useState(20);
  const [messages, setMessages] = useState(() => [createWelcomeMessage()]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [addedIds, setAddedIds] = useState([]);

  const contextRef = useRef({});
  const nextIdRef = useRef(1);
  const typingTimeoutRef = useRef(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        window.clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  // Keep the floating launcher away from the footer credit.
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  // Lift the launcher above the hero metadata bar whenever it would overlap.
  useEffect(() => {
    const updateLauncherPosition = () => {
      const bar = document.querySelector("#hero-bottom-bar");
      if (!bar) {
        setLauncherBottom(20);
        return;
      }

      const rect = bar.getBoundingClientRect();
      const defaultBottom = 20;
      const launcherHeight = 44;
      const defaultTop = window.innerHeight - defaultBottom - launcherHeight;
      const defaultBottomEdge = window.innerHeight - defaultBottom;
      const overlaps =
        rect.bottom > defaultTop &&
        rect.top < defaultBottomEdge &&
        rect.right > window.innerWidth - 240;

      setLauncherBottom(
        overlaps
          ? Math.max(defaultBottom, Math.round(window.innerHeight - rect.top + 16))
          : defaultBottom
      );
    };

    updateLauncherPosition();
    window.addEventListener("scroll", updateLauncherPosition, { passive: true });
    window.addEventListener("resize", updateLauncherPosition);
    return () => {
      window.removeEventListener("scroll", updateLauncherPosition);
      window.removeEventListener("resize", updateLauncherPosition);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (footerVisible) setOpen(false);
  }, [footerVisible]);

  useEffect(() => {
    if (!open) return;
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isTyping, open]);

  const handleReset = () => {
    if (typingTimeoutRef.current) {
      window.clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }
    contextRef.current = {};
    setMessages([createWelcomeMessage()]);
    setInput("");
    setIsTyping(false);
    setAddedIds([]);
    inputRef.current?.focus();
  };

  const handleSend = (rawText) => {
    const trimmed = String(rawText ?? "").trim();
    if (!trimmed || typingTimeoutRef.current) return;

    const userMessage = {
      id: `user-${nextIdRef.current++}`,
      role: "user",
      text: trimmed,
      products: [],
      links: [],
      suggestions: [],
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);
    inputRef.current?.focus();

    typingTimeoutRef.current = window.setTimeout(() => {
      const reply = getAssistantReply(trimmed, contextRef.current);
      contextRef.current = reply.context;

      const assistantMessage = {
        id: `assistant-${nextIdRef.current++}`,
        role: "assistant",
        text: reply.text,
        products: reply.products,
        links: reply.links,
        suggestions: reply.suggestions,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
      typingTimeoutRef.current = null;
    }, 360);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSend(input);
  };

  const handleAddProduct = (product) => {
    addToCart(product.id, 1, false);
    setAddedIds((prev) =>
      prev.includes(product.id) ? prev : [...prev, product.id]
    );
  };

  const lastAssistantId = [...messages]
    .reverse()
    .find((message) => message.role === "assistant")?.id;

  return (
    <>
      {!open && !footerVisible && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Univoc Care Assistant chat"
          className="fixed right-4 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#123F91] to-[#087CC5] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(18,63,145,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(18,63,145,0.7)] cursor-pointer sm:right-5"
          style={{ bottom: `${launcherBottom}px` }}
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>Univoc Care Assistant</span>
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Univoc Care Assistant chat"
          className="fixed inset-x-3 bottom-3 z-40 flex h-[calc(100dvh-24px)] flex-col overflow-hidden rounded-2xl border border-[#CFE2F5] bg-white shadow-[0_24px_70px_-18px_rgba(18,63,145,0.45)] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[640px] sm:max-h-[calc(100dvh-40px)] sm:w-[390px]"
        >
          {/* Header */}
          <div className="shrink-0 bg-gradient-to-r from-[#123F91] to-[#087CC5] px-4 py-3.5 text-white">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold">
                    Univoc Care Assistant
                  </h2>
                  <p className="truncate text-[11px] text-white/80">
                    Find the right product for your routine
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Start a new chat"
                  title="Start a new chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Univoc Care Assistant"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-[#F8FAFC] px-3 py-3.5"
          >
            {messages.map((message) => {
              const isUser = message.role === "user";
              const isLatestAssistant = message.id === lastAssistantId;

              return (
                <div key={message.id} className="space-y-2">
                  <div
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[92%] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        isUser
                          ? "rounded-2xl rounded-br-md bg-[#123F91] text-white"
                          : "rounded-2xl rounded-bl-md border border-[#E2E8F0] bg-white text-[#172B4D]"
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>

                  {message.products.length > 0 && (
                    <div className="space-y-2">
                      {message.products.map((product) => {
                        const added = addedIds.includes(product.id);

                        return (
                          <article
                            key={product.id}
                            className="rounded-xl border border-[#DCE8F4] bg-white p-2.5 shadow-[0_8px_20px_-16px_rgba(18,63,145,0.45)]"
                          >
                            <div className="flex gap-2.5">
                              <Link
                                to={`/products/${product.slug}`}
                                onClick={() => setOpen(false)}
                                className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F6FAFE] p-1"
                              >
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="h-full w-full object-contain"
                                />
                              </Link>

                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#087CC5]">
                                  {product.category} · {product.packSize}
                                </p>
                                <Link
                                  to={`/products/${product.slug}`}
                                  onClick={() => setOpen(false)}
                                  className="mt-0.5 block text-xs font-bold leading-snug text-[#172B4D] transition-colors hover:text-[#123F91]"
                                >
                                  {product.name}
                                </Link>
                                <div className="mt-1 flex items-center justify-between gap-2">
                                  <span className="text-xs font-bold text-[#123F91]">
                                    {formatCurrency(product.price)}
                                  </span>
                                  <span className="text-[10px] text-[#64748B]">
                                    {product.rating.toFixed(1)} rating
                                  </span>
                                </div>
                              </div>
                            </div>

                            <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-[#64748B]">
                              {product.shortDescription}
                            </p>

                            <div className="mt-2 flex items-center gap-1.5">
                              <Link
                                to={`/products/${product.slug}`}
                                onClick={() => setOpen(false)}
                                className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-[11px] font-semibold text-[#172B4D] transition-colors hover:border-[#087CC5] hover:text-[#123F91]"
                              >
                                View details
                                <ArrowUpRight className="h-3 w-3" />
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleAddProduct(product)}
                                className={`inline-flex flex-1 items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                                  added
                                    ? "bg-[#EAF3FA] text-[#123F91]"
                                    : "bg-[#123F91] text-white hover:bg-[#087CC5]"
                                }`}
                              >
                                {added ? (
                                  <Check className="h-3 w-3" />
                                ) : (
                                  <ShoppingBag className="h-3 w-3" />
                                )}
                                {added ? "Added" : "Add to cart"}
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}

                  {message.links.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {message.links.map((link) => (
                        <Link
                          key={`${message.id}-${link.to}-${link.label}`}
                          to={link.to}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#BAE0F7] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#123F91] transition-colors hover:border-[#087CC5] hover:bg-[#EAF3FA]"
                        >
                          {link.label}
                          <ChevronRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  )}

                  {isLatestAssistant &&
                    !isTyping &&
                    message.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {message.suggestions.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => handleSend(suggestion)}
                            className="rounded-full border border-[#CFE2F5] bg-white px-2.5 py-1.5 text-left text-[11px] font-medium text-[#123F91] transition-colors hover:border-[#087CC5] hover:bg-[#EAF3FA] cursor-pointer"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-[#E2E8F0] bg-white px-3.5 py-3 text-[11px] font-medium text-[#64748B]">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#087CC5] [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#087CC5] [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#087CC5]" />
                  <span className="ml-1">Finding suitable products</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 border-t border-[#E2E8F0] bg-white p-3"
          >
            <div className="flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-1.5 pl-3 transition-colors focus-within:border-[#087CC5] focus-within:bg-white">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about a concern, category, or budget..."
                aria-label="Message the Univoc Care Assistant"
                maxLength={300}
                className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-[#172B4D] placeholder:text-[#94A3B8] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#123F91] text-white transition-colors hover:bg-[#087CC5] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1.5 px-1 text-[10px] text-[#94A3B8]">
              Product suggestions are for general guidance only.
            </p>
          </form>
        </section>
      )}
    </>
  );
}
