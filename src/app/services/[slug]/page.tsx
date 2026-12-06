import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceOffer } from "@/components/ServiceOffer";
import { offerPages, type OfferSlug } from "@/lib/content";
import { messages } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function findOffer(slug: string) {
  return offerPages.find((item) => item.slug === slug);
}

export function generateStaticParams() {
  return offerPages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const offer = findOffer(slug);
  if (!offer) return {};
  const copy = messages.en.offers.items[offer.slug];
  return {
    title: `${copy.title} ${copy.accent} | The Smile Lab`,
    description: `${copy.body} ${copy.price} ${messages.en.offers.currency}.`,
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const offer = findOffer(slug);
  if (!offer) notFound();
  return <ServiceOffer slug={offer.slug as OfferSlug} />;
}
