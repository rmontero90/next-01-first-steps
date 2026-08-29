import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Title",
  description: "SEO Description",
  keywords: ["about", "Rafael Montero"],
};

export default function AboutPage() {
  return <span className="text-4xl">About Page</span>;
}
