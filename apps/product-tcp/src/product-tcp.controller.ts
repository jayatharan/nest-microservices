import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import {
  CreateProductDto,
  PATTERN_CREATE_PRODUCT,
  PATTERN_GET_PRODUCTS,
} from '@app/shared';
import { ProductTcpService } from './product-tcp.service';

@Controller()
export class ProductTcpController {
  constructor(private readonly productTcpService: ProductTcpService) {}

  @MessagePattern(PATTERN_CREATE_PRODUCT)
  createProduct(dto: CreateProductDto) {
    return this.productTcpService.create(dto);
  }

  @MessagePattern(PATTERN_GET_PRODUCTS)
  getProducts() {
    return this.productTcpService.findAll();
  }
}
