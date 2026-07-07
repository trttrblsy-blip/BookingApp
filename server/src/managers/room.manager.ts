
import { Room } from "../../generated/prisma/client.ts";
import { createRoom, getRooms } from "../repositories/room.repository.ts";
import { BookingDTO } from "../utils/BookingDTO.ts";

export const getRoomsM = async (bookingDTO:BookingDTO): Promise<Array<Room>> => {
  return getRooms(bookingDTO);
};


export const postRoomM = async (room:Room): Promise<Room> => {
  return createRoom(room);
};
