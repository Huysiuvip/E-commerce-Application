import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

import { Transform } from 'class-transformer';
import { toNumber } from './search-product.dto';

export class SuggestProductDto {
  @IsString()
  query: string;

  @IsOptional()
  @Transform(toNumber)
  @IsNumber({}, { message: 'size phải là số' })
  @Min(1)
  @Max(10)
  size?: number = 5;
}
