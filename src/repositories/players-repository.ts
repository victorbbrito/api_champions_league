import { CreatePlayerModel, PlayerModel, UpdatePlayerModel } from "../models/player-model";

const database: PlayerModel[] = [
    {
    id: 1,
    name: "Kylian Mbappé",
    club: "Real Madrid",
    nationality: "França",
    position: "Atacante",
    statistics: {
      overall: 91,
      pace: 97,
      shooting: 90,
      passing: 80,
      dribbling: 92,
      defending: 36,
      physical: 78,
    },
  },
  {
    id: 2,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Bélgica",
    position: "Meio-campo",
    statistics: {
      overall: 91,
      pace: 74,
      shooting: 86,
      passing: 93,
      dribbling: 88,
      defending: 64,
      physical: 78,
    },
  },
  {
    id: 3,
    name: "Virgil van Dijk",
    club: "Liverpool",
    nationality: "Holanda",
    position: "Zagueiro",
    statistics: {
      overall: 90,
      pace: 81,
      shooting: 60,
      passing: 71,
      dribbling: 72,
      defending: 91,
      physical: 86,
    },
  },
  {
    id: 4,
    name: "Lionel Messi",
    club: "Inter Miami",
    nationality: "Argentina",
    position: "Atacante",
    statistics: {
      overall: 90,
      pace: 80,
      shooting: 89,
      passing: 91,
      dribbling: 94,
      defending: 35,
      physical: 65,
    },
  },
  {
    id: 5,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Noruega",
    position: "Atacante",
    statistics: {
      overall: 91,
      pace: 89,
      shooting: 94,
      passing: 65,
      dribbling: 80,
      defending: 45,
      physical: 90,
    },
  },
  {
    id: 6,
    name: "Vinícius Jr.",
    club: "Real Madrid",
    nationality: "Brasil",
    position: "Ponta",
    statistics: {
      overall: 89,
      pace: 95,
      shooting: 85,
      passing: 78,
      dribbling: 91,
      defending: 30,
      physical: 70,
    },
  },
  {
    id: 7,
    name: "Joshua Kimmich",
    club: "Bayern de Munique",
    nationality: "Alemanha",
    position: "Meio-campo",
    statistics: {
      overall: 88,
      pace: 70,
      shooting: 75,
      passing: 89,
      dribbling: 84,
      defending: 84,
      physical: 78,
    },
  },
  {
    id: 8,
    name: "Alisson Becker",
    club: "Liverpool",
    nationality: "Brasil",
    position: "Goleiro",
    statistics: {
      overall: 89,
      pace: 50,
      shooting: 20,
      passing: 65,
      dribbling: 40,
      defending: 85,
      physical: 85,
    },
  },
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
}

export const findPlayerById = async (id:number): Promise<PlayerModel | null> => {
    const player = database.find(player => player.id === id);
   
    if (!player) {
        return null;
    }
    
    return player;
}

export const createPlayer = async (player: CreatePlayerModel): Promise<number> => {
    const newId = database.length > 0 ? database[database.length - 1].id + 1 : 1;

    const newPlayer: PlayerModel = {id: newId , ...player};
    
    try{
        database.push(newPlayer);
        return newId;
    }
    catch(error){
        console.error("Error adding player:", error);
        throw new Error("Failed to add player");
    }
}

export const updatePlayer = async (id: number, playerData: UpdatePlayerModel ): Promise<PlayerModel | null> => {
    const playerIndex = database.findIndex(player => player.id === id);
    if(playerIndex === -1) {
        return null;
    }

    const updatedPlayer = { ...database[playerIndex], ...playerData };
    database[playerIndex] = updatedPlayer;
    
    return updatedPlayer;
}

export const deletePlayer = async (id: number): Promise<boolean> => {
    const playerIndex = database.findIndex(player => player.id === id); 
    if(playerIndex === -1) {
        return false;
    }

    database.splice(playerIndex, 1);
    return true;
}