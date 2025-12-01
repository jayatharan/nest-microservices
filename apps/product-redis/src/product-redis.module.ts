import { Module } from '@nestjs/common';
import { SharedModule } from '@app/shared';
import { ProductRedisController } from './product-redis.controller';
import { ProductRedisService } from './product-redis.service';

@Module({
  imports: [SharedModule],
  controllers: [ProductRedisController],
  providers: [ProductRedisService],
})
export class ProductRedisModule {}
