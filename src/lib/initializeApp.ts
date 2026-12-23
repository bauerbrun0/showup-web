import { t } from "@lingui/core/macro";
import { toast } from "sonner";

import { isUnauthorizedError } from "@/api/helpers";
import { getHealth } from "@/api/requests";
import { fetchAndStoreAuthenticatedUser } from "@/features/getAuthenticatedUser/fetchAndStoreUser";

import { showUnexpectedErrorToast } from "./toast";

let initializationPromise: Promise<void> | undefined;

export function initializeAppOnce() {
  if (!initializationPromise) {
    initializationPromise = (async () => {
      try {
        await getHealth();
      } catch (error) {
        toast.error(t`Unable to reach the server.`);
        console.error("Health check failed:", error);
      }

      try {
        await fetchAndStoreAuthenticatedUser();
      } catch (error) {
        if (!isUnauthorizedError(error)) {
          showUnexpectedErrorToast(error);
        }
      }
    })();
  }

  return initializationPromise;
}
