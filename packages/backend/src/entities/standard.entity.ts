import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Article } from './article.entity';

@Entity('standards')
export class Standard {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  code: string; // مانند IEC 60364 یا IEC 61439

  @Column()
  title: string;

  @Column('text', { nullable: true })
  description: string;

  @Column({ default: 'IEC' })
  organization: string; // IEC, IEEE, NFPA, BSI

  @OneToMany(() => Article, (article) => article.standard)
  articles: Article[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
