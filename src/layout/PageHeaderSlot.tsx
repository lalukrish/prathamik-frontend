"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePageHeaderContext } from "@/context/PageHeaderContext";

export default function PageHeaderSlot() {
  const { header } = usePageHeaderContext();
  const router = useRouter();

  if (!header) return null;

  const { title, description, breadcrumbs, showBack, backHref, actions } = header;

  return (
    <div className="border-b border-gray-300 bg-white px-4 py-4 md:px-6">
      <div className="mx-auto max-w-(--breakpoint-2xl)">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-black">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-gray-200">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={i === breadcrumbs.length - 1 ? "text-gray-600" : ""}>{crumb.label}</span>
                )}
                {i < breadcrumbs.length - 1 && <span className="text-gray-600">/</span>}
              </span>
            ))}
          </nav>
        )}

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {showBack && (
              <button
                onClick={() => (backHref ? router.push(backHref) : router.back())}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-700 text-gray-800 transition-colors hover:bg-gray-800"
                aria-label="Go back"
              >
                ←
              </button>
            )}
            <div>
              <h1 className="text-lg font-semibold text-gray-900 md:text-xl">{title}</h1>
              {description && <p className="mt-0.5 text-sm text-gray-400">{description}</p>}
            </div>
          </div>
          {actions && <div className="shrink-0">{actions}</div>}
        </div>
      </div>
    </div>
  );
}