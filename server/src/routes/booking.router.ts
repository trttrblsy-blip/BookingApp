import express from "express";
import {getBookings, patchBooking} from "../controollers/booking.contoller"
import { getBooking } from "../repositories/booking.repository";

const router = express.Router();

router.get("", getBookings);

router.patch("/:id",patchBooking );

router.get("/:date",getBooking );

export default router;
