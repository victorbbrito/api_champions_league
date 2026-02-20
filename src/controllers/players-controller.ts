import { Request, Response } from "express";
import { addPlayerData, deletePlayerData, getPlayerByIdData, getPlayersData, updatePlayerData } from "../services/players-service";
import httpStatus from "http-status";
import { createPlayerSchema, updatePlayerSchema } from "../schemas/player-schema";

export const getPlayers = async (req:Request,res: Response) => {
    const players = await getPlayersData();

    if(!players) {
        return res.status(httpStatus.NO_CONTENT).json({ message: "Players not found" });
    }

    res.status(httpStatus.OK).json(players);
};

export const getPlayerById = async (req:Request,res: Response) => {
    const { id } = req.params;
    const player = await getPlayerByIdData(Number(id));

    if(!player) {
        return res.status(httpStatus.NO_CONTENT).json({ message: "Player not found" });
    }

    res.status(httpStatus.OK).json(player);
};

export const addPlayer = async (req:Request,res: Response) => {
    const modelValidation = createPlayerSchema.safeParse(req.body);
    
    if(!modelValidation.success) {
        return res.status(httpStatus.BAD_REQUEST).json({ message: "Invalid player data", errors: modelValidation.error.format()});
    }

    const newPlayerId = await addPlayerData(modelValidation.data);

    if(! newPlayerId){
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: "Failed to add player" });
    }

    res.status(httpStatus.CREATED).json({ id: newPlayerId });
}

export const patchPlayer = async (req:Request,res: Response) => {
    const { id } = req.params;

    const modelValidation = updatePlayerSchema.partial().safeParse(req.body);
   
    if(!modelValidation.success) {
        return res.status(httpStatus.BAD_REQUEST).json({ message: "Invalid player data", errors: modelValidation.error.format()});
    }

    const updatedPlayer = await updatePlayerData(Number(id), modelValidation.data);

    if(!updatedPlayer) {
        return res.status(httpStatus.NOT_FOUND).json({ message: "Player not found" });
    }

    res.status(httpStatus.OK).json(updatedPlayer);
}

export const deletePlayer = async (req:Request,res: Response) => {
    const { id } = req.params;
    const deleted = await deletePlayerData(Number(id));

    if(!deleted) {
        return res.status(httpStatus.NOT_FOUND).json({ message: "Player not found" });
    }

    res.status(httpStatus.NO_CONTENT).send();
}
