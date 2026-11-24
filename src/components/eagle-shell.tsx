import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { eagleContact } from "@/lib/eagle";

const links = [
  ["Services", "/services"], ["Destinations", "/destinations"], ["Travel Guides", "/travel-guides"], ["About", "/about"], ["Contact", "/contact"],
] as const;

export function EagleShell({ children, onStart }: { children: ReactNode; onStart?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="eagle-site">
    <header className="eagle-header">
      <Link to="/" className="eagle-wordmark" aria-label="Eagle Travel and Tour home"><strong>EAGLE</strong><span>TRAVEL AND TOUR</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([name, path]) => <Link key={path} to={path} activeProps={{ className: "nav-current" }}>{name}</Link>)}</nav>
      <div className="header-actions">
        {eagleContact.whatsapp && <Button variant="link" asChild><a href={`https://wa.me/${eagleContact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight /></a></Button>}
        {onStart ? <Button className="header-cta" onClick={onStart}>Start your trip brief <ArrowUpRight /></Button> : <Button className="header-cta" asChild><Link to="/" search={{ brief: true }}>Start your trip brief <ArrowUpRight /></Link></Button>}
        <Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{links.map(([name, path]) => <Link key={path} to={path} onClick={() => setMenuOpen(false)}>{name}<ArrowUpRight /></Link>)}</nav>}
    </header>
    {children}
    <footer className="eagle-footer">
      <div className="footer-top"><div><Link to="/" className="eagle-wordmark"><strong>EAGLE</strong><span>TRAVEL AND TOUR</span></Link><p>Tell us once.<br />We’ll help organize the journey.</p></div><nav aria-label="Footer navigation">{links.map(([name, path]) => <Link key={path} to={path}>{name}</Link>)}<Link to="/faq">FAQ</Link></nav><div className="footer-contact"><span className="eyebrow">LET’S PLAN YOUR JOURNEY</span><Link to="/" search={{ brief: true }}>Start your trip brief <ArrowUpRight /></Link>{eagleContact.phone && <a href={`tel:${eagleContact.phone}`}>{eagleContact.phone}</a>}{eagleContact.email && <a href={`mailto:${eagleContact.email}`}>{eagleContact.email}</a>}{eagleContact.offices.map((office) => <p key={office}>{office}</p>)}</div></div>
      <div className="footer-bottom"><span>Eagle Travel and Tour</span><div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms and Conditions</Link></div><span>East Africa & beyond</span></div>
    </footer>
  </div>;
}