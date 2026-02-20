import { z } from "zod";

export const clubSchema = z.object({
    id: z.number(),
    name: z.string()
});

export const createClubSchema = clubSchema.omit({ id: true });

export const updateClubSchema = createClubSchema.partial();
