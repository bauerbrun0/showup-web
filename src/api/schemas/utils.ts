import { z } from "zod";

export function wrapResponseSchema<T extends z.ZodType>(schema: T) {
  return z.object({
    data: schema,
  });
}

export const stringDateCodec = z.codec(z.iso.datetime(), z.date(), {
  decode: (isoString) => new Date(isoString),
  encode: (date) => date.toISOString(),
});
