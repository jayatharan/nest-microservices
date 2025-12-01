import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ProductNatsModule } from './product-nats.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductNatsModule,
    {
      transport: Transport.NATS,
      options: {
        servers: [process.env.NATS_URL ?? 'nats://localhost:4222'],
      },
    },
  );

  await app.listen();
  console.log(`NATS microservice connected to ${process.env.NATS_URL ?? 'nats://localhost:4222'}`);
}

bootstrap();
