import { Module } from '@nestjs/common';
import { SharedModule } from '@app/shared';
import { ProductTcpController } from './product-tcp.controller';
import { ProductTcpService } from './product-tcp.service';

@Module({
  imports: [SharedModule],
  controllers: [ProductTcpController],
  providers: [ProductTcpService],
})
export class ProductTcpModule {}
