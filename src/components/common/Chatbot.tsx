"use client";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { MessageSquare, Send, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type ChatRole = "user" | "assistant";

interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

const ASSISTANT_NAME = "Portfolio AI";
const ASSISTANT_AVATAR = "https://github.com/shadcn.png";

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
    transformOrigin: "bottom right",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      damping: 25,
      stiffness: 300,
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.95,
    transition: {
      duration: 0.2,
    },
  },
};

const messageVariants: Variants = {
  hidden: { opacity: 0, y: 10, x: -10 },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: { type: "spring", stiffness: 500, damping: 30 },
  },
};

const initialMessage: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I can help visitors understand this portfolio: projects, tech stack, experience, and contact details. Ask me anything related to this website.",
};

export default function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const toggleOpen = useCallback(() => setIsOpen((prev) => !prev), []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  const sendMessage = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const trimmed = message.trim();
      if (!trimmed || isLoading) return;

      const userMessage: ChatMessage = {
        id: `${Date.now()}-user`,
        role: "user",
        content: trimmed,
      };

      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setMessage("");
      setError(null);
      setIsLoading(true);

      abortControllerRef.current?.abort();
      abortControllerRef.current = new AbortController();

      try {
        const response = await fetch("/api/chatbot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextMessages.map((msg) => ({
              role: msg.role,
              content: msg.content,
            })),
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to get a response.");
        }

        const data = (await response.json()) as { answer?: string };
        const assistantReply = (data.answer || "").trim();

        if (!assistantReply) {
          throw new Error("Empty response from assistant.");
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-assistant`,
            role: "assistant",
            content: assistantReply,
          },
        ]);
      } catch (caughtError) {
        setError("I could not respond right now. Please try again.");
        if ((caughtError as Error).name !== "AbortError") {
          setMessages((prev) => [
            ...prev,
            {
              id: `${Date.now()}-assistant-error`,
              role: "assistant",
              content:
                "Sorry, I hit an error while processing that. Please try again.",
            },
          ]);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, message, messages]
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-window"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-[380px] overflow-hidden rounded-2xl border border-border/40 bg-background/60 shadow-2xl backdrop-blur-xl ring-1 ring-white/10"
          >
            <div className="relative overflow-hidden border-b border-border/40 bg-muted/30 p-4">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 opacity-50" />
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10 border-2 border-background shadow-sm">
                      <AvatarImage src={ASSISTANT_AVATAR} alt={ASSISTANT_NAME} />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {ASSISTANT_NAME}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      Portfolio Analyst
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full hover:bg-background/50"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex h-[320px] flex-col gap-4 overflow-y-auto bg-gradient-to-b from-background/20 to-background/40 p-4">
              {messages.map((item) => {
                const isAssistant = item.role === "assistant";

                return (
                  <motion.div
                    key={item.id}
                    variants={messageVariants}
                    className={cn(
                      "flex gap-3",
                      isAssistant ? "" : "flex-row-reverse self-end"
                    )}
                  >
                    <Avatar className="h-8 w-8 border border-border/40 shadow-sm">
                      {isAssistant ? (
                        <>
                          <AvatarImage src={ASSISTANT_AVATAR} />
                          <AvatarFallback className="bg-primary/10 text-primary">
                            AI
                          </AvatarFallback>
                        </>
                      ) : (
                        <>
                          <AvatarImage src="https://github.com/shadcn.png" />
                          <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                            ME
                          </AvatarFallback>
                        </>
                      )}
                    </Avatar>
                    <div
                      className={cn(
                        "flex max-w-[85%] flex-col gap-1",
                        isAssistant ? "" : "items-end"
                      )}
                    >
                      {isAssistant && (
                        <span className="text-xs font-medium text-muted-foreground">
                          {ASSISTANT_NAME}
                        </span>
                      )}
                      <div
                        className={cn(
                          "px-4 py-2.5 text-sm shadow-sm",
                          isAssistant
                            ? "rounded-2xl rounded-tl-none border border-border/20 bg-muted/50 backdrop-blur-sm"
                            : "rounded-2xl rounded-tr-none bg-primary text-primary-foreground shadow-md"
                        )}
                      >
                        <p className="whitespace-pre-wrap">{item.content}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3"
                >
                  <Avatar className="h-8 w-8 border border-border/40 shadow-sm">
                    <AvatarImage src={ASSISTANT_AVATAR} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      AI
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-1">
                    <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-tl-none border border-border/20 bg-muted/50 px-4 py-3 shadow-sm backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/40 [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/40 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/40" />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-border/40 bg-background/60 p-3 backdrop-blur-md">
              <form className="relative flex items-center gap-2" onSubmit={sendMessage}>
                <input
                  type="text"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={`Ask ${ASSISTANT_NAME} about this portfolio...`}
                  className="flex-1 rounded-full border border-border/40 bg-background/50 px-4 py-2.5 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-primary/50 focus:bg-background focus:ring-2 focus:ring-primary/10"
                />
                <Button
                  type="submit"
                  size="icon"
                  className="h-10 w-10 rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:shadow-primary/25"
                  disabled={!message.trim() || isLoading}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleOpen}
        className={cn(
          "group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full shadow-2xl transition-all duration-300",
          isOpen
            ? "rotate-90 bg-destructive text-destructive-foreground"
            : "bg-primary text-primary-foreground hover:shadow-primary/25"
        )}
      >
        <span className="absolute inset-0 -z-10 rounded-full bg-inherit opacity-20 blur-xl transition-opacity duration-300 group-hover:opacity-40" />
        {isOpen ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <MessageSquare className="h-6 w-6" />
        )}
      </motion.button>
    </div>
  );
}
