import { Trans, useLingui } from "@lingui/react/macro";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtom } from "@tanstack/react-store";
import { useState } from "react";
import { toast } from "sonner";

import type { Event } from "@/api/schemas/event";

import { DateTimePicker } from "@/components/DateTimePicker";
import { FieldErrors } from "@/components/FieldErrors";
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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { pageAtom } from "@/features/queryEvents/store";
import { setFormErrors } from "@/lib/form";
import { showUnexpectedErrorToast } from "@/lib/toast";

import type { CreateEventOptions } from "../request";

import { createEvent, getCreateEventValidationErrors } from "../request";

export function CreateEventDialog() {
  const { t } = useLingui();
  const queryClient = useQueryClient();

  const [page, setPage] = useAtom(pageAtom);

  const [open, setOpen] = useState(false);

  interface CreateEventFormValues {
    title: string;
    location: string;
    description: string;
    capacity: number | undefined;
    start: Date | undefined;
    end: Date | undefined;
  }

  const form = useForm({
    defaultValues: {
      title: "",
      location: "",
      description: "",
      capacity: 0,
      start: undefined,
      end: undefined,
    } as CreateEventFormValues,
    onSubmit: async ({ value, formApi: { reset } }) => {
      await mutation.mutateAsync({
        ...value,
        capacity: value.capacity || null,
        start: value.start || null,
        end: value.end || null,
      });
      reset();
    },
  });

  const mutation = useMutation({
    mutationFn: async (opts: CreateEventOptions) => {
      return await createEvent(opts);
    },
    onSuccess: (newEvent: Event) => {
      if (page !== 1) {
        setPage(1); // this will also trigger a refetch
      } else {
        queryClient.invalidateQueries({ queryKey: ["events"] });
      }

      setOpen(false);
      toast.success(t`Event ${newEvent.title} created!`);
    },
    onError: (error: Error) => {
      const validationErrors = getCreateEventValidationErrors(error);
      if (validationErrors) {
        setFormErrors(form, validationErrors);
        return;
      }

      showUnexpectedErrorToast(error);
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <form
        id="create-event"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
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
            <form.Field
              name="title"
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <Label htmlFor={field.name}>
                    <Trans>Event name</Trans>
                  </Label>
                  <Input
                    id={field.name}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={!field.state.meta.isValid}
                  />
                  <FieldErrors field={field} />
                </Field>
              )}
            />
            <form.Field
              name="location"
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <Label htmlFor={field.name}>
                    <Trans>Location</Trans>
                  </Label>
                  <Input
                    id={field.name}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={!field.state.meta.isValid}
                  />
                  <FieldErrors field={field} />
                </Field>
              )}
            />
            <form.Field
              name="description"
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor={field.name}>
                    <Trans>Description</Trans>
                  </FieldLabel>
                  <Textarea
                    id={field.name}
                    className="max-h-50 min-h-30"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={!field.state.meta.isValid}
                  />
                  <FieldErrors field={field} />
                </Field>
              )}
            />
            <form.Field
              name="capacity"
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor={field.name}>
                    <Trans>Capacity</Trans>
                  </FieldLabel>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Input
                          id={field.name}
                          type="number"
                          min={0}
                          step={1}
                          value={field.state.value}
                          onChange={(e) => field.handleChange(Number(e.target.value))}
                          aria-invalid={!field.state.meta.isValid}
                        />
                      }
                    />
                    <TooltipContent>
                      <p>
                        <Trans>Enter 0 or leave it empty for unlimited spots.</Trans>
                      </p>
                    </TooltipContent>
                  </Tooltip>
                  <FieldErrors field={field} />
                </Field>
              )}
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <form.Field
                name="start"
                children={(field) => (
                  <Field data-invalid={!field.state.meta.isValid}>
                    <FieldLabel htmlFor={field.name}>
                      <Trans>Start</Trans>
                    </FieldLabel>
                    <DateTimePicker
                      id={field.name}
                      value={field.state.value}
                      onChange={field.handleChange}
                      invalid={!field.state.meta.isValid}
                    />
                    <FieldErrors field={field} />
                  </Field>
                )}
              />
              <form.Field
                name="end"
                children={(field) => (
                  <Field data-invalid={!field.state.meta.isValid}>
                    <FieldLabel htmlFor={field.name}>
                      <Trans>End</Trans>
                    </FieldLabel>
                    <DateTimePicker
                      id={field.name}
                      value={field.state.value}
                      onChange={field.handleChange}
                      invalid={!field.state.meta.isValid}
                    />
                    <FieldErrors field={field} />
                  </Field>
                )}
              />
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
