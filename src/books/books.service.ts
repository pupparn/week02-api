import { Injectable, NotFoundException } from '@nestjs/common';
import { Book, books } from './book.data.js';

@Injectable()
export class BooksService {
    private items: Book[] = [...books];
    private nextId = this.items.length + 1;

    findAll(category: string | undefined, page: number, limit: number) {
        const filtered = category
            ? this.items.filter((b) => b.category === category)
            : this.items;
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

    findBook(id: number) {
        const book = this.items.find((b) => b.id === id);
        if (!book) {
            throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
        }
        return book;
    }
    search(keyword: string) {
        const k = keyword.toLowerCase();
        const result = this.items.filter((b) => b.title.toLowerCase().includes(k) || b.author.toLowerCase().includes(k));
        if (result.length === 0) {
            throw new NotFoundException(`ไม่พบหนังสือที่ตรงกับคำค้นหา "${keyword}"`);
        }
        return result;
    }

    create(input: Omit<Book, 'id'>): Book {
        const book: Book = { id: this.nextId++, ...input };
        this.items.push(book);
        return book;
    }

    update(id: number, changes: Partial<Omit<Book, 'id'>>): Book {
        const book = this.findBook(id);
        Object.assign(book, changes);
        return book;
    }


    remove(id: number): Book {
        const index = this.items.findIndex(book => book.id === id);

        if (index === -1) {
            throw new NotFoundException(`Book with id ${id} not found`);
        }

        const [deleted] = this.items.splice(index, 1);
        return deleted;
    }
}
