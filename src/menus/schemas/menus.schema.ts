import { z } from 'zod';

export const MenuCategorySchema = z.enum([
  'rice',
  'noodle',
  'drink',
  'dessert',
  'soup',
]);

const MenuFieldsSchema = z.object({
    name: z.string().trim().min(1).max(120),
    shop: z.string().trim().min(1).max(60),
    category: MenuCategorySchema,
    maxPrice: z.number().int().min(10).max(500),
    spicyLevel: z.number().int().min(0).max(5),
  }).strict();

export const CreateMenuSchema = MenuFieldsSchema.refine((data) => !['drink', 'dessert'].includes(data.category) || data.spicyLevel === 0, {
    message: 'เมนูประเภท drink หรือ dessert ต้องมี spicyLevel เท่ากับ 0',
    path: ['spicyLevel'],
  });

export const UpdateMenuSchema = MenuFieldsSchema.partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
