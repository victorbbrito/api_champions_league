import { z } from "zod";
import { clubSchema } from "../schemas/club-schema";

export type ClubModel = z.infer<typeof clubSchema>;

export type CreateClubModel = Omit<ClubModel, "id">;

export type UpdateClubModel = Partial<CreateClubModel>;