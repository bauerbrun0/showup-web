import { z } from "zod";

export const loginValidationErrorSchema = z.object({
  errors: z.object({
    password: z.array(z.literal("password_required")).optional(),
    email: z.array(z.enum(["email_required", "email_invalid"])).optional(),
  }),
});

export type LoginValidationErrors = z.infer<typeof loginValidationErrorSchema>["errors"];
