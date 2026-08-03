import { Module } from '@nestjs/common';
import { StorageController } from './storage.controller';
import { StorageService } from './storage.service';
import { PinataService } from './pinata.service';

@Module({
  controllers: [StorageController],
  providers: [StorageService, PinataService],
  exports: [StorageService, PinataService],
})
export class StorageModule {}
