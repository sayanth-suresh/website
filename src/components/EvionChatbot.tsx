"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, RotateCcw, Send, X } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentProvider";
import { ChatbotRuleConfig } from "@/lib/siteContentSchema";

interface EvionChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
  link?: { label: string; href: string };
}

function generateReply(
  query: string,
  rules: ChatbotRuleConfig[],
  fallbackReply: string
): Omit<ChatMessage, "id" | "role"> {
  const q = query.toLowerCase();

  for (const rule of rules) {
    const kws = rule.keywords
      .split(",")
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);
    if (kws.some((kw) => q.includes(kw))) {
      return {
        text: rule.reply,
        link:
          rule.linkLabel && rule.linkHref
            ? { label: rule.linkLabel, href: rule.linkHref }
            : undefined,
      };
    }
  }

  return {
    text: fallbackReply,
    link: { label: "Explore Franchise & ROI", href: "/franchise" },
  };
}

export default function EvionChatbot({ isOpen, onClose }: EvionChatbotProps) {
  const { content } = useSiteContent();
  const { chatbot } = content;

  const initialMessages = useMemo<ChatMessage[]>(
    () => [
      {
        id: "welcome",
        role: "bot",
        text: chatbot.welcomeMessage,
      },
    ],
    [chatbot.welcomeMessage]
  );

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const msgSeqRef = useRef(1);
  const [prevWelcome, setPrevWelcome] = useState(chatbot.welcomeMessage);

  if (chatbot.welcomeMessage !== prevWelcome) {
    setPrevWelcome(chatbot.welcomeMessage);
    setMessages((prev) =>
      prev.length === 1 && prev[0]?.id === "welcome" ? initialMessages : prev
    );
  }

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const uSeq = msgSeqRef.current++;
    const bSeq = msgSeqRef.current++;
    const userMsg: ChatMessage = {
      id: `u-${uSeq}`,
      role: "user",
      text: trimmed,
    };
    const reply = generateReply(trimmed, chatbot.rules, chatbot.fallbackReply);
    const botMsg: ChatMessage = {
      id: `b-${bSeq}`,
      role: "bot",
      text: reply.text,
      link: reply.link,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div
      role="dialog"
      aria-label="EVION Chatbot"
      className="fixed top-20 right-4 sm:right-8 z-[75] w-[calc(100%-2rem)] max-w-[385px] bg-white border border-neutral-200 rounded-2xl shadow-[0_24px_60px_rgba(6,40,61,0.28)] overflow-hidden flex flex-col max-h-[calc(100vh-120px)] font-sans antialiased animate-in fade-in slide-in-from-top-3 duration-200"
    >
      {/* Header */}
      <div className="bg-[#06283d] text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#00b4d8] flex items-center justify-center shrink-0 relative">
            <Bot className="w-5 h-5 text-white" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#7ee3ce] ring-2 ring-[#06283d]" />
          </div>
          <div>
            <div className="font-sans font-bold text-sm uppercase tracking-wide leading-none">
              {chatbot.botName}
            </div>
            <div className="text-[11px] font-sans text-[#7ee3ce] mt-1">
              {chatbot.botSubtitle}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMessages(initialMessages)}
            aria-label="Reset chat"
            title="Reset chat"
            className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f1f6fa] min-h-[240px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[88%] px-3.5 py-2.5 font-sans text-sm leading-relaxed shadow-xs ${
                msg.role === "user"
                  ? "bg-[#00b4d8] text-white rounded-2xl rounded-br-sm font-medium"
                  : "bg-white text-neutral-600 font-normal border border-neutral-200/80 rounded-2xl rounded-bl-sm text-justify"
              }`}
            >
              <p>{msg.text}</p>
              {msg.link && (
                <Link
                  href={msg.link.href}
                  onClick={onClose}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-sans font-bold uppercase tracking-wider text-[#0086a8] hover:text-[#06283d] transition-colors"
                >
                  <span>{msg.link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        ))}
        <div ref={scrollEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-3 py-2 bg-white border-t border-neutral-100 flex flex-wrap gap-1.5 shrink-0">
        {chatbot.quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendMessage(prompt)}
            className="px-2.5 py-1 rounded-full bg-[#eef7fa] hover:bg-[#00b4d8] text-[#06283d] hover:text-white text-[11px] font-sans font-semibold transition-colors cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="p-2.5 bg-white border-t border-neutral-200 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about FICO, SBI loan, kW..."
          className="flex-1 px-3 py-2 bg-[#f8fbfd] border border-neutral-200 rounded-full font-sans text-sm text-neutral-700 focus:outline-none focus:border-[#00b4d8]"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="w-9 h-9 rounded-full bg-[#00b4d8] hover:bg-[#0096b7] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
