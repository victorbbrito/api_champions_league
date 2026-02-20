import { ClubModel } from "../models/club-model";
import { createClub, deleteClub, findAllClubs, findClubById, updateClub } from "../repositories/clubs-repository";

export const getClubsData = async (): Promise< ClubModel[] | null> => {
    return findAllClubs();
}

export const getClubByIdData = async (id:number): Promise< ClubModel | null> => {
    const club = await findClubById(id);
    return club;
}

export const addClubData = async (name: string): Promise<number | null> => {
    const newClubId = await createClub(name);
    return newClubId;
}

export const updateClubData = async (id: number, name?: string): Promise<ClubModel | null> => {
    const updatedClub = await updateClub(id, name);
    return updatedClub;
}

export const deleteClubData = async (id: number): Promise<boolean> => {
    const deleted = await deleteClub(id);
    return deleted;
}

