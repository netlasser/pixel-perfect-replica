import { describe, expect, it } from "vitest";
import { briefMessage, briefSchema, initialBrief, translateBriefError, whatsappLink } from "@/lib/eagle";
import { translations } from "@/lib/i18n";

const completeBrief = {
  ...initialBrief,
  destination: "ዱባይ",
  origin: "አዲስ አበባ",
  name: "ሰላም",
  phone: "+251911234567",
};

describe("Amharic trip briefs", () => {
  it("translates service names, row labels, journey type, and inquiry status in saved text", () => {
    const message = briefMessage(completeBrief, translations.am);

    expect(message).toContain("አገልግሎቶች: በረራዎች");
    expect(message).toContain("መድረሻ: ዱባይ");
    expect(message).toContain("የጉዞ አይነት: ሄደ ተመልሶ");
    expect(message).toContain("ይህ የጉዞ ጥያቄ ነው፤ የተረጋገጠ ቦታ ማስያዝ አይደለም።");
    expect(message).not.toContain("Services:");
  });

  it("uses the same Amharic message in a WhatsApp link", () => {
    const link = whatsappLink(completeBrief, "+251911234567", translations.am);

    expect(link).toContain("https://wa.me/251911234567?text=");
    expect(decodeURIComponent(link ?? "")).toContain("ሰላም ኢግል ትራቨል።");
    expect(decodeURIComponent(link ?? "")).toContain("ስም: ሰላም");
  });

  it("translates validation messages without changing the validation rule", () => {
    const result = briefSchema.safeParse({ ...initialBrief, name: "ሰላም" });
    const message = result.success ? "" : result.error.issues.find((issue) => issue.path[0] === "phone")?.message;

    expect(message).toBe("Add a phone number or email so an advisor can contact you.");
    expect(translateBriefError(message ?? "", translations.am)).toBe("አማካሪው እንዲያገኝዎ ስልክ ቁጥር ወይም ኢሜይል ያስገቡ።");
  });
});
