import express from "express";
import { getWinners, addWinner } from "../controllers/winnerController.js";
const router = express.Router();

router.get("/", getWinners);
router.post("/", addWinner);

export default router;
