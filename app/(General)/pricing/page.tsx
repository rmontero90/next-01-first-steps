import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Page",
  description: "Services Pricing",
  keywords: ["pricing", "service"],
};

export default function PricingPage() {
  return <span className="text-4xl">Pricing Page</span>;
}
