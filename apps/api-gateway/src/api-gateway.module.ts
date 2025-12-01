import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'node:path';
import { ApiGatewayController } from './api-gateway.controller';
import { ApiGatewayService } from './api-gateway.service';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'TCP_CLIENT',
        transport: Transport.TCP,
        options: {
          host: process.env.TCP_HOST ?? '127.0.0.1',
          port: Number(process.env.TCP_PORT ?? 4001),
        },
      },
      {
        name: 'REDIS_CLIENT',
        transport: Transport.REDIS,
        options: {
          url: process.env.REDIS_URL ?? 'redis://localhost:6379',
        },
      },
      {
        name: 'RMQ_CLIENT',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RMQ_URL ?? 'amqp://localhost:5672'],
          queue: process.env.RMQ_QUEUE ?? 'products_queue',
          queueOptions: { durable: false },
        },
      },
      {
        name: 'NATS_CLIENT',
        transport: Transport.NATS,
        options: {
          servers: [process.env.NATS_URL ?? 'nats://localhost:4222'],
        },
      },
      {
        name: 'MQTT_CLIENT',
        transport: Transport.MQTT,
        options: {
          url: process.env.MQTT_URL ?? 'mqtt://localhost:1883',
        },
      },
      {
        name: 'KAFKA_CLIENT',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'api-gateway',
            brokers: [process.env.KAFKA_BROKER ?? 'localhost:9092'],
          },
          consumer: {
            groupId: process.env.KAFKA_GROUP_ID ?? 'api-gateway-consumer',
          },
        },
      },
      {
        name: 'GRPC_CLIENT',
        transport: Transport.GRPC,
        options: {
          package: 'products',
          protoPath: join(process.cwd(), 'apps/product-grpc/src/product.proto'),
          url: process.env.GRPC_URL ?? 'localhost:50051',
        },
      },
    ]),
  ],
  controllers: [ApiGatewayController],
  providers: [ApiGatewayService],
})
export class ApiGatewayModule {}
