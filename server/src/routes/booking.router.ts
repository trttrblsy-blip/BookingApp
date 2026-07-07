import express from "express";
import {getBookings, patchBooking,getBooking} from "../controollers/booking.contoller"

const router = express.Router();

router.get("", getBookings);

router.patch("/:id",patchBooking );

router.get("/:date",getBooking );

export default router;
