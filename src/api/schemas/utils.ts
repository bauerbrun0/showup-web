import { z } from "zod";

export function wrapResponseSchema<T extends z.ZodType>(schema: T) {
  return z.object({
    data: schema,
  });
}

export function wrapPaginatedResponseSchema<T extends z.ZodType>(schema: T) {
  return z
    .object({
      data: z.array(schema),
      meta: z.object({
        current_page: z.number(),
        from: z.number().nullable(),
        last_page: z.number(),
        per_page: z.number(),
        to: z.number().nullable(),
        total: z.number(),
      }),
    })
    .transform((r) => ({
      data: r.data,
      meta: {
        currentPage: r.meta.current_page,
        from: r.meta.from,
        lastPage: r.meta.last_page,
        perPage: r.meta.per_page,
        to: r.meta.to,
        total: r.meta.total,
      },
    }));
}

export const stringDateCodec = z.codec(z.iso.datetime(), z.date(), {
  decode: (isoString) => new Date(isoString),
  encode: (date) => date.toISOString(),
});
