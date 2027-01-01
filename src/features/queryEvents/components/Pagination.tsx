import { Trans } from "@lingui/react/macro";
import { useAtom, useSelector } from "@tanstack/react-store";
import { cn } from "cn";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react";

import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  Pagination as ShadcnPagination,
} from "@/components/ui/pagination";

import { lastPageAtom, pageAtom } from "../store";

export function Pagination() {
  const lastPage = useSelector(lastPageAtom);
  const [page, setPage] = useAtom(pageAtom);

  const pageNumbers = (() => {
    const numbers: number[] = [page];

    for (let i = 1; i <= 2; i++) {
      if (lastPage && page + i <= lastPage) numbers.push(page + i);
      if (page - i >= 1) numbers.push(page - i);
    }

    return numbers.sort((a, b) => a - b);
  })();

  return (
    <ShadcnPagination className="mx-0 w-auto">
      <PaginationContent>
        <PaginationItem>
          <PaginationLink
            className={cn(page === 1 && "cursor-not-allowed", "w-full px-3 gap-2")}
            onClick={() => page !== 1 && setPage(1)}
          >
            <ChevronsLeftIcon />
            <span className="hidden md:block">
              <Trans>First</Trans>
            </span>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink
            className={cn(page === 1 && "cursor-not-allowed", "w-full px-3 gap-2")}
            onClick={() => page !== 1 && setPage(page - 1)}
          >
            <ChevronLeftIcon />
            <span className="hidden md:block">
              <Trans>Previous</Trans>
            </span>
          </PaginationLink>
        </PaginationItem>

        {pageNumbers.length > 0 && pageNumbers[0] !== 1 && (
          <PaginationItem className="hidden md:block">
            <PaginationEllipsis />
          </PaginationItem>
        )}
        {pageNumbers.map((n) => (
          <PaginationItem key={n} className="hidden md:block">
            <PaginationLink onClick={() => setPage(n)} isActive={page === n}>
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        {pageNumbers.length > 0 && pageNumbers.at(-1) !== lastPage && (
          <PaginationItem className="hidden md:block">
            <PaginationEllipsis />
          </PaginationItem>
        )}

        <PaginationItem>
          <PaginationLink
            className={cn("w-full px-3 gap-2", page === lastPage && "cursor-not-allowed")}
            onClick={() => page !== lastPage && setPage(page + 1)}
          >
            <span className="hidden md:block">
              <Trans>Next</Trans>
            </span>
            <ChevronRightIcon />
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink
            className={cn("w-full px-3 gap-2", page === lastPage && "cursor-not-allowed")}
            onClick={() => page !== lastPage && lastPage && setPage(lastPage)}
          >
            <span className="hidden md:block">
              <Trans>Last</Trans>
            </span>
            <ChevronsRightIcon />
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </ShadcnPagination>
  );
}
