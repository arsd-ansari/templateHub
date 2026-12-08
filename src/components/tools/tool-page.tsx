import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PackCta } from "@/components/pack/pack-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { RelatedTools } from "@/components/tools/related-tools";
import { SITE_URL } from "@/constants/site";

export type ToolFaq = { question: string; answer: string };

export function ToolFaqs({ faqs }: { faqs: ToolFaq[] }) {
  if (faqs.length === 0) return null;
  return (
    <div className="prose mt-10">
      <h2>Frequently asked questions</h2>
      {faqs.map((faq) => (
        <div key={faq.question}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}

export function ToolJsonLd({
  name,
  urlPath,
  description,
  faqs
}: {
  name: string;
  urlPath: string;
  description: string;
  faqs?: ToolFaq[];
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name,
          url: `${SITE_URL}${urlPath}`,
          description,
          applicationCategory: "FinanceApplication",
          offers: { "@type": "Offer", price: 0, priceCurrency: "INR" }
        }}
      />
      {faqs && faqs.length > 0 ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer }
            }))
          }}
        />
      ) : null}
    </>
  );
}

export function ToolPageFrame({
  crumb,
  title,
  intro,
  slug,
  children,
  extra,
  wide = false
}: {
  crumb: string;
  title: string;
  intro: string;
  slug: string;
  children: ReactNode;
  extra?: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`container py-10 ${wide ? "max-w-4xl" : "max-w-3xl"}`}>
      <div className="no-print">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/tools", label: "Tools" }, { label: crumb }]} />
        <h1 className="mt-4 text-4xl font-bold leading-tight">{title}</h1>
        <p className="mt-4 text-lg leading-8 text-[var(--muted-foreground)]">{intro}</p>
      </div>
      {children}
      <div className="no-print">
        {extra}
        <RelatedTools slug={slug} />
        <div className="mt-10">
          <PackCta />
        </div>
      </div>
    </div>
  );
}
