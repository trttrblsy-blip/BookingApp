import Booking from "../utils/Booking.ts";
import { getBooking, patchBooking, createBooking, getBookings } from "../repositories/booking.repository.ts";
import { Shorting } from "../utils/Shorting.ts";

export const getBookingsM = async (): Promise<Array<Booking>> => {
  return getBookings();
};

export const createBookingM = async (booking: Booking): Promise<Booking> => {
  return createBooking(booking);
};

export const getBookingM = async (date: string): Promise<Booking | null> => {
  return getBooking(new Date(date));
};

export const patchBookingM = async (id: number, shorting: Shorting): Promise<Booking> => {
  return patchBooking(id, shorting);
};
