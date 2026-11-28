import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/components/language-provider";
import { eagleContact } from "@/lib/eagle";
import logo from "@/assets/eagle-travel-agency-logo.png.asset.json";

export function EagleMark() {
  return (
    <span className="eagle-mark">
      <img src={logo.url} alt="" width="1447" height="538" />
    </span>
  );
}

function Wordmark() {
  const { copy } = useLanguage();
  return (
    <Link to="/" className="eagle-wordmark" aria-label={copy.brand.home}>
      <EagleMark />
    </Link>
  );
}

function LanguageSelect({ mobile = false }: { mobile?: boolean }) {
  const { language, setLanguage, copy } = useLanguage();
  return (
    <Select value={language} onValueChange={(value) => setLanguage(value === "am" ? "am" : "en")}>
      <SelectTrigger className={mobile ? "mobile-lang-select" : "lang-select"} aria-label={copy.nav.language}>
        <Globe aria-hidden="true" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en">English</SelectItem>
        <SelectItem value="am" lang="am">አማርኛ</SelectItem>
      </SelectContent>
    </Select>
  );
}

export function EagleShell({ children, onStart }: { children: ReactNode; onStart?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { copy } = useLanguage();
  const links = [
    [copy.nav.flights, "/flights"],
    [copy.nav.visa, "/visa-assistance"],
    [copy.nav.tours, "/tours"],
    [copy.nav.destinations, "/destinations"],
    [copy.nav.about, "/about"],
  ] as const;
  const cta = onStart ? (
    <Button className="header-cta" onClick={onStart}>{copy.nav.plan}</Button>
  ) : (
    <Button className="header-cta" asChild><Link to="/" search={{ brief: true }}>{copy.nav.plan}</Link></Button>
  );

  return (
    <div className="eagle-site">
      <header className="eagle-header">
        <div className="page-width eagle-header-inner">
          <Wordmark />
          <nav className="desktop-nav" aria-label={copy.nav.mainNavigation}>
            {links.map(([name, path]) => <Link key={path} to={path} activeProps={{ className: "nav-current" }}>{name}</Link>)}
          </nav>
          <div className="header-actions">
            <LanguageSelect />
            {cta}
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-button"
              aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav page-width" aria-label={copy.nav.mobileNavigation}>
            <div className="mobile-language"><span>{copy.nav.language}</span><LanguageSelect mobile /></div>
            {links.map(([name, path]) => (
              <Link key={path} to={path} onClick={() => setMenuOpen(false)}>{name}<ArrowUpRight /></Link>
            ))}
            <Link to="/trip" onClick={() => setMenuOpen(false)}>{copy.nav.openTrip}<ArrowUpRight /></Link>
          </nav>
        )}
      </header>
      {children}
      <footer className="eagle-footer">
        <div className="page-width">
          <div className="footer-top">
            <div><Wordmark /><p>{copy.footer.tagline}</p></div>
            <nav className="footer-col" aria-label={copy.nav.services}>
              <h4>{copy.nav.services}</h4>
              <Link to="/flights">{copy.nav.flights}</Link>
              <Link to="/visa-assistance">{copy.services["Visa assistance"]}</Link>
              <Link to="/tours">{copy.nav.tours}</Link>
              <Link to="/services">{copy.services.Hotels} & {copy.services["Car rental"]}</Link>
            </nav>
            <nav className="footer-col" aria-label={copy.nav.company}>
              <h4>{copy.nav.company}</h4>
              <Link to="/destinations">{copy.nav.destinations}</Link>
              <Link to="/about">{copy.nav.about}</Link>
              <Link to="/faq">{copy.nav.faq}</Link>
              <Link to="/contact">{copy.nav.contact}</Link>
              <Link to="/trip">{copy.nav.openTrip}</Link>
            </nav>
            <div className="footer-col">
              <h4>{copy.nav.contact}</h4>
              {eagleContact.phone && <a href={`tel:${eagleContact.phone}`}>{eagleContact.phone}</a>}
              {eagleContact.email && <a href={`mailto:${eagleContact.email}`}>{eagleContact.email}</a>}
              {eagleContact.whatsapp && <a href={`https://wa.me/${eagleContact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp</a>}
              {eagleContact.offices.map((office) => <span key={office}>{office}</span>)}
              {!eagleContact.phone && !eagleContact.email && !eagleContact.whatsapp && <span className="muted">{copy.footer.contactFallback}</span>}
              <Link to="/" search={{ brief: true }}>{copy.nav.startBrief}</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {copy.brand.name}</span>
            <nav aria-label={copy.nav.legal}><Link to="/privacy">{copy.nav.privacy}</Link><Link to="/terms">{copy.nav.terms}</Link></nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
