import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import {
  CreateProductDto,
  PATTERN_CREATE_PRODUCT,
  PATTERN_GET_PRODUCTS,
} from '@app/shared';
import { ProductRedisService } from './product-redis.service';

@Controller()
export class ProductRedisController {
  constructor(private readonly productRedisService: ProductRedisService) {}

  @MessagePattern(PATTERN_CREATE_PRODUCT)
  createProduct(dto: CreateProductDto) {
    return this.productRedisService.create(dto);
  }

  @MessagePattern(PATTERN_GET_PRODUCTS)
  getProducts() {
    return this.productRedisService.findAll();
  }
}
