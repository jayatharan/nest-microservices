import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientGrpc, ClientProxy } from '@nestjs/microservices';
import {
  CreateProductDto,
  PATTERN_CREATE_PRODUCT,
  PATTERN_GET_PRODUCTS,
} from '@app/shared';
import { firstValueFrom } from 'rxjs';

interface GrpcProductService {
  createProduct(dto: CreateProductDto): any;
  listProducts(payload: Record<string, never>): any;
}

@Injectable()
export class ApiGatewayService implements OnModuleInit {
  private grpcService?: GrpcProductService;

  constructor(
    @Inject('TCP_CLIENT') private readonly tcpClient: ClientProxy,
    @Inject('REDIS_CLIENT') private readonly redisClient: ClientProxy,
    @Inject('RMQ_CLIENT') private readonly rmqClient: ClientProxy,
    @Inject('NATS_CLIENT') private readonly natsClient: ClientProxy,
    @Inject('MQTT_CLIENT') private readonly mqttClient: ClientProxy,
    @Inject('KAFKA_CLIENT') private readonly kafkaClient: ClientProxy,
    @Inject('GRPC_CLIENT') private readonly grpcClient: ClientGrpc,
  ) {}

  onModuleInit() {
    this.grpcService = this.grpcClient.getService<GrpcProductService>('ProductService');
  }

  private sendWithPattern(client: ClientProxy, pattern: string, payload: unknown) {
    return firstValueFrom(client.send(pattern, payload));
  }

  createViaTcp(dto: CreateProductDto) {
    return this.sendWithPattern(this.tcpClient, PATTERN_CREATE_PRODUCT, dto);
  }

  getViaTcp() {
    return this.sendWithPattern(this.tcpClient, PATTERN_GET_PRODUCTS, {});
  }

  createViaRedis(dto: CreateProductDto) {
    return this.sendWithPattern(this.redisClient, PATTERN_CREATE_PRODUCT, dto);
  }

  getViaRedis() {
    return this.sendWithPattern(this.redisClient, PATTERN_GET_PRODUCTS, {});
  }

  createViaRmq(dto: CreateProductDto) {
    return this.sendWithPattern(this.rmqClient, PATTERN_CREATE_PRODUCT, dto);
  }

  getViaRmq() {
    return this.sendWithPattern(this.rmqClient, PATTERN_GET_PRODUCTS, {});
  }

  createViaNats(dto: CreateProductDto) {
    return this.sendWithPattern(this.natsClient, PATTERN_CREATE_PRODUCT, dto);
  }

  getViaNats() {
    return this.sendWithPattern(this.natsClient, PATTERN_GET_PRODUCTS, {});
  }

  createViaMqtt(dto: CreateProductDto) {
    return this.sendWithPattern(this.mqttClient, PATTERN_CREATE_PRODUCT, dto);
  }

  getViaMqtt() {
    return this.sendWithPattern(this.mqttClient, PATTERN_GET_PRODUCTS, {});
  }

  createViaKafka(dto: CreateProductDto) {
    return this.sendWithPattern(this.kafkaClient, PATTERN_CREATE_PRODUCT, dto);
  }

  getViaKafka() {
    return this.sendWithPattern(this.kafkaClient, PATTERN_GET_PRODUCTS, {});
  }

  async createViaGrpc(dto: CreateProductDto) {
    return firstValueFrom(this.grpcService!.createProduct(dto));
  }

  async getViaGrpc() {
    const result = await firstValueFrom(this.grpcService!.listProducts({}));
    return result?.items ?? [];
  }
}
