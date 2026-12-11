import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validations.pipe.js';
import { MenusService } from './menus.service.js';
import {
  CreateMenuSchema,
  QueryMenusSchema,
  UpdateMenuSchema,
  type CreateMenuDto,
  type QueryMenusDto,
  type UpdateMenuDto,
} from './schemas/menus.schema.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Post()
  create(@Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuDto) {
    return this.menusService.create(dto);
  }

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema)) query: QueryMenusDto,
  ) {
    return this.menusService.findAll(
      query.category,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.remove(id);
  }
}
