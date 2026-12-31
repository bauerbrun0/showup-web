import { Trans, useLingui } from "@lingui/react/macro";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtom } from "@tanstack/react-store";
import { useState } from "react";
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
import { pageAtom } from "@/features/queryEvents/store";
import { showUnexpectedErrorToast } from "@/lib/toast";

import type { CreateEventValidationErrors } from "../schemas";

import { createEvent, getCreateEventValidationErrors } from "../request";

export function CreateEventDialog() {
  const { i18n, t } = useLingui();
  const queryClient = useQueryClient();

  const [page, setPage] = useAtom(pageAtom);

  const [open, setOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [capacity, setCapacity] = useState<number | undefined>(undefined);
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [endTime, setEndTime] = useState("");

  const [validationErrors, setValidationErrors] = useState<CreateEventValidationErrors>({});

  const mutation = useMutation({
    mutationFn: async () => {
      clearValidationErrors();

      return await createEvent({
        title,
        location,
        description,
        capacity: capacity || null,
        start: combineDateAndTime(startDate, startTime),
        end: combineDateAndTime(endDate, endTime),
      });
    },
    onSuccess: (newEvent: Event) => {
      if (page !== 1) {
        setPage(1); // this will also trigger a refetch
      } else {
        queryClient.invalidateQueries({ queryKey: ["events"] });
      }

      setOpen(false);
      clearFields();
      toast.success(t`Event ${newEvent.title} created!`);
    },
    onError: (error: Error) => {
      const validationErrors = getCreateEventValidationErrors(error);
      if (validationErrors) {
        setValidationErrors(validationErrors);
        return;
      }

      showUnexpectedErrorToast(error);
    },
  });

  function clearFields() {
    setTitle("");
    setLocation("");
    setDescription("");
    setCapacity(undefined);
    setStartDate(undefined);
    setStartTime("");
    setEndDate(undefined);
    setEndTime("");
  }

  function clearValidationErrors() {
    setValidationErrors({});
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <form
        id="create-event"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate();
        }}
      >
        <DialogTrigger
          render={
            <Button>
              <Trans>Create event</Trans>
            </Button>
          }
        />
        <DialogContent className="sm:max-w-2xl max-h-[95dvh] flex flex-col">
          <DialogHeader>
            <DialogTitle>
              <Trans>Create event</Trans>
            </DialogTitle>
            <DialogDescription>
              <Trans>
                Create a new event by filling in the event details below. Click Save when you're
                done.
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
            <Button type="submit" form="create-event" disabled={mutation.isPending}>
              <Trans>Save</Trans>
              {mutation.isPending && <Spinner />}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
