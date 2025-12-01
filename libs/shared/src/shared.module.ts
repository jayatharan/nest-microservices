import { Module } from '@nestjs/common';
import { ProductStoreService } from './product-store.service';
import { SharedService } from './shared.service';

@Module({
  providers: [SharedService, ProductStoreService],
  exports: [SharedService, ProductStoreService],
})
export class SharedModule {}
