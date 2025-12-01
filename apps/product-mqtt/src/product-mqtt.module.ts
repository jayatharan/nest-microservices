import { Module } from '@nestjs/common';
import { SharedModule } from '@app/shared';
import { ProductMqttController } from './product-mqtt.controller';
import { ProductMqttService } from './product-mqtt.service';

@Module({
  imports: [SharedModule],
  controllers: [ProductMqttController],
  providers: [ProductMqttService],
})
export class ProductMqttModule {}
