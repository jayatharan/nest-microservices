import { Module } from '@nestjs/common';
import { SharedModule } from '@app/shared';
import { ProductNatsController } from './product-nats.controller';
import { ProductNatsService } from './product-nats.service';

@Module({
  imports: [SharedModule],
  controllers: [ProductNatsController],
  providers: [ProductNatsService],
})
export class ProductNatsModule {}
