import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Plane, FileCheck2, Compass, BedDouble, CarFront, ShieldCheck, MessageSquareText, Check, Search, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useLanguage } from "@/components/language-provider";
import { EagleMark } from "@/components/eagle-shell";
import { pageDetails, pageLabels } from "@/lib/page-details";
import { services, type Service } from "@/lib/eagle";
import type { InfoPageKey } from "@/lib/i18n";
import departure from "@/assets/hero-departure.jpg.asset.json";
import dubai from "@/assets/dest-dubai.jpg.asset.json";
import istanbul from "@/assets/dest-istanbul.jpg.asset.json";
import nairobi from "@/assets/dest-nairobi.jpg.asset.json";
import cairo from "@/assets/dest-cairo.jpg.asset.json";
import london from "@/assets/dest-london.jpg.asset.json";
import paris from "@/assets/dest-paris.jpg.asset.json";

const places = [
  { key: "dubai", image: dubai, code: "DXB", africa: false },
  { key: "istanbul", image: istanbul, code: "IST", africa: false },
  { key: "nairobi", image: nairobi, code: "NBO", africa: true },
  { key: "cairo", image: cairo, code: "CAI", africa: true },
  { key: "london", image: london, code: "LHR", africa: false },
  { key: "paris", image: paris, code: "CDG", africa: false },
] as const;
const serviceIcons = [Plane, FileCheck2, Compass, BedDouble, CarFront];

export function DistinctPage({ page, service }: { page: InfoPageKey; service?: Service }) {
  const { copy, language } = useLanguage();
  const content = copy.pages[page];
  const detail = pageDetails[page][language];
  const labels = pageLabels[language];
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const cta = (selected?: Service, destination?: string) => (
    <Button asChild className="editorial-cta"><Link to="/" search={{ brief: true, ...(selected ? { service: selected } : {}), ...(destination ? { destination } : {}) }}>{labels.prepare}<ArrowUpRight /></Link></Button>
  );
  const title = <><p className="eyebrow">{content.eyebrow}</p><h1 className="display">{content.title}</h1></>;
  const articles = detail.items.map(([heading, body], index) => <article key={heading}><span className="editorial-number">0{index + 1}</span><div><h3>{heading}</h3><p>{body}</p></div></article>);

  if (page === "flights") return <main className="distinct-page flights-page">
    <section className="flight-cover"><img src={departure.url} alt={copy.home.heroAlt} /><div className="page-width flight-cover-copy">{title}<p>{content.intro}</p>{cta("Flights")}</div></section>
    <section className="flight-strip page-width">{content.items.slice(0, 3).map(([heading, body], i) => <article key={heading}><Plane aria-hidden="true" /><span>0{i + 1}</span><h2>{heading}</h2><p>{body}</p></article>)}</section>
    <section className="page-width editorial-section"><div className="editorial-heading"><p className="eyebrow">{labels.before}</p><h2>{detail.heading}</h2><p>{detail.note}</p></div><div className="flight-considerations">{articles}</div></section>
    <Related page={page} />
  </main>;

  if (page === "visa") return <main className="distinct-page visa-page">
    <section className="page-width visa-intro">{title}<p className="editorial-lede">{content.intro}</p>{cta("Visa assistance")}<div className="visa-boundary"><ShieldCheck aria-hidden="true" /><p>{content.items[2]?.[1]}</p></div></section>
    <section className="visa-workspace"><div className="page-width visa-workspace-grid"><div className="editorial-heading"><FileCheck2 className="editorial-symbol" aria-hidden="true" /><p className="eyebrow">{labels.checklist}</p><h2>{detail.heading}</h2><p>{detail.note}</p></div><div className="visa-checklist">{articles}<div className="privacy-reminder"><ShieldCheck aria-hidden="true" /><p>{copy.brief.contactNote}</p></div></div></div></section><Related page={page} />
  </main>;

  if (page === "tours") return <main className="distinct-page tours-page">
    <section className="page-width tour-intro">{title}<p className="editorial-lede">{content.intro}</p>{cta("Tours")}</section>
    <section className="page-width tour-mosaic">{[istanbul, nairobi, paris].map((image, index) => <article key={image.asset_id}><img src={image.url} alt={[copy.home.destinationPlaces.istanbul.alt, copy.home.destinationPlaces.nairobi.alt, copy.home.destinationPlaces.paris.alt][index] ?? ""} /><div><span className="editorial-number">0{index + 1}</span><h2>{detail.items[index]?.[0]}</h2><p>{detail.items[index]?.[1]}</p></div></article>)}</section>
    <section className="tour-planning"><div className="page-width"><p className="eyebrow">{labels.before}</p><h2>{detail.heading}</h2><p>{detail.note}</p><div className="tour-inclusions"><Compass aria-hidden="true" /><div><h3>{detail.items[3]?.[0]}</h3><p>{detail.items[3]?.[1]}</p></div>{cta("Tours")}</div></div></section><Related page={page} />
  </main>;

  if (page === "destinations") return <main className="distinct-page destination-page">
    <section className="page-width destination-heading">{title}<p className="editorial-lede">{content.intro}</p><div className="destination-filters" role="group" aria-label={content.title}>{[["all", labels.all], ["africa", labels.africa], ["beyond", labels.beyond]].map(([value, label]) => <Button key={value} variant={filter === value ? "default" : "outline"} aria-pressed={filter === value} onClick={() => setFilter(value ?? "all")}>{label}</Button>)}</div></section>
    <section className="page-width destination-journal">{places.map((place, index) => {
      if (filter === "africa" && !place.africa || filter === "beyond" && place.africa) return null;
      const text = copy.home.destinationPlaces[place.key];
      return <article key={place.code}><img src={place.image.url} alt={text.alt} loading="lazy" /><div><span className="eyebrow">{place.code}</span><h2>{text.name}</h2><p>{detail.items[index]?.[1]}</p>{cta(undefined, text.name)}</div></article>;
    })}</section><section className="page-width destination-footnote"><h2>{detail.heading}</h2><p>{detail.note}</p>{cta()}</section><Related page={page} />
  </main>;

  if (page === "services") return <main className="distinct-page services-page"><section className="page-width service-directory-heading">{title}<p className="editorial-lede">{detail.heading}</p><p>{detail.note}</p></section><section className="page-width service-directory">{services.map(({ name }, index) => { const Icon = serviceIcons[index] ?? Compass; return <article key={name}><span className="editorial-number">0{index + 1}</span><Icon aria-hidden="true" /><h2>{copy.services[name]}</h2><p>{detail.items[index]?.[1]}</p>{cta(name)}</article>; })}</section><Related page={page} /></main>;

  if (page === "about") return <main className="distinct-page about-page"><section className="page-width about-manifesto">{title}<div className="about-statement"><h2>{detail.heading}</h2><p>{content.intro}</p><div className="about-signature"><EagleMark /><span>{copy.home.region}</span></div></div></section><section className="about-principles"><div className="page-width"><p className="eyebrow">{copy.home.whyEyebrow}</p><p className="about-note">{detail.note}</p><div>{articles}</div>{cta()}</div></section><Related page={page} /></main>;

  if (page === "contact") return <main className="distinct-page contact-page"><section className="page-width contact-heading">{title}<p className="editorial-lede">{detail.heading}</p></section><section className="page-width contact-choices">{detail.items.map(([heading, body], index) => <article key={heading}><MessageSquareText aria-hidden="true" /><span className="editorial-number">0{index + 1}</span><h2>{heading}</h2><p>{body}</p>{index === 0 ? cta() : <Button variant="outline" asChild><Link to={index === 1 ? "/trip" : "/faq"}>{labels.explore}<ArrowRight /></Link></Button>}</article>)}</section><section className="contact-status"><div className="page-width"><span className="status-dot" /><h2>{copy.nav.contact}</h2><p>{detail.note}</p></div></section><Related page={page} /></main>;

  if (page === "faq") {
    const questions = [...content.items, ...detail.items].filter((item) => item.join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()));
    return <main className="distinct-page faq-page"><section className="page-width faq-layout"><div className="faq-heading">{title}<p className="editorial-lede">{content.intro}</p><p>{detail.note}</p>{cta()}</div><div className="faq-answers"><label className="faq-search"><Search aria-hidden="true" /><Input aria-label={labels.search} placeholder={labels.search} value={query} onChange={(event) => setQuery(event.target.value)} /></label><Accordion type="single" collapsible>{questions.map(([question, answer], index) => <AccordionItem key={question} value={`question-${index}`}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent>{answer}</AccordionContent></AccordionItem>)}</Accordion>{questions.length === 0 && <p role="status">{labels.empty}</p>}</div></section><Related page={page} /></main>;
  }

  if (page === "privacy") return <main className="distinct-page privacy-page"><section className="page-width privacy-heading"><ShieldCheck className="editorial-symbol" aria-hidden="true" />{title}<p className="editorial-lede">{detail.heading}</p><p className="policy-notice">{detail.note}</p></section><section className="page-width privacy-flow">{articles}</section><section className="privacy-bottom"><div className="page-width"><ShieldCheck aria-hidden="true" /><h2>{labels.privacy}</h2><p>{detail.items[4]?.[1]}</p><Button variant="outline" asChild><Link to="/contact">{copy.nav.contact}<ArrowRight /></Link></Button></div></section></main>;

  if (page === "terms") return <main className="distinct-page terms-page"><section className="page-width terms-heading">{title}<p className="editorial-lede">{detail.heading}</p><p className="policy-notice">{detail.note}</p></section><div className="page-width terms-layout"><nav aria-label={labels.overview}>{detail.items.map(([heading], index) => <a key={heading} href={`#term-${index}`}>0{index + 1}<span>{heading}</span></a>)}</nav><section>{detail.items.map(([heading, body], index) => <article id={`term-${index}`} key={heading}><span className="editorial-number">0{index + 1}</span><h2>{heading}</h2><p>{body}</p></article>)}<Button variant="outline" asChild><Link to="/privacy">{copy.nav.privacy}<ArrowRight /></Link></Button></section></div></main>;

  return <main className="distinct-page trip-page"><section className="page-width trip-heading"><FolderOpen className="editorial-symbol" aria-hidden="true" />{title}<p className="editorial-lede">{detail.heading}</p><p className="trip-status"><span className="status-dot" />{labels.status}</p><p>{detail.note}</p></section><section className="page-width trip-continuation">{detail.items.map(([heading, body], index) => <article key={heading}><span className="trip-step"><Check aria-hidden="true" />0{index + 1}</span><div><h2>{heading}</h2><p>{body}</p></div></article>)}{cta(service)}</section><Related page={page} /></main>;
}

function Related({ page }: { page: InfoPageKey }) {
  const { copy, language } = useLanguage();
  return <aside className="page-width related-pages"><span>{pageLabels[language].related}</span><Button variant="ghost" asChild><Link to={page === "services" ? "/destinations" : "/services"}>{page === "services" ? copy.nav.destinations : copy.nav.services}<ArrowUpRight /></Link></Button><Button variant="ghost" asChild><Link to={page === "faq" ? "/contact" : "/faq"}>{page === "faq" ? copy.nav.contact : copy.nav.faq}<ArrowUpRight /></Link></Button></aside>;
}
