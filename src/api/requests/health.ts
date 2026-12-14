import { healthSchema } from "../schemas/health";
import { upfetch } from "../upfetch";

export const getHealth = () => {
  return upfetch("/health", { schema: healthSchema });
};
