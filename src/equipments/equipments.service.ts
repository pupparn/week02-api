import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { equipment, equipments } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
    private items = [...equipments];
    nextId = this.items.length + 1;

    findAll(category: string | undefined, status: string | undefined, page: number, limit: number) {
        const filtered = this.items.filter((e) => {
            const categoryMatches = !category || e.category === category;
            const statusMatches = !status || e.status === status;
            return categoryMatches && statusMatches;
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

    search(keyword: string) {
        const k = keyword.toLowerCase();
        const result = this.items.filter((b) => b.name.toLowerCase().includes(k));
        if (result.length === 0) {
            throw new NotFoundException(`ไม่พบหนังสือที่ตรงกับคำค้นหา "${keyword}"`);
        }
        return result;
    }

    findOne(id: number) {
        const equipment = this.items.find((e) => e.id === id);
        if (!equipment) {
            throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
        }
        return equipment;
    }

    create(input: Omit<equipment, 'id'>): equipment {
        if (input.status === 'repair' && input.pricePerDay !== 0) {
            throw new BadRequestException('อุปกรณ์ที่กำลังซ่อมต้องมี pricePerDay เท่ากับ 0');
        }
        const newEquipment: equipment = { id: this.nextId++, ...input };
        this.items.push(newEquipment);
        return newEquipment;
    }

    update(id: number, input: Partial<equipment>): equipment {
        const index = this.items.findIndex((e) => e.id === id);
        if (index === -1) {
            throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
        }
        const updated = { ...this.items[index], ...input };
        if (updated.status === 'repair' && updated.pricePerDay !== 0) {
            throw new BadRequestException('อุปกรณ์ที่กำลังซ่อมต้องมี pricePerDay เท่ากับ 0');
        }
        this.items[index] = updated;
        return this.items[index];
    }

    remove(id: number): void {
        const index = this.items.findIndex((e) => e.id === id);
        if (index === -1) {
            throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
        }
        this.items.splice(index, 1);
    }
}
