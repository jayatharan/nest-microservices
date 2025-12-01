import { ProductStoreService } from '@app/shared';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductRedisController } from './product-redis.controller';
import { ProductRedisService } from './product-redis.service';

describe('ProductRedisController', () => {
  let productRedisController: ProductRedisController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProductRedisController],
      providers: [ProductRedisService, ProductStoreService],
    }).compile();

    productRedisController = app.get<ProductRedisController>(ProductRedisController);
  });

  it('should be defined', () => {
    expect(productRedisController).toBeDefined();
  });
});
