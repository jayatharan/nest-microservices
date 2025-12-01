import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ProductRedisModule } from './product-redis.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductRedisModule,
    {
      transport: Transport.REDIS,
      options: {
        url: process.env.REDIS_URL ?? 'redis://localhost:6379',
      },
    },
  );

  await app.listen();
  console.log(`Redis microservice connected to ${process.env.REDIS_URL ?? 'redis://localhost:6379'}`);
}

bootstrap();
