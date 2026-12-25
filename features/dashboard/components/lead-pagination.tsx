import { PageLink } from "@/features/dashboard/components/page-link";
import {
  dashboardHref,
  type ListParams,
} from "@/features/dashboard/list-params";

type LeadPaginationProps = {
  params: ListParams;
  pageCount: number;
};

export function LeadPagination({ params, pageCount }: LeadPaginationProps) {
  if (pageCount <= 1) return null;

  const { page } = params;

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between gap-3"
    >
      <PageLink
        href={dashboardHref({ ...params, page: page - 1 })}
        disabled={page <= 1}
      >
        Previous
      </PageLink>
      <p className="text-sm text-muted-foreground">
        Page {page} of {pageCount}
      </p>
      <PageLink
        href={dashboardHref({ ...params, page: page + 1 })}
        disabled={page >= pageCount}
      >
        Next
      </PageLink>
    </nav>
  );
}
