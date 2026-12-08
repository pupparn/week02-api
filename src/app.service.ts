import { Injectable, Param } from '@nestjs/common';
import { Book, books } from './books/book.data.js';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
