import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ProductMqttModule } from './product-mqtt.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductMqttModule,
    {
      transport: Transport.MQTT,
      options: {
        url: process.env.MQTT_URL ?? 'mqtt://localhost:1883',
      },
    },
  );

  await app.listen();
  console.log(`MQTT microservice connected to ${process.env.MQTT_URL ?? 'mqtt://localhost:1883'}`);
}

bootstrap();
