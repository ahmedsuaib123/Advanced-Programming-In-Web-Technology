import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CatModule } from './cat/cat.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forRoot({
      type:'postgres',
      host:'localhost',
      port:5432,
      username:'postgres',
      password:'1234',
      database:'Cat',
      autoLoadEntities:true,
      synchronize:true,
    }
  ),CatModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
