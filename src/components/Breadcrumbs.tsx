import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
  className?: string;
}

export function Breadcrumbs({ items, tone = 'light', className }: BreadcrumbsProps) {
  const isDark = tone === 'dark';

  return (
    <nav aria-label="Breadcrumb" className={cn('text-xs sm:text-sm', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={cn(
                    'transition-colors hover:underline underline-offset-4',
                    isDark
                      ? 'text-[#F7E8C8]/80 hover:text-[#F2A900]'
                      : 'text-[#66584E] hover:text-[#3B1B0D]'
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn(
                    'font-medium',
                    isDark ? 'text-[#FFFDF8]' : 'text-[#3B1B0D]'
                  )}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  aria-hidden="true"
                  className={cn('h-3.5 w-3.5 shrink-0', isDark ? 'text-[#F7E8C8]/45' : 'text-[#66584E]/60')}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
