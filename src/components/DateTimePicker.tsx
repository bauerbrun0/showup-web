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
  date: Date | undefined;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  time: string;
  setTime: React.Dispatch<React.SetStateAction<string>>;
  invalid?: boolean;
}

export function DateTimePicker({ id, date, setDate, time, setTime, invalid = false }: Props) {
  const { dateFormatter } = useDateFormatters();

  const [open, setOpen] = useState(false);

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
              {date ? dateFormatter.format(date) : <Trans>Select date</Trans>}
              <ChevronDownIcon />
            </Button>
          }
        />
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            defaultMonth={date}
            startMonth={new Date(2025, 0)}
            endMonth={new Date(2037, 11)}
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <Input
        value={time}
        onChange={(e) => setTime(e.target.value)}
        type="time"
        step="1"
        className="w-fit appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
      />
    </div>
  );
}

export function combineDateAndTime(date: Date | undefined, time: string): Date | undefined {
  if (!date || !time) return undefined;

  const [hours, minutes, seconds] = time.split(":").map(Number);

  const combined = new Date(date);
  combined.setHours(hours, minutes, seconds ?? 0, 0);

  return combined;
}
