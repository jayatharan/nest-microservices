import { Module } from '@nestjs/common';
import { SharedModule } from '@app/shared';
import { ProductKafkaController } from './product-kafka.controller';
import { ProductKafkaService } from './product-kafka.service';

@Module({
  imports: [SharedModule],
  controllers: [ProductKafkaController],
  providers: [ProductKafkaService],
})
export class ProductKafkaModule {}
