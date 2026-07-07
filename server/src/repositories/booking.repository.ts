import { PrismaClient } from "../../generated/prisma/client.ts";
import Booking from "../utils/Booking.ts";
import { BookingDTO } from "../utils/BookingDTO.ts";
import { Direction, Shorting } from "../utils/Shorting.ts";
import { PrismaPlanetScale } from "@prisma/adapter-planetscale";
import { fetch as undiciFetch } from "undici"; // Only for Node.js <18

const adapter = new PrismaPlanetScale({
  url: process.env.DATABASE_URL,
  fetch: undiciFetch,
});
const prisma = new PrismaClient({ adapter });

export const getBookings = async (): Promise<Array<Booking>> => {
  return await prisma.booking.findMany();
};

export const createBooking = async (booking: Booking): Promise<Booking> => {
  return await prisma.booking.create({ data: { ...booking } });
};

export const getBooking = async (date: Date): Promise<Booking | null> => {
  return await prisma.booking.findFirst({
    where: {
     AND:{startDate:{gte:date},endDate:{lte:date}}}
    },
  );
};

export const patchBooking = async (id: number, shorting: Shorting): Promise<Booking> => {
  switch (shorting.direction) {
    case Direction.BEGINNIG:
      return await prisma.booking.update({
        where: { id: id },
        data: { startDate: shorting.newDate },
      });

    case Direction.ENDING:
      return await prisma.booking.update({
        where: { id: id },
        data: { endDate: shorting.newDate },
      });
  }
};
