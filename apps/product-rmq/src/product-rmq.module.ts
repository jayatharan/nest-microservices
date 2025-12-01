import { Module } from '@nestjs/common';
import { SharedModule } from '@app/shared';
import { ProductRmqController } from './product-rmq.controller';
import { ProductRmqService } from './product-rmq.service';

@Module({
  imports: [SharedModule],
  controllers: [ProductRmqController],
  providers: [ProductRmqService],
})
export class ProductRmqModule {}
