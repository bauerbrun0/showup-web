import { MapPinIcon } from "lucide-react";

interface Props {
  location: string;
}

export function Location({ location }: Props) {
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <MapPinIcon className="w-4 h-4" />
      <span>{location}</span>
    </div>
  );
}
