
const clubs = [
    {id: 1, name: "Real Madrid"},
    {id: 2, name: "Barcelona"},
    {id: 3, name: "Bayern Munich"},
    {id: 4, name: "PSG"},
    {id: 5, name: "Liverpool"},
    {id: 6, name: "Manchester City"},
    {id: 7, name: "Chelsea"},
    {id: 8, name: "Juventus"},
    {id: 9, name: "Inter Milan"},
    {id: 10, name: "AC Milan"},
    {id: 11, name: "Ajax"},
    {id: 12, name: "Porto"},
    {id: 13, name: "Benfica"},
    {id: 14, name: "Dortmund"},
    {id: 15, name: "Atletico Madrid"},
    {id: 16, name: "Tottenham"},
]

export const findAllClubs = () => {
    return clubs;
}

export const findClubById = (id: number) => {
    return clubs.find(club => club.id === id) || null;
}

export const createClub = (name: string) => {
    const newClub = {
        id: clubs.length + 1,
        name
    }
    clubs.push(newClub);
    return newClub.id;
}

export const updateClub = (id: number, name?: string) => {
    if (!name){
        return null;
    }
    
    const clubIndex = clubs.findIndex(club => club.id === id);
    
    if(clubIndex === -1) {
        return null;
    }
    clubs[clubIndex].name = name;
    return clubs[clubIndex];
}

export const deleteClub = (id: number) => {
    const clubIndex = clubs.findIndex(club => club.id === id);
    if(clubIndex === -1) {
        return false;
    }
    clubs.splice(clubIndex, 1);
    return true;
}
