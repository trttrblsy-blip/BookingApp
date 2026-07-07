
import { PrismaClient } from '../../prisma/generated/client.ts';
import Booking from '../utils/Booking.ts'
import BookingDetails from '../utils/BookingDetails.ts';  
import Shorting from '../utils/Shorting.ts';
import { PrismaPlanetScale } from "@prisma/adapter-planetscale";
import { fetch as undiciFetch } from "undici"; // Only for Node.js <18

const adapter = new PrismaPlanetScale({
  url: process.env.DATABASE_URL,
  fetch: undiciFetch,
});
const prisma = new PrismaClient({ adapter });


@Route("bookings")
@Tags("Booking")
export default class BookingController {
 
  public async getBookings(bookingDeatails:BookingDetails): Promise<Array<Booking>> {
  return  await prisma.booking.findMany({
      include:{bookingDeatails.}
    })
  }

  public async createBooking( booking: Booking): Promise<Booking> {
    //return createBooking(booking)
  }

 
  public async getBooking( date: Date): Promise<Booking | null> {
    //return getBooking(Date(date))
  }

   public async PatchBooking(@body() shorting: Shorting): Promise<Booking > {
    //return patchBooking(shorting)
  }
}