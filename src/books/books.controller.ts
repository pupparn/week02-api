import {

  Controller,

  Get,

  Post,

  Patch,

  Delete,

  Param,

  Query,

  Body,

  ParseIntPipe,

  HttpCode,

} from '@nestjs/common';

import { BooksService } from './books.service.js';

import { ZodValidationPipe } from '../common/pipes/zod-validations.pipe.js';

import {
  CreateBookSchema,
  UpdateBookSchema,
  QueryBooksSchema,
  SearchBooksSchema,
  type CreateBookDto,
  type UpdateBookDto,
  type QueryBooksDto,
  type SearchBooksDto,
} from './schemas/books.schema.js';

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) { }

  @Get()

  findAll(
    @Query(new ZodValidationPipe(QueryBooksSchema)) query: QueryBooksDto,
  ) {

    return this.booksService.findAll(query.category, query.page, query.limit);

  }

  @Get('search')

  search(

    @Query(new ZodValidationPipe(SearchBooksSchema)) query: SearchBooksDto,

  ) {

    return { data: this.booksService.search(query.q) };

  }

  @Get(':id')

  findOne(@Param('id', ParseIntPipe) id: number) {

    return this.booksService.findBook(id);

  }

  @Post()

  create(@Body(new ZodValidationPipe(CreateBookSchema)) dto: CreateBookDto) {

    return this.booksService.create(dto);

  }

  @Patch(':id')

  update(

    @Param('id', ParseIntPipe) id: number,

    @Body(new ZodValidationPipe(UpdateBookSchema)) dto: UpdateBookDto,

  ) {

    return this.booksService.update(id, dto);

  }

  @Delete(':id')

  @HttpCode(204)

  remove(@Param('id', ParseIntPipe) id: number): void {

    this.booksService.remove(id);

  }

}


// import { Controller, Get, ParseIntPipe, Post, Param, Query, BadRequestException, Delete, HttpCode, Body } from '@nestjs/common';
// import { BooksService } from './books.service.js';
// import { CreateBookDto } from './dto/create-book-dto.js';

// const MAX_LIMIT = 50;

// @Controller('books')
// export class BooksController {
//   constructor(private readonly booksService: BooksService) { }
//   @Get()
//   findAll(
//     @Query('category') category?: string,
//     @Query('page') page = '1',
//     @Query('limit') limit = '5',
//   ) {
//     const pageNumber = Number(page);
//     const limitNumber = Number(limit);
//     if (!Number.isInteger(pageNumber) || pageNumber < 1) {
//       throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
//     }
//     if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
//       throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
//     }
//     return this.booksService.findAll(category, pageNumber, limitNumber);
//   }


//   @Get('search')
//   search(@Query('q') q: string) {
//     return { data: this.booksService.search(q) };
//   }

//   @Get(':id')
//   findOne(@Param('id', ParseIntPipe) id: number) {
//     return this.booksService.findBook(id);
//   }

//   @Post()
//   create(@Body() dto: CreateBookDto) {
//     return this.booksService.create(dto);
//   }


//   @Delete(':id')
//   @HttpCode(204)
//   remove(@Param('id', ParseIntPipe) id: number): void {
//     this.booksService.remove(id);
//   }

// }
