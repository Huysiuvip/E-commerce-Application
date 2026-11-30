import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Not, Repository } from 'typeorm';
import { Product } from '../product/entities/product.entity';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(dto: CreateCategoryDto) {
    const slugExist = await this.categoryRepository.findOne({
      where: { slug: dto.slug },
    });
    if (slugExist) {
      throw new ConflictException('Slug danh mục đã tồn tại');
    }

    if (dto.parentId) {
      const parent = await this.categoryRepository.findOne({
        where: {
          id: dto.parentId,
        },
      });

      if (!parent) {
        throw new BadRequestException('Danh mục cha không tồn tại');
      }
    }

    const category = this.categoryRepository.create(dto);
    return this.categoryRepository.save(category);
  }

  async findAll() {
    return this.categoryRepository.find({
      where: { isActive: true },
      order: { displayOrder: 'ASC', createdAt: 'ASC' },
    });
  }

  async findOne(id: string) {
    const category = await this.categoryRepository.findOne({
      where: { id },
      relations: { children: true },
    });
    if (!category) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    return category;
  }

  async update(id: string, dto: UpdateCategoryDto) {
    const exists = await this.categoryRepository.findOne({
      where: { id },
    });

    if (!exists) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    if (dto.slug) {
      const dup = await this.categoryRepository.findOne({
        where: { slug: dto.slug, id: Not(id) },
      });
      if (dup) {
        throw new ConflictException('Slug đã tồn tại');
      }
    }

    if (dto.parentId) {
      if (dto.parentId === id) {
        throw new BadRequestException('Danh mục không thể là cha của chính nó');
      }

      const parent = await this.categoryRepository.findOne({
        where: { id: dto.parentId },
      });

      if (!parent) {
        throw new BadRequestException('Danh mục cha không tồn tại');
      }
    }

    await this.categoryRepository.update(id, dto);

    return this.findOne(id);
  }

  async remove(id: string) {
    const exists = await this.categoryRepository.findOne({ where: { id } });

    if (!exists) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    const childCount = await this.categoryRepository.count({
      where: { parentId: id },
    });

    if (childCount > 0) {
      throw new ConflictException(
        'Không thể xóa danh mục đang có danh mục con',
      );
    }

    const productCount = await this.productRepository.count({
      where: { categoryId: id },
    });

    if (productCount > 0) {
      throw new ConflictException('Không thể xóa danh mục đang có sản phẩm');
    }

    await this.categoryRepository.softDelete(id);

    return { success: true };
  }
}
