import { Get, Route, Tags,  Post, Body, Path } from "tsoa";
import {Booking} from '../utils'
import {getBooking,patchBooking, createBooking,getBookings } from '../managers/booking.manager.ts'

@Route("bookings")
@Tags("Booking")
export default class BookingController {
  @Get("/")
  public async getBookings(@Body() body:bookingDeatils): Promise<Array<Booking>> {
    return getBookings(bookingDeatils)
  }

  @Post("/")
  public async createBooking(@Body() booking: Booking): Promise<Booking> {
    return createBooking(booking)
  }

  @Get("/")
  public async getBooking(@Body() date: Date): Promise<Booking | null> {
    return getBooking(Date(date))
  }

  @Patch("/")
   public async PatchBooking(@body() shorting: Shorting): Promise<Booking > {
    return patchBooking(shorting)
  }
}