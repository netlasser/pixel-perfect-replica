import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EagleShell } from "@/components/eagle-shell";
import { useLanguage } from "@/components/language-provider";
import { useLocalizedMetadata } from "@/components/localized-metadata";
import type { Service } from "@/lib/eagle";
import type { InfoPageKey } from "@/lib/i18n";

export function InfoPage({ page, service }: { page: InfoPageKey; service?: Service }) {
  const { copy } = useLanguage();
  const content = copy.pages[page];
  useLocalizedMetadata(content.title, content.intro);

  return (
    <EagleShell>
      <main className="content-page page-width">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1 className="display">{content.title}</h1>
        <p className="content-intro">{content.intro}</p>
        {content.items.length > 0 && (
          <div className="content-grid">
            {content.items.map((item) => {
              const heading = item[0] ?? "";
              const body = item[1] ?? "";
              return <article key={heading}><h2>{heading}</h2><p>{body}</p></article>;
            })}
          </div>
        )}
        <div className="content-actions">
          <Button className="header-cta" asChild>
            <Link to="/" search={service ? { brief: true, service } : { brief: true }}>{copy.nav.plan} <ArrowUpRight /></Link>
          </Button>
        </div>
      </main>
    </EagleShell>
  );
}

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Eagle Travel and Tour` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Eagle Travel and Tour` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
