import { Fragment, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { ArrowDownLeft, ArrowUp, ExternalLink, MapPin, ShieldCheck, Sparkles, TrainFront } from "lucide-react";
import { Link } from "wouter";
import SiteLayout from "@/components/SiteLayout";

type Message = { role: "user" | "assistant"; content: string };
const prompts = [
  { icon: TrainFront, text: "How do I get to Tirur railway station?" },
  { icon: ShieldCheck, text: "How can I contact the municipality?" },
  { icon: MapPin, text: "What’s the PIN code for Chembra?" },
];
const sources = [
  { title: "Chembra locality", detail: "Locality profile · secondary directory", href: "https://www.onefivenine.com/india/villages/Malappuram/Tirur/Chembra" },
  { title: "Tirur Municipality", detail: "Official contact & citizen services", href: "https://tirurmunicipality.lsgkerala.gov.in/node/2" },
  { title: "Malappuram district", detail: "District administration · STD & PIN codes", href: "https://malappuram.nic.in/en/std-pin-codes/" },
];

function inlineText(text: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\))/g;
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    if (match[0].startsWith("**")) nodes.push(<strong key={match.index}>{match[0].slice(2, -2)}</strong>);
    else {
      const href = match[3];
      try {
        if (["http:", "https:"].includes(new URL(href).protocol)) nodes.push(<a key={match.index} href={href} target="_blank" rel="noreferrer">{match[2]}</a>);
        else nodes.push(match[2]);
      } catch { nodes.push(match[2]); }
    }
    cursor = pattern.lastIndex;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}
function AnswerText({ content }: { content: string }) {
  return <div className="markdown-answer">{content.trim().split(/\n\s*\n/).map((block, index) => {
    const lines = block.split("\n");
    if (lines.every((line) => /^\s*[-*]\s+/.test(line))) return <ul key={index}>{lines.map((line, item) => <li key={item}>{inlineText(line.replace(/^\s*[-*]\s+/, ""))}</li>)}</ul>;
    return <p key={index}>{lines.map((line, item) => <Fragment key={item}>{item > 0 && <br />}{inlineText(line)}</Fragment>)}</p>;
  })}</div>;
}

export default function Home() {
  const isStaticSite = import.meta.env.VITE_STATIC_SITE === "true";
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  async function send(text = draft) {
    if (isStaticSite) return;
    const question = text.trim();
    if (!question || busy) return;
    setDraft("");
    setError("");
    const next = [...messages, { role: "user" as const, content: question }];
    setMessages(next);
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-8).map(({ role, content }) => ({ role, content })) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Please try again in a moment.");
      setMessages((current) => [...current, { role: "assistant", content: data.answer }]);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
    } catch (cause) {
      setMessages((current) => current.slice(0, -1));
      setDraft(question);
      setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send();
  }

  return <SiteLayout active="assistant" title="AI assistant" pageClass="ai-page">
    <section className="assistant-column" id="assistant">
      <div className="intro">
        <div className="eyebrow"><span className="eyebrow-line" /> CHEMBRA · TIRUR · MALAPPURAM</div>
        <h1>Your place,<br /><span>made easier.</span></h1>
        <p>Ask about Chembra and nearby Tirur. Get a straight answer, with a source when we have one.</p>
      </div>
      {messages.length === 0 ? <div className="conversation-start">
        <div className="assistant-greeting"><span className="assistant-avatar"><Sparkles size={16} /></span><div><strong>Namaskaram. നമസ്കാരം.</strong><p>I’m your Chembra local guide. What can I help you find?</p></div></div>
        <div className="prompt-list">{prompts.map(({ icon: Icon, text }) => <button key={text} className="prompt-card" onClick={() => void send(text)} disabled={isStaticSite}><Icon size={17} /><span>{text}</span><ArrowDownLeft size={15} className="prompt-arrow" /></button>)}</div>
      </div> : <div className="chat-thread" aria-live="polite">
        {messages.map((message, index) => <div key={`${index}-${message.role}`} className={`message ${message.role}`}>
          {message.role === "assistant" && <span className="assistant-avatar small"><Sparkles size={14} /></span>}
          <div className="message-bubble">{message.role === "assistant" ? <AnswerText content={message.content} /> : message.content}</div>
        </div>)}
        {busy && <div className="message assistant"><span className="assistant-avatar small"><Sparkles size={14} /></span><div className="message-bubble thinking"><span /><span /><span /> Finding a helpful answer</div></div>}
        <div ref={bottomRef} />
      </div>}
      {error && <div className="error-box" role="alert"><span>{error}</span><button onClick={() => void send(draft)}>Retry</button></div>}
      <form className="composer" onSubmit={submit}>
        <textarea value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void send(); } }} placeholder={isStaticSite ? "AI chat is unavailable on this static site" : "Ask anything about Chembra…"} aria-label="Ask a question about Chembra" maxLength={1000} rows={2} disabled={busy || isStaticSite} />
        <div className="composer-bottom"><span>English or മലയാളം <span className="composer-dot">·</span> Shift + Enter for a new line</span><button className="send-button" type="submit" disabled={busy || isStaticSite || !draft.trim()} aria-label="Send question"><ArrowUp size={17} /></button></div>
      </form>
      <div className="privacy-note">{isStaticSite ? "AI chat needs a server and isn’t available on this GitHub Pages version." : "Answers can be wrong. Check important details with the linked source."}</div>
      <div className="sources-section"><div className="section-kicker">LOCAL SOURCES</div><div className="sources-list">{sources.map((source) => <a key={source.title} href={source.href} target="_blank" rel="noreferrer" className="source-row"><span><strong>{source.title}</strong><small>{source.detail}</small></span><ExternalLink size={14} /></a>)}</div></div>
      <div className="page-shortcut"><span>Looking for the map or civic help?</span><Link href="/map">Open the live map <ArrowDownLeft size={14} /></Link><Link href="/services">View public services <ArrowDownLeft size={14} /></Link></div>
    </section>
  </SiteLayout>;
}
