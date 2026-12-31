import { z } from "zod";

import { userSchema } from "@/api/schemas/user";
import { wrapResponseSchema } from "@/api/schemas/utils";

export const registrationResponseSchema = wrapResponseSchema(userSchema);

export const registrationValidationErrorSchema = z.object({
  errors: z
    .object({
      email: z
        .array(z.enum(["email_required", "email_invalid", "email_max_255", "email_unique"]))
        .optional(),
      first_name: z
        .array(
          z.enum([
            "first_name_required",
            "first_name_string",
            "first_name_min_1",
            "first_name_max_100",
          ]),
        )
        .optional(),
      last_name: z
        .array(
          z.enum([
            "last_name_required",
            "last_name_string",
            "last_name_min_1",
            "last_name_max_100",
          ]),
        )
        .optional(),
      password: z
        .array(
          z.enum([
            "password_required",
            "password_string",
            "password_min_12",
            "password_max_128",
            "password_confirmed",
          ]),
        )
        .optional(),
    })
    .transform((errors) => ({
      ...(errors.email && { email: errors.email }),
      ...(errors.first_name && { firstName: errors.first_name }),
      ...(errors.last_name && { lastName: errors.last_name }),
      ...(errors.password && { password: errors.password }),
    })),
});

export type RegistrationValidationErrors = z.infer<
  typeof registrationValidationErrorSchema
>["errors"];
