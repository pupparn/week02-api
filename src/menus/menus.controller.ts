import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validations.pipe.js';
import { MenusService } from './menus.service.js';
import {
  CreateMenuSchema,
  MenuIdSchema,
  QueryMenusSchema,
  UpdateMenuSchema,
  type CreateMenuDto,
  type MenuIdDto,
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
      query.page,
      query.limit,
    );
  }

  @Get(':id')
  findOne(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto) {
    return this.menusService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto): Promise<void> {
    await this.menusService.remove(id);
  }
}
