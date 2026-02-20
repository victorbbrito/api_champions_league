import { Router } from "express";
import { addPlayer, deletePlayer, getPlayerById, getPlayers, patchPlayer } from "./controllers/players-controller";
import { getClubs, getClubById, addClub, patchClub, deleteClub } from "./controllers/clubs-controller";

const router = Router();

router.get('/players', getPlayers);
router.get('/players/:id', getPlayerById);
router.post('/players', addPlayer);
router.patch('/players/:id', patchPlayer);
router.delete('/players/:id', deletePlayer);


router.get('/clubs', getClubs);
router.get('/clubs/:id', getClubById);
router.post('/clubs', addClub);
router.patch('/clubs/:id', patchClub);
router.delete('/clubs/:id', deleteClub);

export default router;

