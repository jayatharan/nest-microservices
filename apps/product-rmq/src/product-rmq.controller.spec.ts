import { ProductStoreService } from '@app/shared';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductRmqController } from './product-rmq.controller';
import { ProductRmqService } from './product-rmq.service';

describe('ProductRmqController', () => {
  let productRmqController: ProductRmqController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProductRmqController],
      providers: [ProductRmqService, ProductStoreService],
    }).compile();

    productRmqController = app.get<ProductRmqController>(ProductRmqController);
  });

  it('should be defined', () => {
    expect(productRmqController).toBeDefined();
  });
});
