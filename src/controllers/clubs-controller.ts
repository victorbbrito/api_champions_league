import { Request, Response } from "express";
import { addClubData, deleteClubData, getClubByIdData, getClubsData, updateClubData } from "../services/clubs-service"
import httpStatus from "http-status";
import { createClubSchema, updateClubSchema } from "../schemas/club-schema";

export const getClubs = async (req: Request, res: Response) => {
    const clubs = await getClubsData();

    if (!clubs) {
        return res.status(httpStatus.NO_CONTENT).json({ message: "Clubs not found" });
    }

    res.status(httpStatus.OK).json(clubs);
}

export const getClubById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const club = await getClubByIdData(Number(id));
    if (!club){
        return res.status(httpStatus.NO_CONTENT).json({ message: "Club not found" });
    }
    res.status(httpStatus.OK).json(club);
}

export const addClub = async (req: Request, res: Response) => {
    const validation = createClubSchema.safeParse(req.body);
    if(!validation.success) {
        return res.status(httpStatus.BAD_REQUEST).json({ message: "Invalid club data", errors: validation.error.format()});
    }
    const newClubData = await addClubData(validation.data.name);
    
    if(!newClubData) {
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: "Failed to add club" });
    }  
    
    res.status(httpStatus.CREATED).json({ id: newClubData });
}

export const patchClub = async (req: Request, res: Response) => {
    const { id } = req.params;
    
    const validation = updateClubSchema.safeParse(req.body);
    
    if(!validation.success) {
        return res.status(httpStatus.BAD_REQUEST).json({ message: "Invalid club data", errors: validation.error.format()});
    }

    const updatedClub = await updateClubData(Number(id), validation.data.name);
    
    if(!updatedClub) {
        return res.status(httpStatus.NOT_FOUND).json({ message: "Club not found" });
    }

    res.status(httpStatus.OK).json(updatedClub);
}

export const deleteClub = async (req: Request, res: Response) => {
    const { id } = req.params;
    const deleted = await deleteClubData(Number(id));
    
    if(!deleted) {
        return res.status(httpStatus.NOT_FOUND).json({ message: "Club not found" });
    }

    res.status(httpStatus.OK).json({ message: "Club deleted successfully" });
} 

