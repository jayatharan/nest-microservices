import { ProductStoreService } from '@app/shared';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductMqttController } from './product-mqtt.controller';
import { ProductMqttService } from './product-mqtt.service';

describe('ProductMqttController', () => {
  let productMqttController: ProductMqttController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProductMqttController],
      providers: [ProductMqttService, ProductStoreService],
    }).compile();

    productMqttController = app.get<ProductMqttController>(ProductMqttController);
  });

  it('should be defined', () => {
    expect(productMqttController).toBeDefined();
  });
});
