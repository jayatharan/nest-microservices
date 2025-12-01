import { Module } from '@nestjs/common';
import { SharedModule } from '@app/shared';
import { ProductGrpcController } from './product-grpc.controller';
import { ProductGrpcService } from './product-grpc.service';

@Module({
  imports: [SharedModule],
  controllers: [ProductGrpcController],
  providers: [ProductGrpcService],
})
export class ProductGrpcModule {}
