import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ProductTcpModule } from './product-tcp.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductTcpModule,
    {
      transport: Transport.TCP,
      options: {
        host: '0.0.0.0',
        port: Number(process.env.TCP_PORT ?? 4001),
      },
    },
  );

  await app.listen();
  console.log(`TCP microservice listening on ${process.env.TCP_PORT ?? 4001}`);
}

bootstrap();
