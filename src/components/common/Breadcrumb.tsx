import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center space-x-2 text-xs font-medium text-slate-400">
        <li>
          <Link href="/" className="hover:text-brand-400 transition-colors flex items-center gap-1">
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center space-x-2">
            <span className="text-slate-600">/</span>
            {item.href ? (
              <Link href={item.href} className="hover:text-brand-400 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-200 font-semibold truncate max-w-[200px] sm:max-w-xs">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
