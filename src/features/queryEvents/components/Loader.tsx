import { useSelector } from "@tanstack/react-store";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { pageSizeAtom } from "../store";

export function Loader() {
  const pageSize = useSelector(pageSizeAtom);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {Array.from({ length: pageSize }, (_, i) => i).map((i) => (
        <Card key={i}>
          <CardContent className="flex flex-col gap-4 h-full">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-15 w-full" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
