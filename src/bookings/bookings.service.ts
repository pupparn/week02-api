import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './booking.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = this.items.length + 1;

  findAll(room?: Booking['room'], date?: string) {
    return this.items.filter((booking) => (!room || booking.room === room) && (!date || booking.date === date));
  }

  search(keyword: string) {
    const normalizedKeyword = keyword.toLocaleLowerCase();
    return this.items.filter((booking) => booking.bookedBy.toLocaleLowerCase().includes(normalizedKeyword));
  }

  findOne(id: number) {
    const booking = this.items.find((item) => item.id === id);
    if (!booking) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    return booking;
  }

  create(input: CreateBookingDto): Booking {
    const booking: Booking = { id: this.nextId++, ...input };
    this.items.push(booking);
    return booking;
  }

  update(id: number, changes: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    Object.assign(booking, changes);
    return booking;
  }

  remove(id: number): void {
    const index = this.items.findIndex((item) => item.id === id);
    if (index < 0) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    this.items.splice(index, 1);
  }
}
