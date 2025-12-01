import { Injectable } from '@nestjs/common';
import { CreateProductDto, Product } from './product.dto';

@Injectable()
export class ProductStoreService {
  private products: Product[] = [];
  private nextId = 1;

  create(dto: CreateProductDto): Product {
    const product: Product = { id: this.nextId++, ...dto };
    this.products.push(product);
    return product;
  }

  findAll(): Product[] {
    return this.products;
  }
}
