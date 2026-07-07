import { PrismaClient } from "../../generated/prisma/client.ts";
import { BookingDTO } from "../utils/BookingDTO.ts";
import Room from "../utils/Room.ts";
import { Direction, Shorting } from "../utils/Shorting.ts";
import { PrismaPlanetScale } from "@prisma/adapter-planetscale";
import { fetch as undiciFetch } from "undici"; // Only for Node.js <18

const adapter = new PrismaPlanetScale({
  url: process.env.DATABASE_URL,
  fetch: undiciFetch,
});
const prisma = new PrismaClient({ adapter });

export const getRooms = async (bookingDTO:BookingDTO): Promise<Array<Room>> => {
  return await prisma.room.findMany({where:{
    AND:{capacity:{lte:bookingDTO.amount},booking:{none:{OR:[{AND:{endDate:{gte:bookingDTO.startDate},startDate:{lte:bookingDTO.startDate}}},{AND:{startDate:{lte:bookingDTO.endDate,gte:bookingDTO.startDate}}}]}}}
  }});
};

export const createRoom = async (Room: Room): Promise<Room> => {
  return await prisma.room.create({ data: { ...Room } });
};


