import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './booking.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = this.items.length + 1;

  findAll(room: Booking['room'] | undefined, date: string | undefined, page: number, limit: number) {
    const filtered = this.items.filter((booking) => (!room || booking.room === room) && (!date || booking.date === date));
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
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
    this.validateBookingHours(input.startHour, input.hours);
    const booking: Booking = { id: this.nextId++, ...input };
    this.items.push(booking);
    return booking;
  }

  update(id: number, changes: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    const updated = { ...booking, ...changes };
    this.validateBookingHours(updated.startHour, updated.hours);
    Object.assign(booking, changes);
    return booking;
  }

  remove(id: number): void {
    const index = this.items.findIndex((item) => item.id === id);
    if (index < 0) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    this.items.splice(index, 1);
  }

  private validateBookingHours(startHour: number, hours: number) {
    if (startHour + hours > 20) {
      throw new BadRequestException('เวลาสิ้นสุดการจองต้องไม่เกิน 20 นาฬิกา');
    }
  }
}
