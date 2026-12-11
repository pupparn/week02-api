import { z } from 'zod';

export const BookingRoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']);

const BookingDateSchema = z.string().refine((value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}, 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ที่ถูกต้อง');

const BookingFieldsSchema = z.object({
    room: BookingRoomSchema,
    bookedBy: z
      .string()
      .trim()
      .min(1, 'ต้องระบุ bookedBy')
      .max(80, 'bookedBy ต้องเป็นข้อความยาว 1 ถึง 80 อักขระ'),
    date: BookingDateSchema,
    startHour: z.number().int('startHour ต้องเป็นจำนวนเต็ม').min(8).max(18),
    hours: z.number().int('hours ต้องเป็นจำนวนเต็ม').min(1).max(4),
}).strict();

export const CreateBookingSchema = BookingFieldsSchema.refine((booking) => booking.startHour + booking.hours <= 20, {
    message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20 นาฬิกา',
    path: ['hours'],
  });

export const UpdateBookingSchema = BookingFieldsSchema.partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });
// PATCH must validate the merged startHour/hours pair in the service.

export const QueryBookingsSchema = z.object({
  room: BookingRoomSchema.optional(),
  date: BookingDateSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchBookingsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
