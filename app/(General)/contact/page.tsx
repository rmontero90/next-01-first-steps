import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Page",
  description: "Contact details",
  keywords: ["contact", "Rafael"],
};

export default function ContactPage() {
  return <span className="text-4xl">Contact Page</span>;
}
