import { Test, TestingModule } from '@nestjs/testing';
import { ApiGatewayController } from './api-gateway.controller';
import { ApiGatewayService } from './api-gateway.service';

describe('ApiGatewayController', () => {
  let apiGatewayController: ApiGatewayController;

  beforeEach(async () => {
    const mockService = {
      createViaTcp: jest.fn(),
      getViaTcp: jest.fn(),
      createViaRedis: jest.fn(),
      getViaRedis: jest.fn(),
      createViaRmq: jest.fn(),
      getViaRmq: jest.fn(),
      createViaNats: jest.fn(),
      getViaNats: jest.fn(),
      createViaMqtt: jest.fn(),
      getViaMqtt: jest.fn(),
      createViaKafka: jest.fn(),
      getViaKafka: jest.fn(),
      createViaGrpc: jest.fn(),
      getViaGrpc: jest.fn(),
    };

    const app: TestingModule = await Test.createTestingModule({
      controllers: [ApiGatewayController],
      providers: [{ provide: ApiGatewayService, useValue: mockService }],
    }).compile();

    apiGatewayController = app.get<ApiGatewayController>(ApiGatewayController);
  });

  it('should be defined', () => {
    expect(apiGatewayController).toBeDefined();
  });
});
