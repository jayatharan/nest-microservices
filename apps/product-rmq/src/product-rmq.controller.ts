import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import {
  CreateProductDto,
  PATTERN_CREATE_PRODUCT,
  PATTERN_GET_PRODUCTS,
} from '@app/shared';
import { ProductRmqService } from './product-rmq.service';

@Controller()
export class ProductRmqController {
  constructor(private readonly productRmqService: ProductRmqService) {}

  @MessagePattern(PATTERN_CREATE_PRODUCT)
  createProduct(dto: CreateProductDto) {
    return this.productRmqService.create(dto);
  }

  @MessagePattern(PATTERN_GET_PRODUCTS)
  getProducts() {
    return this.productRmqService.findAll();
  }
}
