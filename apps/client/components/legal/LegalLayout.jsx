import Link from "next/link";
import { LEGAL_LAST_UPDATED } from "@/lib/legal";

export function LegalPage({ title, intro, updated, sections = [], children }) {
  return (
    <div>
      <section className="border-b border-line bg-gradient-to-b from-plum-50 via-plum-50/40 to-canvas">
        <div className="container-page py-10 sm:py-14">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-md border border-plum-100 bg-plum-50 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-plum-700">
              Legal
            </span>
            <h1 className="mt-5 font-display text-[34px] font-bold leading-none tracking-tightest text-ink sm:text-[44px]">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {intro}
            </p>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-wide text-muted">
              Last updated: {updated || LEGAL_LAST_UPDATED}
            </p>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[220px_1fr]">
        {sections.length > 0 && (
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-1.5">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-muted">
                On this page
              </p>
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block rounded-md px-2 py-1.5 text-[12px] leading-snug text-muted transition hover:bg-plum-50 hover:text-plum-700"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>
        )}

        <article className={`min-w-0 space-y-8 ${sections.length ? "" : "max-w-3xl"}`}>
          {children}
          <div className="rounded-xl border border-line bg-white p-5 text-[12px] leading-relaxed text-muted">
            <p className="font-semibold text-ink">Related policies</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              <Link href="/privacy" className="font-medium text-plum-700 hover:underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="font-medium text-plum-700 hover:underline">
                Terms of Service
              </Link>
              <Link href="/cookies" className="font-medium text-plum-700 hover:underline">
                Cookie Policy
              </Link>
              <Link href="/help" className="font-medium text-plum-700 hover:underline">
                Help centre
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export function LegalSection({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-display text-[20px] font-bold tracking-tight text-ink sm:text-[22px]">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export function LegalList({ items, ordered = false }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`ml-5 space-y-1.5 ${ordered ? "list-decimal" : "list-disc"}`}>
      {items.map((item) => (
        <li key={typeof item === "string" ? item : item.join(" ")}>{item}</li>
      ))}
    </Tag>
  );
}

export function LegalTable({ head, rows }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white">
      <table className="w-full min-w-[520px] border-collapse text-left text-[12px] leading-relaxed">
        <thead>
          <tr className="border-b border-line bg-canvas/60">
            {head.map((cell) => (
              <th key={cell} className="px-4 py-2.5 font-semibold text-ink">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b border-line last:border-0">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-4 py-2.5 align-top ${cellIndex === 0 ? "font-medium text-ink" : "text-muted"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalCallout({ children }) {
  return (
    <div className="rounded-xl border border-plum-100 bg-plum-50/60 p-4 text-[13px] leading-relaxed text-plum-800">
      {children}
    </div>
  );
}
