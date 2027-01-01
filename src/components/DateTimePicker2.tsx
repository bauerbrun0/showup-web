import { Trans } from "@lingui/react/macro";
import { ChevronDownIcon } from "lucide-react";
import { useState } from "react";

import { useDateFormatters } from "@/hooks/use-dateformatters";

import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Input } from "./ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

interface Props {
  id: string;
  value: Date | undefined;
  onChange: (value: Date | undefined) => void;
  invalid?: boolean;
}

export function DateTimePicker2({ id, value, onChange, invalid = false }: Props) {
  const { dateFormatter } = useDateFormatters();
  const shortTimeFormatter = new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const [open, setOpen] = useState(false);

  function updateDate(date: Date | undefined) {
    if (!date) {
      onChange(undefined);
      return;
    }

    const updated = new Date(value ?? date);
    updated.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
    onChange(updated);
  }

  function updateTime(time: string) {
    const [hours, minutes, seconds] = time.split(":").map(Number);
    const updated = new Date(value ?? new Date());
    updated.setHours(hours, minutes, seconds ?? 0, 0);
    onChange(updated);
  }

  return (
    <div className="flex items-center gap-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              id={id}
              className="flex items-center justify-between font-normal px-2"
              aria-invalid={invalid}
            >
              {value ? dateFormatter.format(value) : <Trans>Select date</Trans>}
              <ChevronDownIcon />
            </Button>
          }
        />
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={value}
            captionLayout="dropdown"
            defaultMonth={value}
            startMonth={new Date(2025, 0)}
            endMonth={new Date(2037, 11)}
            onSelect={(date) => {
              updateDate(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <Input
        value={value ? shortTimeFormatter.format(value) : ""}
        onChange={(e) => updateTime(e.target.value)}
        type="time"
        step="1"
        className="w-fit appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
      />
    </div>
  );
}
