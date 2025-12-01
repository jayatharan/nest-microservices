import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import {
  CreateProductDto,
  PATTERN_CREATE_PRODUCT,
  PATTERN_GET_PRODUCTS,
} from '@app/shared';
import { ProductMqttService } from './product-mqtt.service';

@Controller()
export class ProductMqttController {
  constructor(private readonly productMqttService: ProductMqttService) {}

  @MessagePattern(PATTERN_CREATE_PRODUCT)
  createProduct(dto: CreateProductDto) {
    return this.productMqttService.create(dto);
  }

  @MessagePattern(PATTERN_GET_PRODUCTS)
  getProducts() {
    return this.productMqttService.findAll();
  }
}
