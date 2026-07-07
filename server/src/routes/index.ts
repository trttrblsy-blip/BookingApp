import express from "express";
import BookingRouter from "./booking.router";
import RoomRouter from './room.router'
import WorkerRouter from "./worker.router"

const router = express.Router();

router.use("/booking",BookingRouter);
router.use("/room",RoomRouter);
router.use("/worker",WorkerRouter);

export default router;