import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarModule } from './car/car.module';
import { CarEntity } from './car/entities/car.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ".env",
      isGlobal: true
    }),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.PG_HOST,
      port: Number(process.env.PG_PORT),
      password: String(process.env.PG_PASS),
      username: process.env.PG_USER,
      database: process.env.PG_DB,
      synchronize: true,
      autoLoadEntities: true,
      entities: [CarEntity]
    }),
    CarModule
  ],
})
export class AppModule {}
