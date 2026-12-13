import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseUUIDPipe,
  Put,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ResEx } from 'src/swagger/response-examples';
import { RequiredRoles } from 'src/core/decorators/role-with-guard.decorator';
import { UserRole } from 'src/shared/types/user-role.enum';

@ApiTags('Danh mục (Category)')
@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  @ApiBearerAuth()
  @RequiredRoles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Tạo danh mục', operationId: 'category_create' })
  @ApiCreatedResponse({
    description: 'Ví dụ phản hồi',
    schema: { example: ResEx.category.one },
  })
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoryService.create(createCategoryDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Danh sách danh mục',
    operationId: 'category_find_all',
  })
  @ApiOkResponse({
    description: 'Ví dụ phản hồi',
    schema: { example: ResEx.category.list },
  })
  findAll() {
    return this.categoryService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Chi tiết một danh mục',
    operationId: 'category_find_one',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID danh mục',
  })
  @ApiOkResponse({
    description: 'Ví dụ phản hồi',
    schema: { example: ResEx.category.detail },
  })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.categoryService.findOne(id);
  }

  @Put(':id')
  @ApiBearerAuth()
  @RequiredRoles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Cập nhật danh mục',
    operationId: 'category_update',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID danh mục',
  })
  @ApiOkResponse({
    description: 'Ví dụ phản hồi',
    schema: { example: ResEx.category.one },
  })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoryService.update(id, updateCategoryDto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @RequiredRoles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Xóa danh mục',
    operationId: 'category_remove',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID danh mục',
  })
  @ApiOkResponse({
    description: 'Ví dụ phản hồi',
    schema: { example: { success: true } },
  })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.categoryService.remove(id);
  }
}
