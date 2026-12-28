import { useAtom } from "@tanstack/react-store";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/components/ui/select";

import type { PageSize } from "../types";

import { pageSizeAtom } from "../store";

const pageSizeItems: { label: string; value: PageSize }[] = [
  { label: "5", value: 5 },
  { label: "10", value: 10 },
  { label: "15", value: 15 },
  { label: "20", value: 20 },
  { label: "25", value: 25 },
];

export function PageSizeSelect() {
  const [pageSize, setPageSize] = useAtom(pageSizeAtom);

  return (
    <Select items={pageSizeItems} value={pageSize} onValueChange={(v) => v && setPageSize(v)}>
      <SelectTrigger className="w-18 order-2 md:order-1">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} align="start">
        <SelectGroup>
          {pageSizeItems.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
