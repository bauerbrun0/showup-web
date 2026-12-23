import { t } from "@lingui/core/macro";
import { toast } from "sonner";

export function showUnexpectedErrorToast(error: unknown) {
  toast.error(t`An unexpected error occured.`, {
    description: error instanceof Error ? error.message : undefined,
  });
}
