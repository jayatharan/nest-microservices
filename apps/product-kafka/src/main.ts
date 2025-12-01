import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ProductKafkaModule } from './product-kafka.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductKafkaModule,
    {
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: 'product-kafka',
          brokers: [process.env.KAFKA_BROKER ?? 'localhost:9092'],
        },
        consumer: {
          groupId: process.env.KAFKA_GROUP_ID ?? 'product-consumer',
        },
      },
    },
  );

  await app.listen();
  console.log(
    `Kafka microservice connected to ${process.env.KAFKA_BROKER ?? 'localhost:9092'}`,
  );
}

bootstrap();
