import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { typeOrmConfig } from './typeorm.config';
import { HealthController } from './health/health.controller';
import { ArticlesModule } from './modules/articles.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(typeOrmConfig),
    ArticlesModule, // تمام کنترلرها و سرویس‌های مقالات از اینجا مدیریت می‌شوند
  ],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
