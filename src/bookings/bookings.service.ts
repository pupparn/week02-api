import { Injectable, NotFoundException } from '@nestjs/common';
import { bookings, type Booking } from './booking.data.js';
import type { CreateBookingDto, UpdateBookingDto } from './schemas/bookings.schema.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = this.items.length + 1;

  findAll(room?: Booking['room'], date?: string) {
    return this.items.filter((booking) =>
      (!room || booking.room === room) && (!date || booking.date === date),
    );
  }

  search(keyword: string) {
    const normalized = keyword.toLocaleLowerCase();
    const result = this.items.filter((booking) =>
      booking.bookedBy.toLocaleLowerCase().includes(normalized),
    );
    if (result.length === 0) {
      throw new NotFoundException(`ไม่พบการจองที่ตรงกับคำค้นหา "${keyword}"`);
    }
    return result;
  }

  findOne(id: number) {
    const booking = this.items.find((item) => item.id === id);
    if (!booking) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    return booking;
  }

  create(input: CreateBookingDto) {
    const booking: Booking = { id: this.nextId++, ...input };
    this.items.push(booking);
    return booking;
  }

  update(id: number, changes: UpdateBookingDto) {
    const booking = this.findOne(id);
    Object.assign(booking, changes);
    return booking;
  }

  remove(id: number) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    return this.items.splice(index, 1)[0];
  }
}
