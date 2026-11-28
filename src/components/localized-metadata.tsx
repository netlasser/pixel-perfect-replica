import { useEffect } from "react";
import { useLanguage } from "@/components/language-provider";

export function useLocalizedMetadata(title: string, description: string) {
  const { copy } = useLanguage();

  useEffect(() => {
    const fullTitle = `${title} — ${copy.brand.name}`;
    document.title = fullTitle;
    const metadata = [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', fullTitle],
      ['meta[property="og:description"]', description],
    ] as const;
    metadata.forEach(([selector, content]) => document.querySelector(selector)?.setAttribute("content", content));
  }, [copy.brand.name, description, title]);
}
