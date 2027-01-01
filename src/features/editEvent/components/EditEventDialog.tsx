import { Trans, useLingui } from "@lingui/react/macro";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EditIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import type { Event } from "@/api/schemas/event";

import { DateTimePicker2 } from "@/components/DateTimePicker2";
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
import { setFormErrors } from "@/lib/form";
import { showUnexpectedErrorToast } from "@/lib/toast";

import { editEvent, getEditEventValidationErrors, type EditEventFields } from "../request";

interface Props {
  event: Event;
}

export function EditEventDialog({ event }: Props) {
  const { t } = useLingui();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);

  interface EditEventFormValues {
    title: string;
    location: string;
    description: string;
    capacity: number | undefined;
    start: Date | undefined;
    end: Date | undefined;
  }

  const form = useForm({
    defaultValues: {
      title: event.title,
      location: event.location,
      description: event.description,
      capacity: event.capacity ?? 0,
      start: event.start,
      end: event.end,
    } as EditEventFormValues,
    onSubmit: async ({ value, formApi: { getFieldMeta, reset } }) => {
      const updatedEvent = await mutation.mutateAsync({
        title: getFieldMeta("title")?.isDirty ? value.title : undefined,
        location: getFieldMeta("location")?.isDirty ? value.location : undefined,
        description: getFieldMeta("description")?.isDirty ? value.description : undefined,
        capacity: getFieldMeta("capacity")?.isDirty ? value.capacity || null : undefined,
        start: getFieldMeta("start")?.isDirty ? value.start || null : undefined,
        end: getFieldMeta("end")?.isDirty ? value.end || null : undefined,
      });
      reset({
        ...updatedEvent,
        capacity: updatedEvent.capacity ?? 0,
      });
    },
  });

  const mutation = useMutation({
    mutationFn: async (editEventFields: EditEventFields) => {
      return await editEvent({ id: event.id, ...editEventFields });
    },
    onSuccess: (updatedEvent: Event) => {
      queryClient.setQueryData(["event", event.id], updatedEvent);
      setOpen(false);
      toast.success(t`Event ${updatedEvent.title} edited!`);
    },
    onError: (error: Error) => {
      const validationErrors = getEditEventValidationErrors(error);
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
        id="edit-event"
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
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
                          type="number"
                          id={field.name}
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
                    <DateTimePicker2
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
                    <DateTimePicker2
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
            <form.Subscribe
              selector={(state) => state.errorMap.onSubmit}
              children={(errors) => (
                <Tooltip
                  open={
                    (errors as string[] | undefined)?.includes("body_at_least_one_field") ?? false
                  }
                >
                  <TooltipTrigger
                    render={
                      <Button type="submit" form="edit-event" disabled={mutation.isPending}>
                        <Trans>Save</Trans>
                        {mutation.isPending && <Spinner />}
                      </Button>
                    }
                  />
                  <TooltipContent>
                    <p>
                      <Trans>Edit at least one field.</Trans>
                    </p>
                  </TooltipContent>
                </Tooltip>
              )}
            />
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
