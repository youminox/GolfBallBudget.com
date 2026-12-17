import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#71717a]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && <span aria-hidden="true" className="text-[#d4d4d8]">/</span>}
            {item.href && !isLast ? (
              <Link href={item.href} className="transition-colors hover:text-[#18181b]">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "font-medium text-[#18181b]" : ""}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
