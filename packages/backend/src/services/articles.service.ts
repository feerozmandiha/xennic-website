import { Injectable, NotFoundException, ConflictException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from '../entities/article.entity';
import { Standard } from '../entities/standard.entity';
import { CreateArticleDto } from '../dtos/create-article.dto'; // اصلاح مسیر به dtos
import { UpdateArticleDto } from '../dtos/update-article.dto'; // اصلاح مسیر به dtos

@Injectable()
export class ArticlesService implements OnModuleInit {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
    @InjectRepository(Standard)
    private readonly standardRepository: Repository<Standard>,
  ) {}

  async onModuleInit() {
    console.log('[ArticlesService] Checking and Seeding initial articles and standards...');
    
    // ۱. ایجاد استانداردهای پایه
    let iec61439 = await this.standardRepository.findOne({ where: { code: 'IEC 61439' } });
    if (!iec61439) {
      iec61439 = this.standardRepository.create({
        code: 'IEC 61439',
        title: 'Low-voltage switchgear and controlgear assemblies',
        organization: 'IEC'
      });
      await this.standardRepository.save(iec61439);
    }

    let iec60364 = await this.standardRepository.findOne({ where: { code: 'IEC 60364' } });
    if (!iec60364) {
      iec60364 = this.standardRepository.create({
        code: 'IEC 60364',
        title: 'Low-voltage electrical installations',
        organization: 'IEC'
      });
      await this.standardRepository.save(iec60364);
    }

    // ۲. ایجاد مقالات نمونه (فقط اگر وجود نداشته باشند)
    const seedArticles = [
      {
        slug: 'intro-to-electrical-engineering',
        title: 'مقدمه‌ای بر مهندسی برق',
        excerpt: 'بررسی اصول اولیه مهندسی برق و قوانین بنیادی مدار.',
        content: '# مقدمه‌ای بر مهندسی برق \n محتوای آموزشی...',
        type: 'tutorial' as const,
        relatedCalculations: ['ohm-law-calculator']
      },
      {
        slug: 'iec-standards-panels',
        title: 'استانداردهای IEC در طراحی تابلو برق',
        excerpt: 'مرور جامع بر استاندارد IEC 61439.',
        content: '# استانداردهای IEC \n محتوای استاندارد...',
        type: 'standard' as const,
        standard: iec61439,
        relatedCalculations: ['busbar-sizing']
      }
    ];

    for (const artData of seedArticles) {
      const exists = await this.articleRepository.findOne({ where: { slug: artData.slug } });
      if (!exists) {
        const art = this.articleRepository.create(artData);
        await this.articleRepository.save(art);
      }
    }

    console.log('[ArticlesService] Seeding completed.');
  }

  async findAll(page: number = 1, limit: number = 10, type?: string, standardCode?: string) {
    const query = this.articleRepository.createQueryBuilder('article')
      .leftJoinAndSelect('article.standard', 'standard');

    if (type) query.andWhere('article.type = :type', { type });
    if (standardCode) query.andWhere('standard.code = :standardCode', { standardCode });

    const [items, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('article.createdAt', 'DESC')
      .getManyAndCount();

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findBySlug(slug: string): Promise<Article> {
    const article = await this.articleRepository.findOne({ where: { slug }, relations: ['standard'] });
    if (!article) throw new NotFoundException(`Article ${slug} not found`);
    return article;
  }

  async create(dto: CreateArticleDto): Promise<Article> {
    const article = this.articleRepository.create(dto);
    return this.articleRepository.save(article);
  }

  async update(id: string, dto: UpdateArticleDto): Promise<Article> {
    const article = await this.articleRepository.findOne({ where: { id } });
    if (!article) {
      throw new NotFoundException('مقاله مورد نظر یافت نشد.');
    }

    // اگر slug ارسال شده، یکتا بودنش را چک کن
    if (dto.slug && dto.slug !== article.slug) {
      const existing = await this.articleRepository.findOne({ where: { slug: dto.slug } });
      if (existing) {
        throw new ConflictException('این آدرس (slug) توسط مقاله دیگری رزرو شده است.');
      }
    }

    Object.assign(article, dto);

    // اگر استاندارد جدید ارسال شده
    if (dto.standardId) {
      const standard = await this.standardRepository.findOne({ where: { id: dto.standardId } });
      if (!standard) {
        throw new NotFoundException('استاندارد ارسالی یافت نشد.');
      }
      article.standard = standard;
    }

    return this.articleRepository.save(article);
  }


  async remove(id: string): Promise<void> {
    await this.articleRepository.delete(id);
  }
}
