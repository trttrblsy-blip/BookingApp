
import {Booking} from '../utils'
import {getBooking,patchBooking, createBooking,getBookings } from '../repositories/booking.repository.ts'

@Route("bookings")
@Tags("Booking")
export default class BookingController {
 
  public async getBookings(bookingDeatails:bookingDeatails): Promise<Array<Booking>> {
    return getBookings(bookingDeatils)
  }

  public async createBooking( booking: Booking): Promise<Booking> {
    return createBooking(booking)
  }

 
  public async getBooking( date: Date): Promise<Booking | null> {
    return getBooking(Date(date))
  }

   public async PatchBooking(@body() shorting: Shorting): Promise<Booking > {
    return patchBooking(shorting)
  }
}