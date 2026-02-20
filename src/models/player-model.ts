import z from "zod";
import { createPlayerSchema, playerSchema, updatePlayerSchema } from "../schemas/player-schema";

export type PlayerModel = z.infer<typeof playerSchema>;

export type CreatePlayerModel = z.infer<typeof createPlayerSchema>;

export type UpdatePlayerModel = z.infer<typeof updatePlayerSchema>;