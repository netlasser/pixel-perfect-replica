import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EagleShell } from "@/components/eagle-shell";
import type { Service } from "@/lib/eagle";

export function InfoPage({ eyebrow, title, intro, items = [], service }: { eyebrow: string; title: string; intro: string; items?: [string, string][]; service?: Service }) {
  return <EagleShell><main className="content-page page-width">
    <p className="eyebrow">{eyebrow}</p>
    <h1 className="display">{title}</h1>
    <p className="content-intro">{intro}</p>
    {items.length > 0 && <div className="content-grid">{items.map(([heading, body]) => <article key={heading}><h2>{heading}</h2><p>{body}</p></article>)}</div>}
    <div className="content-actions"><Button className="header-cta" asChild><Link to="/" search={service ? { brief: true, service } : { brief: true }}>Plan your trip <ArrowUpRight /></Link></Button></div>
  </main></EagleShell>;
}

export function pageHead(title: string, description: string) {
  return { meta: [
    { title: `${title} — Eagle Travel and Tour` }, { name: "description", content: description },
    { property: "og:title", content: `${title} — Eagle Travel and Tour` }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] };
}
