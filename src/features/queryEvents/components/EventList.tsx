import { useQuery } from "@tanstack/react-query";
import { useAtom, useSelector } from "@tanstack/react-store";
import { useEffect } from "react";

import { queryEvents } from "../request";
import {
  lastPageAtom,
  pageAtom,
  pageSizeAtom,
  searchValueAtom,
  sortByAtom,
  sortDirectionAtom,
} from "../store";
import { Error } from "./Error";
import { EventCard } from "./EventCard";
import { Loader } from "./Loader";
import { NoEventFound } from "./NoEventFound";
import { PageSizeSelect } from "./PageSizeSelect";
import { Pagination } from "./Pagination";
import { SearchField } from "./SearchField";
import { SortSelect } from "./SortSelect";

export function EventList() {
  const pageSize = useSelector(pageSizeAtom);
  const sortBy = useSelector(sortByAtom);
  const sortDirection = useSelector(sortDirectionAtom);
  const searchValue = useSelector(searchValueAtom);
  const page = useSelector(pageAtom);
  const [_, setLastPage] = useAtom(lastPageAtom);

  const {
    data: response,
    error,
    isPending,
  } = useQuery({
    queryKey: ["events", pageSize, sortBy, sortDirection, searchValue, page],
    queryFn: () => queryEvents({ perPage: pageSize, sortBy, sortDirection, searchValue, page }),
  });

  const { data: events, meta: pagination } = response ?? {};

  useEffect(() => {
    setLastPage(pagination?.lastPage);
  }, [pagination]);

  return (
    <div>
      <div className="grid grid-cols-2 md:flex items-center justify-between gap-3 my-6 md:my-8">
        <PageSizeSelect />
        <SearchField />
        <SortSelect />
      </div>
      {isPending && <Loader />}
      {error && <Error />}
      {events && events.length === 0 && <NoEventFound />}
      {events && events.length !== 0 && (
        <div className="flex flex-col gap-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <Pagination />
        </div>
      )}
    </div>
  );
}
