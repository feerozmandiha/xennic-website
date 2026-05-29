import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Article } from '../entities/article.entity';
import { Standard } from '../entities/standard.entity';
import { ArticlesController } from '../controllers/articles.controller';
import { ArticlesService } from '../services/articles.service';

@Module({
  imports: [TypeOrmModule.forFeature([Article, Standard])],
  controllers: [ArticlesController],
  providers: [ArticlesService],
  exports: [ArticlesService],
})
export class ArticlesModule {}
