import { CreatePlayerModel, PlayerModel, UpdatePlayerModel } from "../models/player-model";
import { createPlayer, deletePlayer, findAllPlayers, findPlayerById, updatePlayer } from "../repositories/players-repository";

export const getPlayersData = async () => {
    
    const players = await findAllPlayers();

    if (players.length === 0) {
        return null;
    }
    return players;
}

export const getPlayerByIdData = async (id:number) => {
    const player = await findPlayerById(id);

    if (!player) {
        return null;
    }
    return player;
}

export const addPlayerData = async (player: CreatePlayerModel): Promise<number | null> => {
    const newId = await createPlayer(player);
    return newId;
}

export const updatePlayerData = async (id: number, playerData: UpdatePlayerModel): Promise<PlayerModel | null> => {
    const updatedPlayer = await updatePlayer(id, playerData);
    return updatedPlayer;
}

export const deletePlayerData = async (id: number): Promise<boolean> => {
    const deleted = await deletePlayer(id);
    return deleted;
}