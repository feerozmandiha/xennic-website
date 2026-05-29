import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsArray, IsEnum, IsObject } from 'class-validator';

export class CreateArticleDto {
  @ApiProperty({ description: 'آدرس یکتا و سئو فرندلی مقاله', example: 'voltage-drop-calculation' })
  @IsString()
  @IsNotEmpty()
  slug: string;

  @ApiProperty({ description: 'عنوان اصلی مقاله', example: 'محاسبه افت ولتاژ در کابل‌ها' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'محتوای متنی مقاله به فرمت کامل Markdown', example: '# راهنمای افت ولتاژ \n محتوای متنی...' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiPropertyOptional({ description: 'خلاصه کوتاه برای نمایش در لیست مقالات', example: 'آموزش گام به گام محاسبه افت ولتاژ...' })
  @IsString()
  @IsOptional()
  excerpt?: string;

  @ApiPropertyOptional({
    description: 'ابزارها و فرمول‌های محاسباتی مرتبط با این مقاله',
    example: ['voltage-drop-calculator', 'cable-sizing'],
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  relatedCalculations?: string[];

  @ApiPropertyOptional({ description: 'نوع محتوا', enum: ['standard', 'tutorial', 'article'], default: 'article' })
  @IsEnum(['standard', 'tutorial', 'article'])
  @IsOptional()
  type?: 'standard' | 'tutorial' | 'article';

  @ApiPropertyOptional({
    description: 'تنظیمات سئو مقاله',
    example: { title: 'آموزش محاسبه افت ولتاژ', description: 'متد کابل‌کشی', keywords: ['کابل', 'برق'] },
  })
  @IsObject()
  @IsOptional()
  seo?: {
    title: string;
    description: string;
    keywords: string[];
  };

  @ApiPropertyOptional({ description: 'شناسه استاندارد مرتبط', example: 'a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d' })
  @IsString()
  @IsOptional()
  standardId?: string;
}
