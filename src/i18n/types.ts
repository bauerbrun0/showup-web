import { z } from "zod";

export const localeSchema = z.enum(["en", "hu"]);

export type Locale = z.infer<typeof localeSchema>;
