import { ContactPage } from "@/components/contact-page";
import { shopWhatsAppDigits } from "@/lib/order";

export const metadata = {
  title: "Contact Us — Zarbagh",
  description:
    "Orders, bulk buying, corporate gifting, or a question about kinnows. Message Zarbagh on WhatsApp.",
};

export default function ContactRoute() {
  return <ContactPage whatsappDigits={shopWhatsAppDigits()} />;
}
