import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Eagle Travel", "Eagle Travel and Tour helps travelers organize flights, visa assistance, tours, hotels and car rental with clear guidance and a direct human contact."),
  component: () => <InfoPage eyebrow="ABOUT US" title="About Eagle Travel" intro="Eagle Travel and Tour helps travelers organize flights, visa assistance, tours, hotels and car rental with clear guidance and a direct human contact."  items={[["Real advisors", "You speak with a person who explains your options and the next practical step."], ["Honest guidance", "We are clear about what we can arrange and what depends on airlines, hotels or authorities."]]} />,
});
