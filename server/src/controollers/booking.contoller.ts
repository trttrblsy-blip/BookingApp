import express from "express";
import { getBookingsM, patchBookingM, getBookingM } from "../managers/booking.manager";

export const getBookings = async (req: any, res: any) => {
  const response = await getBookingsM();
  return res.send(response);
};

export const patchBooking = async (req: any, res: any) => {
  const response = await patchBookingM(req.params.id, req.bady);
  return res.send(response);
};
export const getBooking = async (req: any, res: any) => {
  const response = await getBookingM(req.params.date);
  return res.send(response);
};
