import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, type Menu } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateMenuDto, UpdateMenuDto } from './schemas/menus.schema.js';

@Injectable()
export class MenusService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateMenuDto) {
    try {
      return this.toResponse(await this.prisma.menu.create({ data }));
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  async findAll(category: string | undefined, page: number, limit: number) {
    const where = category ? { category } : {};
    return this.prisma.$transaction(async (tx) => {
      const total = await tx.menu.count({ where });
      const totalPages = Math.ceil(total / limit);
      const data = page > totalPages ? [] : await tx.menu.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'asc' },
      });
      return {
        data: data.map((menu) => this.toResponse(menu)),
        meta: { page, limit, total, totalPages },
      };
    });
  }

  async findOne(id: number) {
    const menu = await this.prisma.menu.findUnique({ where: { id } });
    if (!menu) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    return this.toResponse(menu);
  }

  async update(id: number, data: UpdateMenuDto) {
    try {
      const current = await this.findOne(id);
      const updated = { ...current, ...data };
      this.validateSpicyRule(updated.category, updated.spicyLevel);
      return this.toResponse(await this.prisma.menu.update({ where: { id }, data }));
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  private validateSpicyRule(category: string, spicyLevel: number) {
    if (['drink', 'dessert'].includes(category) && spicyLevel !== 0) {
      throw new BadRequestException(
        'เมนูประเภท drink หรือ dessert ต้องมี spicyLevel เท่ากับ 0',
      );
    }
  }

  private toResponse(menu: Menu) {
    return { ...menu, price: menu.price.toNumber() };
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.menu.delete({ where: { id } });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  private toHttpError(error: unknown, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return error;
    if (error.code === 'P2025' && id !== undefined) {
      return new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    if (error.code === 'P2002') {
      return new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [{ field: 'sku', message: 'SKU นี้ถูกใช้ไปแล้ว' }],
      });
    }
    return error;
  }
}
