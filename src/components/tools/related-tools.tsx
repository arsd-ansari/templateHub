import Link from "next/link";
import { getTool, liveTools } from "@/lib/tools";

const TEMPLATE_LABELS: Record<string, string> = {
  "gst-invoice-template": "GST invoice template",
  "self-invoice-rcm-template": "RCM self invoice",
  "profit-and-loss-statement": "Profit and loss statement",
  "salary-slip-template": "Salary slip template",
  "business-expense-tracker": "Business expense tracker"
};

export function RelatedTools({ slug }: { slug: string }) {
  const current = getTool(slug);
  const tools = liveTools().filter((item) => item.slug !== slug).slice(0, 4);
  const templates = current?.relatedTemplates || [];
  if (tools.length === 0 && templates.length === 0) return null;
  return (
    <div className="prose mt-10">
      {templates.length > 0 ? (
        <>
          <h2>Related templates</h2>
          <ul>
            {templates.map((item) => (
              <li key={item}>
                <Link href={`/templates/${item}`}>{TEMPLATE_LABELS[item] || item.replace(/-/g, " ")}</Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {tools.length > 0 ? (
        <>
          <h2>Related tools</h2>
          <ul>
            {tools.map((item) => (
              <li key={item.slug}>
                <Link href={item.href}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
