import { join } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ProductGrpcModule } from './product-grpc.module';

async function bootstrap() {
  const protoPath = join(process.cwd(), 'apps/product-grpc/src/product.proto');
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductGrpcModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'products',
        protoPath,
        url: process.env.GRPC_URL ?? '0.0.0.0:50051',
      },
    },
  );

  await app.listen();
  console.log(
    `gRPC microservice listening on ${process.env.GRPC_URL ?? '0.0.0.0:50051'}`,
  );
}

bootstrap();
