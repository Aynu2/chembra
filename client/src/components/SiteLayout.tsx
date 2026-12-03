import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "wouter";

type Section = "assistant" | "map" | "services";

export default function SiteLayout({ active, title, pageClass, children }: {
  active: Section;
  title: string;
  pageClass?: string;
  children: ReactNode;
}) {
  const items: { key: Section; href: string; label: string; icon: typeof MessageCircle }[] = [
    { key: "assistant", href: "/", label: "AI assistant", icon: MessageCircle },
    { key: "map", href: "/map", label: "Live map", icon: MapPin },
    { key: "services", href: "/services", label: "Public services", icon: Phone },
  ];
  return (
    <div className="app-shell">
      <aside className="rail">
        <Link className="brand" href="/" aria-label="Chembra home">
          <span className="brand-mark"><MapPin size={20} strokeWidth={2.3} /></span>
          <span className="brand-name">chembra<span>.</span><small>LOCAL ASSISTANT</small></span>
        </Link>
        <div className="rail-label">YOUR PLACE</div>
        <div className="place-chip"><span className="place-dot" /><span className="place-copy"><strong>Chembra</strong><small>Tirur, Kerala</small></span><span className="online-dot" title="Assistant ready" /></div>
        <div className="rail-label rail-label-spaced">EXPLORE</div>
        <nav className="nav-list" aria-label="Main navigation">
          {items.map(({ key, href, label, icon: Icon }) => <Link key={key} href={href} className={`nav-item ${active === key ? "active" : ""}`} aria-current={active === key ? "page" : undefined}><Icon size={16} />{label}</Link>)}
        </nav>
        <div className="rail-spacer" />
        <div className="source-note"><span><ExternalLink size={16} /></span><p>Local information links back to its source. Check important details with the official provider.</p></div>
        <div className="rail-footer">Made for Chembra <span>·</span> ചെമ്പ്ര</div>
      </aside>
      <main className="main">
        <header className="topbar">
          <Link className="mobile-brand" href="/" aria-label="Chembra Local Assistant"><span className="brand-mark"><MapPin size={17} /></span><span>chembra<span>.</span></span></Link>
          <div className="breadcrumb"><span>Malappuram</span><span className="crumb-slash">/</span><strong>{title}</strong></div>
          <a className="topbar-link" href="https://tirurmunicipality.lsgkerala.gov.in/node/2" target="_blank" rel="noreferrer">Tirur Municipality <ExternalLink size={13} /></a>
        </header>
        <nav className="mobile-nav" aria-label="Main navigation">
          {items.map(({ key, href, label, icon: Icon }) => <Link key={key} href={href} className={`mobile-nav-item ${active === key ? "active" : ""}`} aria-current={active === key ? "page" : undefined}><Icon size={14} />{label}</Link>)}
        </nav>
        <div className={`workspace single-page ${pageClass ?? ""}`}>{children}</div>
        <footer className="page-footer"><span>Chembra local assistant</span><span>Information links to its source. Verify urgent or time-sensitive details.</span></footer>
      </main>
    </div>
  );
}
