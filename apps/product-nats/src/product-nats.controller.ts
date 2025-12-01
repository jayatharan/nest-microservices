import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import {
  CreateProductDto,
  PATTERN_CREATE_PRODUCT,
  PATTERN_GET_PRODUCTS,
} from '@app/shared';
import { ProductNatsService } from './product-nats.service';

@Controller()
export class ProductNatsController {
  constructor(private readonly productNatsService: ProductNatsService) {}

  @MessagePattern(PATTERN_CREATE_PRODUCT)
  createProduct(dto: CreateProductDto) {
    return this.productNatsService.create(dto);
  }

  @MessagePattern(PATTERN_GET_PRODUCTS)
  getProducts() {
    return this.productNatsService.findAll();
  }
}
