import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Eagle Travel", "Eagle Travel and Tour helps travelers organize flights, visa assistance, tours, hotels and car rental with clear guidance and a direct human contact."),
  component: () => <InfoPage page="about" />,
});
