import type { Metadata } from "next";
import { FacebookEmbed } from "@/components/sections/facebook-embed";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Follow Brightway Visa Consultants on Facebook — the latest visa approvals, student send-offs and updates.",
};

// Gallery is intentionally just the live Facebook page feed, nothing else.
export default function GalleryPage() {
  return (
    <section className="container flex min-h-[75vh] items-start justify-center py-14 sm:py-20">
      <FacebookEmbed height={820} maxWidth={820} />
    </section>
  );
}
