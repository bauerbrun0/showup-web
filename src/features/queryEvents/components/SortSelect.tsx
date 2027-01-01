import { useLingui } from "@lingui/react/macro";
import { useAtom } from "@tanstack/react-store";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/components/ui/select";

import type { SortBy } from "../types";

import { sortByAtom, sortDirectionAtom } from "../store";

export function SortSelect() {
  const { t } = useLingui();

  const [sortBy, setSortBy] = useAtom(sortByAtom);
  const [sortDirection, setSortDirection] = useAtom(sortDirectionAtom);

  const sortByItems: { label: string; value: SortBy }[] = [
    { label: t`Created`, value: "created_at" },
    { label: t`Title`, value: "title" },
    { label: t`Start`, value: "start" },
  ];

  const toggleSortDirection = () => {
    setSortDirection(sortDirection === "asc" ? "desc" : "asc");
  };

  return (
    <div className="flex items-center gap-1.5 order-3 justify-self-end">
      <Select items={sortByItems} value={sortBy} onValueChange={(v) => v && setSortBy(v)}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false} align="start">
          <SelectGroup>
            {sortByItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button variant="outline" onClick={toggleSortDirection}>
        {sortDirection === "asc" && <ArrowUpIcon className="w-4 h-4" />}
        {sortDirection === "desc" && <ArrowDownIcon className="w-4 h-4" />}
      </Button>
    </div>
  );
}
