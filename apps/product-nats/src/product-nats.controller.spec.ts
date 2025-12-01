import { ProductStoreService } from '@app/shared';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductNatsController } from './product-nats.controller';
import { ProductNatsService } from './product-nats.service';

describe('ProductNatsController', () => {
  let productNatsController: ProductNatsController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProductNatsController],
      providers: [ProductNatsService, ProductStoreService],
    }).compile();

    productNatsController = app.get<ProductNatsController>(ProductNatsController);
  });

  it('should be defined', () => {
    expect(productNatsController).toBeDefined();
  });
});
