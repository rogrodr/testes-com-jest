import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExerciciosService } from './exercicios/exercicios.service';
import { Exercicios2Service } from './exercicios2/exercicios2.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, ExerciciosService, Exercicios2Service],
})
export class AppModule {}
