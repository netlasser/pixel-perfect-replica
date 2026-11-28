import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, pageHead } from "@/components/info-page";

export const Route = createFileRoute("/tours")({
  head: () => pageHead("Tours", "Travel experiences planned around your destination, dates and interests."),
  component: () => <InfoPage page="tours" service="Tours" />,
});
