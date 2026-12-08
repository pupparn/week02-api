import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { menu, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items = [...menus];

  create(createMenuDto: CreateMenuDto) {
    return 'This action adds a new menu';
  }

  findAll(shop: string | undefined, maxPrice: number | undefined, page: number, limit: number) {
          const filtered = this.items.filter((item) => {
              if (shop && item.shop !== shop) {
                  return false;
              }
              if (maxPrice && item.maxPrice > maxPrice) {
                  return false;
              }
              return true;
          });
          const start = (page - 1) * limit;
  
          if (filtered.length === 0) {
              throw new NotFoundException('ไม่พบอุปกรณ์ที่ตรงกับเงื่อนไข');
          }
  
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
    return `This action updates a #${id} menu`;
  }

  remove(id: number) {
    return `This action removes a #${id} menu`;
  }
}
