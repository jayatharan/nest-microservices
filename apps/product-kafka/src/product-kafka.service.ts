import { Injectable } from '@nestjs/common';
import { CreateProductDto, ProductStoreService } from '@app/shared';

@Injectable()
export class ProductKafkaService {
  constructor(private readonly store: ProductStoreService) {}

  create(dto: CreateProductDto) {
    return this.store.create(dto);
  }

  findAll() {
    return this.store.findAll();
  }
}
