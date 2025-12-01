import { ProductStoreService } from '@app/shared';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductKafkaController } from './product-kafka.controller';
import { ProductKafkaService } from './product-kafka.service';

describe('ProductKafkaController', () => {
  let productKafkaController: ProductKafkaController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProductKafkaController],
      providers: [ProductKafkaService, ProductStoreService],
    }).compile();

    productKafkaController = app.get<ProductKafkaController>(ProductKafkaController);
  });

  it('should be defined', () => {
    expect(productKafkaController).toBeDefined();
  });
});
