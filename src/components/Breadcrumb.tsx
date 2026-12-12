import { Link } from '../utils/router';
import type { BreadcrumbItem } from '../utils/seo';

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#777777]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.path} className="inline-flex items-center gap-2">
            {idx > 0 && <span aria-hidden="true">/</span>}
            {isLast ? (
              <span className="font-medium text-[#202020]" aria-current="page">
                {item.name}
              </span>
            ) : (
              <Link to={item.path} className="transition-colors hover:text-[#202020]">
                {item.name}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
