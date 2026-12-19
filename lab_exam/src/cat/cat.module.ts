import { Module } from '@nestjs/common';
import { CatService } from './cat.service.js';
import { CatController } from './cat.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cat } from './entities/cat.entity.js';


@Module({
  imports:[TypeOrmModule.forFeature([Cat])],
  controllers: [CatController],
  providers: [CatService],
})
export class CatModule {}
