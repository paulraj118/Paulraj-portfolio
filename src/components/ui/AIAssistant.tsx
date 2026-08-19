"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  Trash2,
  Copy,
  CheckCircle2,
  MoreHorizontal,
  FileText,
  Briefcase,
  Phone,
  Sparkles,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
  role: "user" | "assistant";
  content: string;
}

// Curated 12 Core Recommended Questions covering the entire portfolio
export const RECOMMENDED_QUESTIONS_12: string[] = [
  "1. Who is Paulraj P?",
  "2. What is his current work experience & role?",
  "3. Show his featured projects",
  "4. Tell me about Dental Clinic Management Software",
  "5. Tell me about Solar CRM & Employment platforms",
  "6. What frontend & backend technologies does he know?",
  "7. What AI, Machine Learning & Data Science skills does he have?",
  "8. What are his educational qualifications & CGPA?",
  "9. What professional certifications does he hold?",
  "10. What key achievements & metrics has he achieved?",
  "11. What software services does Paulraj offer?",
  "12. How can I contact or hire Paulraj on WhatsApp/Email?",
];

// Clean text helper (removes leading numbering when sending query)
function cleanQueryText(q: string): string {
  return q.replace(/^\d+\.\s*/, "");
}

// Function to generate smart contextual follow-up recommendations from the 12 questions
function getFollowUpQuestions(lastUserMessage?: string): string[] {
  if (!lastUserMessage) {
    return RECOMMENDED_QUESTIONS_12;
  }

  const query = lastUserMessage.toLowerCase();

  if (
    query.includes("experience") ||
    query.includes("work") ||
    query.includes("company") ||
    query.includes("job") ||
    query.includes("sharpened")
  ) {
    return [
      "3. Show his featured projects",
      "6. What frontend & backend technologies does he know?",
      "9. What professional certifications does he hold?",
      "12. How can I contact or hire Paulraj on WhatsApp/Email?",
    ];
  }

  if (
    query.includes("project") ||
    query.includes("dental") ||
    query.includes("clinic") ||
    query.includes("solar") ||
    query.includes("crm") ||
    query.includes("employment")
  ) {
    return [
      "6. What frontend & backend technologies does he know?",
      "2. What is his current work experience & role?",
      "8. What are his educational qualifications & CGPA?",
      "12. How can I contact or hire Paulraj on WhatsApp/Email?",
    ];
  }

  if (
    query.includes("skill") ||
    query.includes("technolog") ||
    query.includes("frontend") ||
    query.includes("backend") ||
    query.includes("react") ||
    query.includes("python")
  ) {
    return [
      "7. What AI, Machine Learning & Data Science skills does he have?",
      "3. Show his featured projects",
      "2. What is his current work experience & role?",
      "12. How can I contact or hire Paulraj on WhatsApp/Email?",
    ];
  }

  if (query.includes("education") || query.includes("college") || query.includes("cgpa")) {
    return [
      "9. What professional certifications does he hold?",
      "2. What is his current work experience & role?",
      "3. Show his featured projects",
      "12. How can I contact or hire Paulraj on WhatsApp/Email?",
    ];
  }

  if (query.includes("certificat") || query.includes("mongodb") || query.includes("uipath")) {
    return [
      "8. What are his educational qualifications & CGPA?",
      "6. What frontend & backend technologies does he know?",
      "3. Show his featured projects",
      "12. How can I contact or hire Paulraj on WhatsApp/Email?",
    ];
  }

  if (query.includes("contact") || query.includes("phone") || query.includes("whatsapp") || query.includes("hire")) {
    return [
      "1. Who is Paulraj P?",
      "2. What is his current work experience & role?",
      "3. Show his featured projects",
      "10. What key achievements & metrics has he achieved?",
    ];
  }

  return RECOMMENDED_QUESTIONS_12;
}

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Paulraj's AI Assistant. 👋\nAsk me anything about Paulraj's experience, projects, skills, certifications, education, or choose from the 12 recommended questions below.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    const queryToSend = cleanQueryText(text).trim();
    if (!queryToSend) return;

    const newMessages: Message[] = [...messages, { role: "user", content: queryToSend }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages([...newMessages, { role: "assistant", content: data.reply }]);
      } else {
        setMessages([
          ...newMessages,
          { role: "assistant", content: data.error || data.reply || "Sorry, I'm currently unavailable." },
        ]);
      }
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "I'm currently unavailable, but you can explore Paulraj's projects, experience, or contact him directly via WhatsApp at +91 8012424220.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "Hi! I'm Paulraj's AI Assistant. 👋\nAsk me anything about Paulraj's experience, projects, skills, certifications, education, or choose from the 12 recommended questions below.",
      },
    ]);
  };

  // Find the last user message to compute contextual recommendations
  const lastUserQuery = [...messages].reverse().find((m) => m.role === "user")?.content;
  const currentRecommendations = getFollowUpQuestions(lastUserQuery);

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(true)}
              aria-label="Open AI Assistant"
              className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-500 text-white shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <MessageCircle size={24} />
              {/* Online indicator */}
              <span className="absolute top-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500 dark:border-slate-900 animate-pulse" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 z-50 flex h-[620px] max-h-[85vh] w-[400px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-slate-200/60 bg-white/85 shadow-2xl backdrop-blur-2xl dark:border-slate-800/60 dark:bg-slate-950/85"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 px-4 py-3 text-white backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <Bot size={20} className="text-white" />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-blue-600 bg-green-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold flex items-center gap-1.5">
                    Paulraj&apos;s AI Assistant
                    <Sparkles size={13} className="text-amber-300" />
                  </h3>
                  <p className="text-xs text-blue-100">12 Recommended Questions & Instant Answers</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={clearChat}
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                  title="Clear conversation"
                >
                  <Trash2 size={16} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Close Chat"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 scroll-smooth">
              <div className="flex flex-col gap-4">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col max-w-[88%] ${
                      msg.role === "user" ? "self-end items-end" : "self-start items-start"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {msg.role === "assistant" && (
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          AI Assistant
                        </span>
                      )}
                      {msg.role === "user" && (
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          You
                        </span>
                      )}
                    </div>

                    <div
                      className={`group relative rounded-2xl px-4 py-2.5 text-sm ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-tr-sm shadow-md"
                          : "bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800/70 text-slate-800 dark:text-slate-200 rounded-tl-sm shadow-sm"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <div className="prose prose-sm dark:prose-invert prose-p:leading-relaxed prose-pre:bg-slate-800/50 prose-pre:text-slate-200 prose-headings:font-semibold prose-headings:text-foreground">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      )}

                      {msg.role === "assistant" && (
                        <button
                          onClick={() => handleCopy(msg.content, idx)}
                          className="absolute -right-8 top-2 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 shadow-sm"
                          title="Copy text"
                        >
                          {copiedIndex === idx ? (
                            <CheckCircle2 size={14} className="text-green-500" />
                          ) : (
                            <Copy size={14} className="text-slate-500 dark:text-slate-400" />
                          )}
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="self-start max-w-[85%] flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800/70 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm"
                  >
                    <MoreHorizontal size={20} className="text-purple-600 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Thinking...</span>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* 12 Curated Recommended Questions Strip */}
            {!isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-3.5 pt-2 pb-2.5 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50/70 dark:bg-slate-900/40"
              >
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={12} className="text-purple-500" />
                    <span className="font-semibold text-purple-700 dark:text-purple-400">Recommended Questions ({currentRecommendations.length}):</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">Click to ask</span>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x">
                  {currentRecommendations.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(q)}
                      className="snap-start shrink-0 whitespace-nowrap rounded-full border border-purple-200 dark:border-purple-900/50 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:border-purple-500 hover:bg-purple-50 hover:text-purple-700 dark:hover:bg-purple-950/50 dark:hover:text-purple-300 transition-all duration-200 shadow-2xs cursor-pointer font-medium"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Input Area */}
            <div className="p-3 border-t border-slate-200/50 dark:border-slate-800/50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask any question about Paulraj..."
                  className="flex-1 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-slate-800 dark:text-slate-200"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white transition-all hover:scale-105 hover:shadow-md disabled:scale-100 disabled:opacity-50"
                >
                  <Send size={15} className="ml-0.5" />
                </button>
              </form>
            </div>

            {/* Footer Actions */}
            <div className="flex justify-around items-center py-2 px-4 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50 text-xs">
              <a
                href="/resume.pdf"
                download
                className="flex flex-col items-center gap-1 text-slate-500 hover:text-purple-600 transition-colors"
              >
                <FileText size={15} />
                <span>Resume</span>
              </a>
              <a
                href="#projects"
                onClick={() => setIsOpen(false)}
                className="flex flex-col items-center gap-1 text-slate-500 hover:text-purple-600 transition-colors"
              >
                <Briefcase size={15} />
                <span>Projects</span>
              </a>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex flex-col items-center gap-1 text-slate-500 hover:text-purple-600 transition-colors"
              >
                <Phone size={15} />
                <span>Contact</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
