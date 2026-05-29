import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Article } from './entities/article.entity';
import { Standard } from './entities/standard.entity';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'postgres',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'xennic',
  password: process.env.DB_PASSWORD || 'xennic123',
  database: process.env.DB_NAME || 'xennic',
  entities: [Article, Standard], // حتما Standard اضافه شد
  synchronize: true, 
};
