import { Trans, useLingui } from "@lingui/react/macro";
import { useQueryClient } from "@tanstack/react-query";
import { EditIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import type { Event } from "@/api/schemas/event";

import { combineDateAndTime, DateTimePicker } from "@/components/DateTimePicker";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { showUnexpectedErrorToast } from "@/lib/toast";

import type { EditEventValidationErrors } from "../validationErrorSchema";

import { editEvent, getEditEventValidationErrors } from "../request";

interface Props {
  event: Event;
}

export function EditEventDialog({ event }: Props) {
  const { i18n, t } = useLingui();

  const shortTimeFormatter = new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);

  const [title, setTitle] = useState(event.title);
  const [location, setLocation] = useState(event.location);
  const [description, setDescription] = useState(event.description);
  const [capacity, setCapacity] = useState<number | undefined>(event.capacity ?? 0);
  const [startDate, setStartDate] = useState<Date | undefined>(event.start);
  const [startTime, setStartTime] = useState(shortTimeFormatter.format(event.start));
  const [endDate, setEndDate] = useState<Date | undefined>(event.end);
  const [endTime, setEndTime] = useState(shortTimeFormatter.format(event.end));

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    resetFields();
    clearValidationErrors();
  }, [event]);

  function resetFields() {
    setTitle(event.title);
    setLocation(event.location);
    setDescription(event.description);
    setCapacity(event.capacity ?? 0);
    setStartDate(event.start);
    setStartTime(shortTimeFormatter.format(event.start));
    setEndDate(event.end);
    setEndTime(shortTimeFormatter.format(event.end));
  }

  const [validationErrors, setValidationErrors] = useState<EditEventValidationErrors>({});
  const [emptyBodyTooltipOpen, setEmptyBodyTooltipOpen] = useState(false);

  function clearValidationErrors() {
    setValidationErrors({});
    setEmptyBodyTooltipOpen(false);
  }

  async function onEdit() {
    clearValidationErrors();
    setLoading(true);
    try {
      const newStart = combineDateAndTime(startDate, startTime);
      const newEnd = combineDateAndTime(endDate, endTime);

      const updatedEvent = await editEvent({
        id: event.id,
        title: title !== event.title ? title : undefined,
        location: location !== event.location ? location : undefined,
        description: description !== event.description ? description : undefined,
        capacity: capacity !== event.capacity ? capacity || null : undefined,
        start:
          newStart === undefined
            ? null
            : newStart.getTime() !== event.start.getTime()
              ? newStart
              : undefined,
        end:
          newEnd === undefined
            ? null
            : newEnd.getTime() !== event.end.getTime()
              ? newEnd
              : undefined,
      });

      queryClient.invalidateQueries({ queryKey: ["event"] });

      setOpen(false);
      toast.success(t`Event ${updatedEvent.title} edited!`);
    } catch (error: unknown) {
      const validationErrors = getEditEventValidationErrors(error);
      if (validationErrors) {
        setValidationErrors(validationErrors);
        if (validationErrors.body) {
          setEmptyBodyTooltipOpen(true);
        }
        return;
      }

      showUnexpectedErrorToast(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <form
        id="edit-event"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          onEdit();
        }}
      >
        <DialogTrigger
          render={
            <Button variant="secondary" className="flex items-center gap-3 cursor-pointer w-full">
              <EditIcon />
              <span>
                <Trans>Edit event</Trans>
              </span>
            </Button>
          }
        />
        <DialogContent className="sm:max-w-2xl max-h-[95dvh] flex flex-col">
          <DialogHeader>
            <DialogTitle>
              <Trans>Edit event</Trans>
            </DialogTitle>
            <DialogDescription>
              <Trans>
                Edit the event by filling in the event details below. Click Save when you're done.
              </Trans>
            </DialogDescription>
          </DialogHeader>
          <FieldGroup className="overflow-y-auto px-2">
            <Field data-invalid={!!validationErrors.title}>
              <Label htmlFor="title">
                <Trans>Event name</Trans>
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-invalid={!!validationErrors.title}
              />
              {validationErrors.title && (
                <FieldDescription>
                  {validationErrors.title.map((error) => i18n.t(error)).join(" ")}
                </FieldDescription>
              )}
            </Field>
            <Field data-invalid={!!validationErrors.location}>
              <Label htmlFor="location">
                <Trans>Location</Trans>
              </Label>
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-invalid={!!validationErrors.location}
              />
              {validationErrors.location && (
                <FieldDescription>
                  {validationErrors.location.map((error) => i18n.t(error)).join(" ")}
                </FieldDescription>
              )}
            </Field>
            <Field data-invalid={!!validationErrors.description}>
              <FieldLabel htmlFor="description">
                <Trans>Description</Trans>
              </FieldLabel>
              <Textarea
                id="description"
                className="max-h-50 min-h-30"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                aria-invalid={!!validationErrors.description}
              />
              {validationErrors.description && (
                <FieldDescription>
                  {validationErrors.description.map((error) => i18n.t(error)).join(" ")}
                </FieldDescription>
              )}
            </Field>
            <Field data-invalid={!!validationErrors.capacity}>
              <FieldLabel htmlFor="capacity">
                <Trans>Capacity</Trans>
              </FieldLabel>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Input
                      type="number"
                      id="capacity"
                      min={0}
                      step={1}
                      value={capacity}
                      onChange={(e) => setCapacity(Number(e.target.value))}
                      aria-invalid={!!validationErrors.capacity}
                    />
                  }
                />
                <TooltipContent>
                  <p>
                    <Trans>Enter 0 or leave it empty for unlimited spots.</Trans>
                  </p>
                </TooltipContent>
              </Tooltip>
              {validationErrors.capacity && (
                <FieldDescription>
                  {validationErrors.capacity.map((error) => i18n.t(error)).join(" ")}
                </FieldDescription>
              )}
            </Field>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field data-invalid={!!validationErrors.start}>
                <FieldLabel htmlFor="start">
                  <Trans>Start</Trans>
                </FieldLabel>
                <DateTimePicker
                  id="start"
                  date={startDate}
                  setDate={setStartDate}
                  time={startTime}
                  setTime={setStartTime}
                  invalid={!!validationErrors.start}
                />
                {validationErrors.start && (
                  <FieldDescription>
                    {validationErrors.start.map((error) => i18n.t(error)).join(" ")}
                  </FieldDescription>
                )}
              </Field>
              <Field data-invalid={!!validationErrors.end}>
                <FieldLabel htmlFor="end">
                  <Trans>End</Trans>
                </FieldLabel>
                <DateTimePicker
                  id="end"
                  date={endDate}
                  setDate={setEndDate}
                  time={endTime}
                  setTime={setEndTime}
                  invalid={!!validationErrors.end}
                />
                {validationErrors.end && (
                  <FieldDescription>
                    {validationErrors.end.map((error) => i18n.t(error)).join(" ")}
                  </FieldDescription>
                )}
              </Field>
            </div>
          </FieldGroup>
          <DialogFooter>
            <DialogClose
              render={
                <Button variant="outline">
                  <Trans>Cancel</Trans>
                </Button>
              }
            />
            <Tooltip open={emptyBodyTooltipOpen}>
              <TooltipTrigger
                render={
                  <Button type="submit" form="edit-event" disabled={loading}>
                    <Trans>Save</Trans>
                    {loading && <Spinner />}
                  </Button>
                }
              />
              <TooltipContent>
                <p>
                  <Trans>Edit at least one field.</Trans>
                </p>
              </TooltipContent>
            </Tooltip>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
