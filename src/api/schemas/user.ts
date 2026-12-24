import { z } from "zod";

import { stringDateCodec } from "./utils";

export const userSchema = z
  .object({
    id: z.number(),
    email: z.string(),
    email_verified_at: stringDateCodec.nullable(),
    first_name: z.string(),
    last_name: z.string(),
    created_at: stringDateCodec,
    updated_at: stringDateCodec,
    roles: z.array(z.enum(["user", "admin"])),
  })
  .transform((user) => ({
    id: user.id,
    email: user.email,
    emailVerifiedAt: user.email_verified_at,
    firstName: user.first_name,
    lastName: user.last_name,
    createdAt: user.created_at,
    updatedAt: user.updated_at,
    isAdmin: user.roles.includes("admin"),
  }));

export type User = z.infer<typeof userSchema>;
