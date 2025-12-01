import { ProductStoreService } from '@app/shared';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductGrpcController } from './product-grpc.controller';
import { ProductGrpcService } from './product-grpc.service';

describe('ProductGrpcController', () => {
  let productGrpcController: ProductGrpcController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProductGrpcController],
      providers: [ProductGrpcService, ProductStoreService],
    }).compile();

    productGrpcController = app.get<ProductGrpcController>(ProductGrpcController);
  });

  it('should be defined', () => {
    expect(productGrpcController).toBeDefined();
  });
});
