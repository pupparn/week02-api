import { z } from 'zod';

const DateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
  }, 'date ต้องเป็นวันที่ถูกต้อง');

export const CreateBookingSchema = z.object({
  room: z.enum(['R301', 'R302', 'R401', 'R402']),
  bookedBy: z.string().trim().min(1).max(80),
  date: DateSchema,
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
}).strict();

export const UpdateBookingSchema = CreateBookingSchema.partial().strict()
  .refine((data) => Object.keys(data).length > 0, 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล');

export const QueryBookingsSchema = z.object({
  room: z.enum(['R301', 'R302', 'R401', 'R402']).optional(),
  date: DateSchema.optional(),
});

export const SearchBookingsSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
