import { Booking } from "../../generated/prisma/client";

export default interface Room {
  id: number;
  capacity: number;
  type: string;
}
