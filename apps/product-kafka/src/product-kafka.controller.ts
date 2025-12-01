import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  CreateProductDto,
  PATTERN_CREATE_PRODUCT,
  PATTERN_GET_PRODUCTS,
} from '@app/shared';
import { ProductKafkaService } from './product-kafka.service';

@Controller()
export class ProductKafkaController {
  constructor(private readonly productKafkaService: ProductKafkaService) {}

  @MessagePattern(PATTERN_CREATE_PRODUCT)
  createProduct(@Payload() dto: CreateProductDto) {
    return this.productKafkaService.create(dto);
  }

  @MessagePattern(PATTERN_GET_PRODUCTS)
  getProducts() {
    return this.productKafkaService.findAll();
  }
}
