import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ProductRmqModule } from './product-rmq.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductRmqModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RMQ_URL ?? 'amqp://localhost:5672'],
        queue: process.env.RMQ_QUEUE ?? 'products_queue',
        queueOptions: {
          durable: false,
        },
      },
    },
  );

  await app.listen();
  console.log(
    `RMQ microservice listening on queue ${process.env.RMQ_QUEUE ?? 'products_queue'}`,
  );
}

bootstrap();
