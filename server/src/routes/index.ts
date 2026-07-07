import express from "express";
import BookingRouter from "./booking.router";

const router = express.Router();

router.use("/booking",BookingRouter);

export default router;