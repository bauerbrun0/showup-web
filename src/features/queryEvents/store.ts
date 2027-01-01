import { createAtom } from "@tanstack/react-store";

import type { PageSize, SortBy, SortDirection } from "./types";

export const pageSizeAtom = createAtom<PageSize>(15);
export const sortByAtom = createAtom<SortBy>("created_at");
export const sortDirectionAtom = createAtom<SortDirection>("asc");
export const searchValueAtom = createAtom<string>("");
export const pageAtom = createAtom<number>(1);
export const showPastEventsAtom = createAtom(false);
export const lastPageAtom = createAtom<number | undefined>(undefined);

const resetPage = () => pageAtom.set(1);

pageSizeAtom.subscribe(resetPage);
searchValueAtom.subscribe(resetPage);
sortDirectionAtom.subscribe(resetPage);
sortByAtom.subscribe(resetPage);
showPastEventsAtom.subscribe(resetPage);
