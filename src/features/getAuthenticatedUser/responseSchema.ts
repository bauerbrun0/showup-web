import { userSchema } from "@/api/schemas/user";
import { wrapResponseSchema } from "@/api/schemas/utils";

export const getAuthenticatedUserResponseSchema = wrapResponseSchema(userSchema);
