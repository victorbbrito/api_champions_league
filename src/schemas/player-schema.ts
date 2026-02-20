import { z } from "zod";
import { id } from "zod/v4/locales";

export const playerSchema = z.object({
    id: z.number(),
    name: z.string(),
    club: z.string(),
    nationality: z.string(),
    position: z.string(),
    statistics: z.object({
        overall: z.number().min(0).max(100),
        pace: z.number().min(0).max(100),
        shooting: z.number().min(0).max(100),
        passing: z.number().min(0).max(100),
        dribbling: z.number().min(0).max(100),
        defending: z.number().min(0).max(100),
        physical: z.number().min(0).max(100),
    })
});

export const createPlayerSchema = z.object({
    name: z.string(),
    club: z.string(),
    nationality: z.string(),
    position: z.string(),
    statistics: z.object({
        overall: z.number().min(0).max(100),
        pace: z.number().min(0).max(100),
        shooting: z.number().min(0).max(100),
        passing: z.number().min(0).max(100),
        dribbling: z.number().min(0).max(100),
        defending: z.number().min(0).max(100),
        physical: z.number().min(0).max(100),
    }),
});

export const updatePlayerSchema = createPlayerSchema.partial();
