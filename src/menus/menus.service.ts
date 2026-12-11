import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { menu, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items = [...menus];
  private nextId = this.items.length + 1;

  create(createMenuDto: CreateMenuDto) {
    this.validateSpicyRule(createMenuDto.category, createMenuDto.spicyLevel);
    const created: menu = { id: this.nextId++, ...createMenuDto };
    this.items.push(created);
    return created;
  }

  findAll(category: string | undefined, maxPrice: number | undefined, page: number, limit: number) {
    const filtered = this.items.filter((item) =>
      (!category || item.category === category) &&
      (maxPrice === undefined || item.maxPrice <= maxPrice),
    );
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

  findOne(id: number) {
    const menu = this.items.find((item) => item.id === id);
    if (!menu) {
      throw new NotFoundException(`Menu with ID ${id} not found`);
    }
    return menu;
  }

  update(id: number, updateMenuDto: UpdateMenuDto) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index < 0) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    const updated = { ...this.items[index], ...updateMenuDto };
    this.validateSpicyRule(updated.category, updated.spicyLevel);
    this.items[index] = updated;
    return updated;
  }

  remove(id: number) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index < 0) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    const [removed] = this.items.splice(index, 1);
    return removed;
  }

  private validateSpicyRule(category: string, spicyLevel: number) {
    if (['drink', 'dessert'].includes(category) && spicyLevel !== 0) {
      throw new BadRequestException('เมนูประเภท drink หรือ dessert ต้องมี spicyLevel เท่ากับ 0');
    }
  }
}
