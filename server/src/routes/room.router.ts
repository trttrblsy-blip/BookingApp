import express from "express";
import {getRooms, postRoom} from "../controollers/room.contoller"

const router = express.Router();

router.get("", getRooms);

router.post("/:",postRoom );


export default router;
