import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Globe, Menu, Plane, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { eagleContact } from "@/lib/eagle";

const links = [
  ["Flights", "/flights"], ["Visa Assistance", "/visa-assistance"], ["Tours", "/tours"], ["Destinations", "/destinations"], ["About", "/about"],
] as const;

export function EagleMark() {
  return <span className="eagle-mark" aria-hidden="true"><Plane /></span>;
}

function Wordmark() {
  return <Link to="/" className="eagle-wordmark" aria-label="Eagle Travel and Tour home"><EagleMark /><span className="eagle-wordmark-text"><strong>Eagle Travel</strong><small>AND TOUR · ADDIS ABABA</small></span></Link>;
}

export function EagleShell({ children, onStart }: { children: ReactNode; onStart?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const cta = onStart
    ? <Button className="header-cta" onClick={onStart}>Plan your trip</Button>
    : <Button className="header-cta" asChild><Link to="/" search={{ brief: true }}>Plan your trip</Link></Button>;
  return <div className="eagle-site">
    <header className="eagle-header">
      <div className="page-width eagle-header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(([name, path]) => <Link key={path} to={path} activeProps={{ className: "nav-current" }}>{name}</Link>)}</nav>
        <div className="header-actions">
          <Select defaultValue="en"><SelectTrigger className="lang-select" aria-label="Language"><Globe /><SelectValue /></SelectTrigger><SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="am" disabled lang="am">አማርኛ · soon</SelectItem></SelectContent></Select>
          {cta}
          <Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav page-width" aria-label="Mobile navigation">{links.map(([name, path]) => <Link key={path} to={path} onClick={() => setMenuOpen(false)}>{name}<ArrowUpRight /></Link>)}<Link to="/trip" onClick={() => setMenuOpen(false)}>Open my trip<ArrowUpRight /></Link></nav>}
    </header>
    {children}
    <footer className="eagle-footer">
      <div className="page-width">
        <div className="footer-top">
          <div><Wordmark /><p>Flights, visa assistance, tours, hotels and car rental — planned with a real advisor.</p></div>
          <nav className="footer-col" aria-label="Services"><h4>Services</h4><Link to="/flights">Flights</Link><Link to="/visa-assistance">Visa assistance</Link><Link to="/tours">Tours</Link><Link to="/services">Hotels & car rental</Link></nav>
          <nav className="footer-col" aria-label="Company"><h4>Company</h4><Link to="/destinations">Destinations</Link><Link to="/about">About</Link><Link to="/faq">FAQ</Link><Link to="/contact">Contact</Link><Link to="/trip">Open my trip</Link></nav>
          <div className="footer-col"><h4>Contact</h4>
            {eagleContact.phone && <a href={`tel:${eagleContact.phone}`}>{eagleContact.phone}</a>}
            {eagleContact.email && <a href={`mailto:${eagleContact.email}`}>{eagleContact.email}</a>}
            {eagleContact.whatsapp && <a href={`https://wa.me/${eagleContact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp</a>}
            {eagleContact.offices.map((office) => <span key={office}>{office}</span>)}
            {!eagleContact.phone && !eagleContact.email && !eagleContact.whatsapp && <span className="muted">Contact details will be published soon.</span>}
            <Link to="/" search={{ brief: true }}>Start a trip brief →</Link>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Eagle Travel and Tour</span><nav aria-label="Legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms and Conditions</Link></nav></div>
      </div>
    </footer>
  </div>;
}
