import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { Standard } from './standard.entity';

@Entity('articles')
export class Article {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  slug: string;

  @Column()
  title: string;

  @Column('text')
  content: string; // ذخیره به صورت فرمت کامل Markdown

  @Column({ nullable: true })
  excerpt: string; // چکیده مقاله جهت نمایش در کارت‌های فرانت‌اند

  @Column({ type: 'jsonb', nullable: true })
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };

  @Column({ type: 'jsonb', default: [] })
  relatedCalculations: string[]; // آیدی‌ها یا Slugهای موتور محاسباتی (فاز ۲) برای لینک‌دهی

  @Column({ default: 'article' })
  type: 'standard' | 'tutorial' | 'article';

  @ManyToOne(() => Standard, (standard) => standard.articles, { nullable: true, onDelete: 'SET NULL' })
  standard: Standard;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
