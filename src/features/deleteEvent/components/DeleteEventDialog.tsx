import { Trans, useLingui } from "@lingui/react/macro";
import { useNavigate } from "@tanstack/react-router";
import { TrashIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import type { Event } from "@/api/schemas/event";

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
import { Spinner } from "@/components/ui/spinner";
import { showUnexpectedErrorToast } from "@/lib/toast";

import { deleteEvent } from "../request";

interface Props {
  event: Event;
}

export function DeleteEventDialog({ event }: Props) {
  const { t } = useLingui();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  async function onDelete() {
    setLoading(true);
    try {
      await deleteEvent(event.id);
      toast.success(t`Event deleted successfully.`);
      navigate({ to: "/" });
    } catch (error: unknown) {
      showUnexpectedErrorToast(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="destructive" className="flex items-center gap-3 cursor-pointer w-full">
            <TrashIcon />
            <span>
              <Trans>Delete event</Trans>
            </span>
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>
            <Trans>Delete event</Trans>
          </DialogTitle>
          <DialogDescription>
            <Trans>
              Are you sure you want to delete event {event.title}? This action cannot be undone.
            </Trans>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose
            render={
              <Button variant="outline">
                <Trans>Cancel</Trans>
              </Button>
            }
          />
          <Button variant="destructive" onClick={onDelete} disabled={loading}>
            <Trans>Delete event</Trans>
            {loading && <Spinner />}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
