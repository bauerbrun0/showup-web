import { api } from "@/api/client";

import type { QueryEventsResponse } from "./schema";
import type { PageSize, SortBy, SortDirection } from "./types";

import { queryEventsResponseSchema } from "./schema";

interface QueryEventsOptions {
  page?: number;
  perPage?: PageSize;
  searchValue?: string;
  sortDirection?: SortDirection;
  sortBy?: SortBy;
  showPastEvents?: boolean;
}

export async function queryEvents(options: QueryEventsOptions): Promise<QueryEventsResponse> {
  const body: {
    page?: number;
    per_page?: number;
    search_value?: string;
    sort_direction?: SortDirection;
    sort_by?: SortBy;
    past_events?: boolean;
  } = {};

  if (options.page) body.page = options.page;
  if (options.perPage) body.per_page = options.perPage;
  if (options.searchValue) body.search_value = options.searchValue;
  if (options.sortDirection) body.sort_direction = options.sortDirection;
  if (options.sortBy) body.sort_by = options.sortBy;
  if (options.showPastEvents) body.past_events = options.showPastEvents;

  const response = await api.query("/api/v1/events", body);
  const result = queryEventsResponseSchema.parse(response.data);
  return result;
}
