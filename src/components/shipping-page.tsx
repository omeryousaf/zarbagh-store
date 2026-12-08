"use client";

import { useEffect, useState, type MouseEvent } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/utils";

const WHATSAPP_DISPLAY = "0316 7443939";
const WHATSAPP_HREF = "https://wa.me/923167443939";
const EMAIL = "info@zarbaghpk.com";
const INSTAGRAM_HREF = "https://www.instagram.com/zarbaghfarms/";

const TABS = [
  { id: "shipping", label: "Shipping & Delivery" },
  { id: "returns", label: "Returns & Refunds" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const SHIPPING_SECTIONS = [
  {
    title: "Where we deliver",
    body: "Major cities and selected areas across Pakistan.",
  },
  {
    title: "When your order ships",
    body: "Orders are packed and dispatched within 1–2 working days of confirmation. At the height of the season this may take a little longer.",
  },
  {
    title: "How long delivery takes",
    body: "Major cities: 1–3 working days. Other areas: 2–5 working days. Weather, holidays and courier delays can affect these times.",
  },
  {
    title: "Delivery charges",
    body: "Shown at checkout, based on your city and number of boxes.",
  },
  {
    title: "Fresh fruit in transit",
    body: "Kinnows are natural fruit. Small changes in colour or softness, or light surface marks, are normal and don't affect taste.",
  },
  {
    title: "Please be available",
    body: "Give us a correct address and a phone number we can reach. If delivery fails, the box may be returned and re-delivery may be charged.",
  },
  {
    title: "Cash on delivery",
    body: "We confirm COD orders by phone or WhatsApp before dispatch. Unconfirmed orders may be cancelled.",
  },
  {
    title: "Bulk & corporate orders",
    body: "Please book in advance. Delivery dates are agreed with you.",
  },
] as const;

const RETURNS_SECTIONS = [
  {
    title: "Our promise",
    body: "Because our fruit is fresh, we can't take back delivered boxes. But if something isn't right, we'll make it right.",
  },
  {
    title: "Damaged or spoiled on arrival",
    body: "Message us within 24 hours of delivery with your order number and photos of the box and fruit. We'll send a replacement or refund the affected fruit.",
  },
  {
    title: "Wrong box received",
    body: "We'll replace it at no extra cost.",
  },
  {
    title: "Cancelling an order",
    body: "Free before your order is dispatched. Once it's on its way, it can't be cancelled.",
  },
  {
    title: "How refunds work",
    body: "Approved refunds are paid by bank transfer or to your original payment method within 5–7 working days.",
  },
  {
    title: "What isn't covered",
    body: "Natural variation in size, colour or peel, and spoilage caused by a wrong address, missed delivery or a refused parcel.",
  },
] as const;

function tabFromHash(hash: string): TabId {
  return hash.replace(/^#/, "") === "returns" ? "returns" : "shipping";
}

function WhatsAppLink({ className }: { className?: string }) {
  return (
    <a
      href={WHATSAPP_HREF}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {WHATSAPP_DISPLAY}
    </a>
  );
}

function EmailLink({ className }: { className?: string }) {
  return (
    <a href={`mailto:${EMAIL}`} className={className}>
      {EMAIL}
    </a>
  );
}

const contactLinkClass =
  "font-medium text-orchard underline-offset-4 hover:text-kinnow hover:underline";

function PolicyGrid({
  sections,
}: {
  sections: readonly { title: string; body: string }[];
}) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
      {sections.map((item) => (
        <article key={item.title} className="flex flex-col gap-2">
          <h2 className="font-display text-xl font-semibold tracking-tight text-orchard">
            {item.title}
          </h2>
          <p className="text-base leading-7 text-muted-foreground">{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function ShippingPage() {
  const [tab, setTab] = useState<TabId>("shipping");

  useEffect(() => {
    function sync() {
      setTab(tabFromHash(window.location.hash));
    }
    sync();
    window.scrollTo(0, 0);
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  function selectTab(event: MouseEvent<HTMLAnchorElement>, id: TabId) {
    event.preventDefault();
    event.stopPropagation();
    setTab(id);
    const next = `#${id}`;
    if (window.location.hash !== next) {
      window.history.pushState(null, "", next);
    }
  }

  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        <h1 className="sr-only">Shipping and returns</h1>

        <section className="bg-paper">
          <div className="mx-auto w-full max-w-5xl px-6 pt-8 sm:px-8 sm:pt-10">
            <div
              role="tablist"
              aria-label="Shipping and returns"
              className="flex h-11 flex-nowrap items-end gap-x-6 border-b border-border/80"
            >
              {TABS.map((item) => {
                const selected = tab === item.id;
                return (
                  <a
                    key={item.id}
                    id={item.id}
                    href={`#${item.id}`}
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`${item.id}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={(event) => selectTab(event, item.id)}
                    className={cn(
                      "inline-flex h-11 items-end border-b-2 pb-3 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orchard",
                      selected
                        ? "border-orchard text-orchard"
                        : "border-transparent text-muted-foreground hover:text-orchard",
                    )}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto w-full max-w-5xl px-6 py-12 sm:px-8 sm:py-16">
            <div
              role="tabpanel"
              id="shipping-panel"
              aria-labelledby="shipping"
              hidden={tab !== "shipping"}
              className={cn(
                "flex-col gap-12",
                tab === "shipping" ? "flex" : "hidden",
              )}
            >
              <PolicyGrid sections={SHIPPING_SECTIONS} />
              <p className="text-base leading-7 text-foreground">
                Questions? WhatsApp <WhatsAppLink className={contactLinkClass} />{" "}
                or email <EmailLink className={contactLinkClass} />.
              </p>
            </div>

            <div
              role="tabpanel"
              id="returns-panel"
              aria-labelledby="returns"
              hidden={tab !== "returns"}
              className={cn(
                "flex-col gap-12",
                tab === "returns" ? "flex" : "hidden",
              )}
            >
              <PolicyGrid sections={RETURNS_SECTIONS} />
              <article className="flex flex-col gap-2">
                <h2 className="font-display text-xl font-semibold tracking-tight text-orchard">
                  Get in touch
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                  WhatsApp or call <WhatsAppLink className={contactLinkClass} />,
                  email <EmailLink className={contactLinkClass} />, or DM{" "}
                  <a
                    href={INSTAGRAM_HREF}
                    className={contactLinkClass}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @zarbaghfarms
                  </a>{" "}
                  on Instagram.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
