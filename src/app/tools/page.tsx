import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PackCta } from "@/components/pack/pack-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { ToolCard } from "@/components/tools/tool-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TOOL_CATEGORIES } from "@/constants/tools";
import { SITE_URL } from "@/constants/site";
import { filterTools, liveTools } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Free Online Calculators and GST Tools",
  description:
    "Free GST calculator, EMI, GST invoice generator, salary, attendance, and profit margin tools. No sign-up. India-first; more calculators are built one at a time.",
  alternates: { canonical: "/tools" }
};

export default async function ToolsPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const q = params.q || "";
  const category = params.category || "";
  const live = filterTools({ query: q, category, status: "live" });
  const upcoming = filterTools({ query: q, category, status: "next" });
  const indexed = liveTools();

  return (
    <div className="container py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Free online calculators and GST tools",
          url: `${SITE_URL}/tools`,
          description: "GST split calculator, reverse-charge helper, EMI, GST invoice generator, salary, attendance, and profit margin."
        }}
      />
      {indexed.length > 0 ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: indexed.map((tool, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: tool.title,
              url: `${SITE_URL}${tool.href}`
            }))
          }}
        />
      ) : null}
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Tools" }]} />
      <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight">Free online calculators and GST tools</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--muted-foreground)]">
        Use a calculator in the browser, then download the matching Excel file if you need a record. Live tools work now. They are helpers, not a filed GST return or a payslip.
      </p>

      <form className="mt-8 grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 md:grid-cols-[1fr_220px_auto]" action="/tools">
        <Input name="q" defaultValue={q} placeholder="Search GST, EMI, salary, invoice..." />
        <select
          name="category"
          defaultValue={category}
          className="h-10 rounded-md border border-[var(--border)] bg-[var(--card)] px-3 text-sm"
        >
          <option value="">All categories</option>
          {TOOL_CATEGORIES.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
        <Button type="submit">Search</Button>
      </form>

      <div className="mt-6 flex flex-wrap gap-2">
        {TOOL_CATEGORIES.map((item) => (
          <Link
            key={item.slug}
            href={`/tools?category=${item.slug}`}
            className={`rounded-full border px-3 py-1 text-sm ${
              category === item.slug
                ? "border-[var(--primary)] bg-[var(--muted)] font-semibold"
                : "border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-2xl font-bold">Live now</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {live.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
      {live.length === 0 ? (
        <p className="mt-4 text-sm text-[var(--muted-foreground)]">No live tool matches that search. Clear the filter or browse templates.</p>
      ) : null}

      {upcoming.length > 0 ? (
        <>
          <h2 className="mt-10 text-2xl font-bold">Coming next</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--muted-foreground)]">
            These are not live. There is no calculator behind the title yet. Pages ship only after the maths is tested.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </>
      ) : null}

      <p className="mt-10 text-sm leading-6 text-[var(--muted-foreground)]">
        Need a spreadsheet instead?{" "}
        <Link className="font-semibold text-[var(--primary)]" href="/templates">
          Browse free Excel templates
        </Link>
        . GSTR-3B and the ITC register stay in the{" "}
        <Link className="font-semibold text-[var(--primary)]" href="/pack/gst-compliance">
          ₹299 GST pack
        </Link>
        .
      </p>
      <div className="mt-8 max-w-3xl">
        <PackCta />
      </div>
    </div>
  );
}
