// FAQPage JSON-LD generated from the same FAQ data FaqSection renders.
// FaqSection is a client component fetching via faqService; this server
// component fetches the same API endpoint so crawlers and AI engines see
// the Q&A pairs in machine-readable form. Render <FaqSchema /> on the
// homepage next to <FaqSection />. No visible UI change.
//
// Note: Google requires FAQ schema content to match visible page
// content — this uses the identical published FAQ list, so it matches.

import { env } from "@/env";

interface Faq {
  question: string;
  answer: string;
  isPublished: boolean;
}

async function getPublishedFaqs(): Promise<Faq[]> {
  try {
    const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/faqs`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    const faqs: Faq[] = json.data ?? [];
    return faqs.filter((faq) => faq.isPublished);
  } catch {
    return [];
  }
}

export default async function FaqSchema() {
  const faqs = await getPublishedFaqs();
  if (faqs.length === 0) return null;

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
    />
  );
}
