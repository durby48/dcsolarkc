export type Crumb = { name: string; path: string };

/**
 * Visible breadcrumb trail. The matching BreadcrumbList schema is emitted
 * separately by each page via `breadcrumbSchema()` — Google wants both.
 */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-ink/80">
                  {crumb.name}
                </span>
              ) : (
                <a href={crumb.path} className="transition-colors hover:text-ocean">
                  {crumb.name}
                </a>
              )}
              {!last && (
                <span aria-hidden="true" className="text-ink/30">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
