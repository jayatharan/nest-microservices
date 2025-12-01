import { ProductStoreService } from '@app/shared';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductTcpController } from './product-tcp.controller';
import { ProductTcpService } from './product-tcp.service';

describe('ProductTcpController', () => {
  let productTcpController: ProductTcpController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProductTcpController],
      providers: [ProductTcpService, ProductStoreService],
    }).compile();

    productTcpController = app.get<ProductTcpController>(ProductTcpController);
  });

  it('should be defined', () => {
    expect(productTcpController).toBeDefined();
  });
});
