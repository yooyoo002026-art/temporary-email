import { useState, useEffect } from "react";
import { Copy, RefreshCw, Mail, Clock } from "lucide-react";

interface MessageListItem {
  id: string;
  from?: {
    address?: string;
    name?: string;
  };
  subject?: string;
  intro?: string;
  createdAt: string;
}

interface MessageDetail extends MessageListItem {
  text?: string;
  html?: string[];
}

interface Session {
  address: string;
  token: string;
  id: string;
  createdAt: number;
  expiresAt: number;
}

export default function Home() {
  const [session, setSession] = useState<Session | null>(null);
  const [messages, setMessages] = useState<MessageListItem[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<MessageDetail | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("tempmail:session");
      if (stored) {
        const session: Session = JSON.parse(stored);
        if (Date.now() < session.expiresAt) {
          setSession(session);
          loadMessages(session.token);
        } else {
          generateNewSession();
        }
      } else {
        generateNewSession();
      }
    } catch {
      localStorage.removeItem("tempmail:session");
      generateNewSession();
    }
  }, []);

  useEffect(() => {
    if (!session) return;

    const interval = setInterval(() => {
      const remaining = Math.max(0, session.expiresAt - Date.now());
      setTimeRemaining(remaining);

      if (remaining === 0) {
        generateNewSession();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [session]);

  useEffect(() => {
    if (!session) return;

    const interval = setInterval(() => {
      loadMessages(session.token);
    }, 5000);

    return () => clearInterval(interval);
  }, [session]);

  const generateNewSession = async () => {
    setLoading(true);
    setError(null);
    try {
      const domainResponse = await fetch("https://api.mail.tm/domains", {
        headers: {
          Accept: "application/ld+json",
        },
      });
      if (!domainResponse.ok) {
        throw new Error("Unable to fetch domains");
      }
      const domains = await domainResponse.json();
      const domain = domains["hydra:member"]?.[0];
      if (!domain?.domain) {
        throw new Error("No available domains");
      }

      const password = Math.random().toString(36).substring(2, 15);
      const address = `${Math.random().toString(36).substring(2, 12)}@$${
        domain.domain
      }`.replace("@$", "@");

      const accountResponse = await fetch("https://api.mail.tm/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, password }),
      });

      if (!accountResponse.ok) {
        const err = await accountResponse.json();
        throw new Error(err?.message || "Unable to create account");
      }

      const account = await accountResponse.json();

      const tokenResponse = await fetch("https://api.mail.tm/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address: account.address,
          password,
        }),
      });

      if (!tokenResponse.ok) {
        throw new Error("Unable to generate access token");
      }

      const token = await tokenResponse.json();
      if (!token?.token) {
        throw new Error("Invalid token response");
      }

      const newSession: Session = {
        address: account.address,
        token: token.token,
        id: account.id,
        createdAt: Date.now(),
        expiresAt: Date.now() + 3600000,
      };

      setSession(newSession);
      localStorage.setItem("tempmail:session", JSON.stringify(newSession));
      setMessages([]);
      setSelectedMessage(null);
      localStorage.removeItem("tempmail:messages");
      localStorage.removeItem("tempmail:selectedMessageId");
      await loadMessages(newSession.token);
    } catch (error) {
      console.error("Error generating session:", error);
      setError(
        "We couldn't generate an email address right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (token: string) => {
    try {
      const response = await fetch("https://api.mail.tm/messages", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/ld+json",
        },
      });

      if (!response.ok) {
        throw new Error("Unable to fetch messages");
      }

      const data = await response.json();
      const messageList: MessageListItem[] = (data["hydra:member"] || []).sort(
        (a: MessageListItem, b: MessageListItem) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      setMessages(messageList);
      localStorage.setItem("tempmail:messages", JSON.stringify(messageList));

      const storedSelectedId = localStorage.getItem("tempmail:selectedMessageId");
      if (storedSelectedId) {
        const msg = messageList.find((m) => m.id === storedSelectedId);
        if (msg) {
          await loadMessageDetail(storedSelectedId, token);
        } else {
          setSelectedMessage(null);
          localStorage.removeItem("tempmail:selectedMessageId");
        }
      }
    } catch (error) {
      console.error("Error loading messages:", error);
    }
  };

  const loadMessageDetail = async (id: string, token: string) => {
    try {
      const response = await fetch(`https://api.mail.tm/messages/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/ld+json",
        },
      });

      if (!response.ok) {
        throw new Error("Unable to fetch message detail");
      }

      const data: MessageDetail = await response.json();
      setSelectedMessage(data);
    } catch (error) {
      console.error("Error loading message detail:", error);
    }
  };

  const handleRefresh = async () => {
    if (!session || refreshing) return;
    setRefreshing(true);
    await loadMessages(session.token);
    setRefreshing(false);
  };

  const handleSelectMessage = async (message: MessageListItem) => {
    if (!session) return;
    localStorage.setItem("tempmail:selectedMessageId", message.id);
    await loadMessageDetail(message.id, session.token);
  };

  const handleCopyEmail = async () => {
    if (!session) return;
    try {
      await navigator.clipboard.writeText(session.address);
    } catch {
      setError("Unable to copy address. Please copy it manually.");
    }
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / 1000 / 60) % 60);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const formatMessageTime = (date: string) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getFromLabel = (message?: MessageListItem | MessageDetail | null) => {
    if (!message?.from) return "Unknown sender";
    return message.from.name
      ? `${message.from.name} <${message.from.address}>`
      : message.from.address || "Unknown sender";
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="text-white text-center max-w-md">
          <div className="animate-spin inline-block">
            <Mail className="w-12 h-12" />
          </div>
          <p className="mt-4">Generating your temporary email...</p>
          {error && (
            <div className="mt-4 bg-red-500/10 border border-red-500/30 text-red-200 text-sm rounded-lg p-3">
              {error}
            </div>
          )}
          <button
            onClick={generateNewSession}
            className="mt-4 inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded text-sm"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 sm:p-8">
      {error && (
        <div className="max-w-6xl mx-auto mb-6 bg-red-500/10 border border-red-500/30 text-red-200 text-sm rounded-lg p-4">
          {error}
        </div>
      )}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg mb-4">
            <span className="text-white font-bold text-xl">T</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Temporary Email
          </h1>
          <p className="text-slate-400">
            Disposable, anonymous email that expires in 1 hour
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mb-8">
          <p className="text-slate-400 text-sm mb-2">Active Address</p>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <code className="flex-1 bg-slate-900 border border-slate-600 rounded px-4 py-3 text-cyan-400 font-mono text-sm break-all">
              {session.address}
            </code>
            <button
              onClick={handleCopyEmail}
              className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded font-medium transition-colors"
            >
              <Copy className="w-4 h-4" />
              <span className="hidden sm:inline">Copy</span>
            </button>
            <button
              onClick={generateNewSession}
              disabled={loading}
              className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded font-medium transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">New</span>
            </button>
            {error && (
              <div className="mt-3 text-xs text-red-300">
                {error}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 bg-slate-800/50 border border-slate-700 rounded-lg flex flex-col">
            <div className="p-6 border-b border-slate-700 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  Inbox
                </h2>
                <p className="text-slate-400 text-sm mt-1">
                  {messages.length} message{messages.length !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="p-2 hover:bg-slate-700 rounded transition-colors disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-5 h-5 text-cyan-400 ${
                    refreshing ? "animate-spin" : ""
                  }`}
                />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto max-h-96 sm:max-h-none">
              {messages.length === 0 ? (
                <div className="p-8 text-center text-slate-400">
                  <Mail className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">No messages yet</p>
                  <p className="text-xs mt-2">
                    Use this email to sign up on services and your messages will appear here
                  </p>
                </div>
              ) : (
                <div>
                  {messages.map((msg) => (
                    <button
                      key={msg.id}
                      onClick={() => handleSelectMessage(msg)}
                      className={`w-full text-left p-4 border-b border-slate-700 hover:bg-slate-700/30 transition-colors ${
                        selectedMessage?.id === msg.id
                          ? "bg-slate-700/50 border-l-2 border-l-cyan-400"
                          : ""
                      }`}
                    >
                      <p className="text-white font-medium text-sm truncate">
                        {getFromLabel(msg)}
                      </p>
                      <p className="text-slate-400 text-xs mt-1">
                        {formatMessageTime(msg.createdAt)}
                      </p>
                      <p className="text-slate-300 text-sm mt-2 line-clamp-2">
                        {msg.subject || "(No subject)"}
                      </p>
                      <p className="text-slate-500 text-xs mt-1 line-clamp-2">
                        {(msg.intro || "No preview available").substring(0, 100)}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-cyan-400" />
                <p className="text-slate-400 text-sm">Time remaining</p>
              </div>
              <p className="text-5xl font-mono font-bold text-cyan-400">
                {formatTime(timeRemaining)}
              </p>
              <p className="text-slate-400 text-sm mt-2">
                Email will auto-regenerate when timer expires
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 flex-1">
              {!selectedMessage ? (
                <div className="text-center text-slate-400 py-12">
                  <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">Select a message to read</p>
                </div>
              ) : (
                <div>
                  <div className="mb-6 pb-6 border-b border-slate-700">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {selectedMessage.subject || "(No subject)"}
                    </h3>
                    <p className="text-slate-400 text-sm">
                      {formatMessageTime(selectedMessage.createdAt)}
                    </p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">
                        From
                      </p>
                      <p className="text-white text-sm">
                        {getFromLabel(selectedMessage)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">
                        To
                      </p>
                      <code className="text-cyan-400 text-sm font-mono break-all">
                        {session.address}
                      </code>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 rounded p-4 text-slate-300 text-sm whitespace-pre-wrap break-words max-h-96 overflow-y-auto">
                    {selectedMessage.text ||
                      selectedMessage.intro ||
                      "(No content)"}
                  </div>

                  <p className="text-slate-500 text-xs mt-6 pt-4 border-t border-slate-700">
                    This email address will be permanently deleted when it expires
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
