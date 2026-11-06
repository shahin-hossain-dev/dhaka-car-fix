import type { Metadata } from "next";
import { buildPageSocial } from "@/lib/seo";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactCards } from "@/components/contact/contact-cards";
import { ContactMap } from "@/components/contact/contact-map";
import { ContactMessageForm } from "@/components/contact/contact-message-form";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

const TITLE = "Contact";
const DESCRIPTION =
  "Get in touch with Dhaka Car Fix — call, WhatsApp, or visit our Tejgaon workshop.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...buildPageSocial({ title: TITLE, description: DESCRIPTION, path: "/contact" }),
  keywords: [
    "contact car battery service Dhaka",
    "car battery WhatsApp Dhaka",
    "call car mechanic Dhaka",
    "car battery Tejgaon location",
    "car battery Tejgaon Industrial Area",
    "24/7 car help Dhaka",
  ],
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <ContactHero />
      <ContactCards />
      <ContactMap />
      <ContactMessageForm />
    </>
  );
}
