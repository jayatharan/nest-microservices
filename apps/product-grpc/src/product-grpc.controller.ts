import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateProductDto } from '@app/shared';
import { ProductGrpcService } from './product-grpc.service';

interface GrpcCreateProductRequest extends CreateProductDto {}
interface GrpcEmpty {}

@Controller()
export class ProductGrpcController {
  constructor(private readonly productGrpcService: ProductGrpcService) {}

  @GrpcMethod('ProductService', 'CreateProduct')
  createProduct(data: GrpcCreateProductRequest) {
    return this.productGrpcService.create(data);
  }

  @GrpcMethod('ProductService', 'ListProducts')
  listProducts(_: GrpcEmpty) {
    return { items: this.productGrpcService.findAll() };
  }
}
