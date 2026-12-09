"use client";

import { CircleAlert, Mail, MapPin, Phone } from "lucide-react";
import {
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
  type ComponentType,
} from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  formatPkPhone,
  isValidEmail,
  isValidName,
  isValidPkMobile,
} from "@/lib/order";

const EMAIL = "info@zarbaghpk.com";
const INSTAGRAM_HREF = "https://www.instagram.com/zarbaghfarms/";
const INSTAGRAM_HANDLE = "@zarbaghfarms";
const MAPS_HREF =
  "https://www.google.com/maps/search/?api=1&query=Qudratabad%2C+Bhalwal%2C+Punjab%2C+Pakistan";

const ENQUIRY_TYPES = [
  { id: "order", label: "Order" },
  { id: "bulk", label: "Bulk / wholesale" },
  { id: "gifting", label: "Corporate gifting" },
  { id: "refund", label: "Refund My Order" },
  { id: "other", label: "Other" },
] as const;

type EnquiryId = (typeof ENQUIRY_TYPES)[number]["id"];

type ContactValues = {
  name: string;
  phone: string;
  email: string;
  enquiry: EnquiryId | "";
  message: string;
};

type ContactErrors = Partial<Record<keyof ContactValues | "whatsapp", string>>;

const emptyForm: ContactValues = {
  name: "",
  phone: "",
  email: "",
  enquiry: "",
  message: "",
};

const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm";

const fieldLinkClass =
  "font-medium text-orchard underline-offset-4 hover:text-kinnow hover:underline";

function enquiryFromSearch(raw: string): EnquiryId | "" {
  const value = raw.trim().toLowerCase().replace(/[_\s]+/g, "-");
  if (value === "order") {
    return "order";
  }
  if (value === "bulk" || value === "wholesale" || value === "bulk-wholesale") {
    return "bulk";
  }
  if (
    value === "gifting" ||
    value === "corporate" ||
    value === "corporate-gifting"
  ) {
    return "gifting";
  }
  if (value === "refund" || value === "refund-my-order") {
    return "refund";
  }
  if (value === "other") {
    return "other";
  }
  return "";
}

function formatEnquiryMessage(values: ContactValues): string {
  const enquiry =
    ENQUIRY_TYPES.find((item) => item.id === values.enquiry)?.label ??
    values.enquiry;
  const lines = [
    "Zarbagh contact enquiry",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.replace(/[\s-]/g, "")}`,
  ];
  const email = values.email.trim();
  if (email) {
    lines.push(`Email: ${email}`);
  }
  lines.push(`Enquiry: ${enquiry}`);
  lines.push(`Message: ${values.message.trim()}`);
  return lines.join("\n");
}

function whatsAppHref(digits: string, text?: string): string {
  if (text) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  }
  return `https://wa.me/${digits}`;
}

type ContactPageProps = {
  whatsappDigits: string | null;
};

export function ContactPage({ whatsappDigits }: ContactPageProps) {
  const [form, setForm] = useState<ContactValues>(emptyForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const phoneDisplay = whatsappDigits ? formatPkPhone(whatsappDigits) : null;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const enquiry = enquiryFromSearch(params.get("enquiry") ?? "");
    if (enquiry) {
      setForm((current) =>
        current.enquiry ? current : { ...current, enquiry },
      );
    }
  }, []);

  function updateField<K extends keyof ContactValues>(
    field: K,
    value: ContactValues[K],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      delete next.whatsapp;
      return next;
    });
  }

  function validate(): ContactErrors {
    const next: ContactErrors = {};
    if (!isValidName(form.name)) {
      next.name = "Please enter your name.";
    }
    if (!isValidPkMobile(form.phone)) {
      next.phone = "Use a Pakistani mobile: 03xxxxxxxxx or +923xxxxxxxxx.";
    }
    if (!isValidEmail(form.email)) {
      next.email = "That email does not look right.";
    }
    if (!form.enquiry) {
      next.enquiry = "Choose an enquiry type.";
    }
    if (form.message.trim().length < 8) {
      next.message = "Please add a short message.";
    }
    if (!whatsappDigits) {
      next.whatsapp =
        "WhatsApp is not set on this build, so the form cannot send.";
    }
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0 || !whatsappDigits) {
      return;
    }
    window.open(
      whatsAppHref(whatsappDigits, formatEnquiryMessage(form)),
      "_blank",
      "noopener,noreferrer",
    );
  }

  const chatHref = whatsappDigits ? whatsAppHref(whatsappDigits) : null;
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        <section className="bg-paper">
          <div className="mx-auto grid w-full max-w-5xl gap-12 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <h1 className="font-display text-3xl font-semibold tracking-tight text-orchard uppercase sm:text-4xl">
                  We&apos;d love to hear from you
                </h1>
                <p className="text-base leading-7 text-muted-foreground">
                  Orders, bulk buying, corporate gifting or just a question
                  about kinnows.
                </p>
              </div>

              <address className="flex flex-col gap-6 not-italic">
                <ContactDetail icon={MapPin} label="Visit">
                  <p>Zarbagh Orchard &amp; Produce</p>
                  <p>Qudratabad, Bhalwal, Punjab, Pakistan</p>
                  <p className="mt-1">
                    <a
                      href={MAPS_HREF}
                      className={fieldLinkClass}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps
                    </a>
                  </p>
                </ContactDetail>

                <ContactDetail icon={Phone} label="Call / WhatsApp">
                  {whatsappDigits && phoneDisplay ? (
                    <p>
                      <a href={`tel:+${whatsappDigits}`} className={fieldLinkClass}>
                        {phoneDisplay}
                      </a>
                    </p>
                  ) : (
                    <p className="text-muted-foreground">
                      WhatsApp number is set when this site is built.
                    </p>
                  )}
                </ContactDetail>

                <ContactDetail icon={Mail} label="Email">
                  <p>
                    <a href={`mailto:${EMAIL}`} className={fieldLinkClass}>
                      {EMAIL}
                    </a>
                  </p>
                </ContactDetail>

                <ContactDetail icon={InstagramIcon} label="Instagram">
                  <p>
                    <a
                      href={INSTAGRAM_HREF}
                      className={fieldLinkClass}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {INSTAGRAM_HANDLE}
                    </a>
                  </p>
                </ContactDetail>
              </address>

              {chatHref ? (
                <Button size="lg" className="w-full sm:w-fit" asChild>
                  <a href={chatHref} target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
              ) : null}
            </div>

            <form
              className="flex flex-col gap-4 rounded-xl bg-background p-5 sm:p-8"
              onSubmit={onSubmit}
              noValidate
            >
              {hasErrors ? (
                <Alert variant="destructive">
                  <CircleAlert />
                  <AlertTitle>Check the enquiry</AlertTitle>
                  <AlertDescription>
                    {errors.whatsapp ??
                      "Name, a Pakistani mobile, enquiry type, and a short message are needed before we open WhatsApp."}
                  </AlertDescription>
                </Alert>
              ) : null}

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  className="h-11"
                  value={form.name}
                  aria-invalid={Boolean(errors.name)}
                  onChange={(event) => updateField("name", event.target.value)}
                />
                {errors.name ? (
                  <p className="text-xs text-destructive">{errors.name}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="contact-phone">Phone</Label>
                <Input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="03xx xxxxxxx"
                  className="h-11"
                  value={form.phone}
                  aria-invalid={Boolean(errors.phone)}
                  onChange={(event) => updateField("phone", event.target.value)}
                />
                {errors.phone ? (
                  <p className="text-xs text-destructive">{errors.phone}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="h-11"
                  value={form.email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={(event) => updateField("email", event.target.value)}
                />
                {errors.email ? (
                  <p className="text-xs text-destructive">{errors.email}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="contact-enquiry">Enquiry type</Label>
                <select
                  id="contact-enquiry"
                  name="enquiry"
                  value={form.enquiry}
                  aria-invalid={Boolean(errors.enquiry) || undefined}
                  className={selectClass}
                  onChange={(event) =>
                    updateField("enquiry", event.target.value as EnquiryId | "")
                  }
                >
                  <option value="">Select enquiry type</option>
                  {ENQUIRY_TYPES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
                {errors.enquiry ? (
                  <p className="text-xs text-destructive">{errors.enquiry}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  className="min-h-32"
                  placeholder={
                    form.enquiry === "refund"
                      ? "Please mention your order number and the reason for claiming a refund."
                      : undefined
                  }
                  value={form.message}
                  aria-invalid={Boolean(errors.message)}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                />
                {errors.message ? (
                  <p className="text-xs text-destructive">{errors.message}</p>
                ) : null}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-fit"
                disabled={!whatsappDigits}
              >
                Send
              </Button>
              <p className="text-xs text-muted-foreground">
                Send opens WhatsApp with this enquiry. This page does not email
                the form.
              </p>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.35" cy="6.65" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ContactDetail({
  icon: Icon,
  label,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-orchard">
        <Icon aria-hidden className="size-4" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-[0.7rem] font-medium tracking-[0.28em] text-leaf uppercase">
          {label}
        </p>
        <div className="text-sm leading-6 tracking-wide text-orchard">
          {children}
        </div>
      </div>
    </div>
  );
}
