import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, HttpStatus, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery, ApiParam } from '@nestjs/swagger';
import { ArticlesService } from '../services/articles.service';
import { CreateArticleDto } from '../dtos/create-article.dto';
import { UpdateArticleDto } from '../dtos/update-article.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard'; // با توجه به زیرساخت فاز صفر مسیردهی شود
import { RolesGuard } from '../guards/roles.guard';     // با توجه به زیرساخت فاز صفر مسیردهی شود
import { Roles } from '../decorators/roles.decorator';   // دکوراتور نقش‌ها

@ApiTags('Articles & Standards (مدیریت مقالات و استانداردها)')
@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Get()
  @ApiOperation({ summary: 'دریافت لیست مقالات با امکان صفحه‌بندی و فیلتر بر اساس نوع محتوا یا کد استاندارد' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'شماره صفحه (شروع از ۱)', example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'تعداد آیتم در هر صفحه', example: 10 })
  @ApiQuery({ name: 'type', required: false, enum: ['standard', 'tutorial', 'article'], description: 'فیلتر بر اساس نوع محتوا' })
  @ApiQuery({ name: 'standardCode', required: false, type: String, description: 'فیلتر بر اساس کد استاندارد مرجع (مانند IEC 61439)' })
  @ApiResponse({ status: 200, description: 'لیست مقالات همراه با اطلاعات متا با موفقیت بازیابی شد.' })
  findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('type') type?: 'standard' | 'tutorial' | 'article',
    @Query('standardCode') standardCode?: string,
  ) {
    return this.articlesService.findAll(page, limit, type, standardCode);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'دریافت جزئیات کامل یک مقاله بر اساس آدرس یکتا (Slug)' })
  @ApiParam({ name: 'slug', required: true, description: 'اسلاگ مقاله مورد نظر', example: 'voltage-drop-calculation' })
  @ApiResponse({ status: 200, description: 'اطلاعات کامل مقاله شامل محتوای Markdown و استانداردهای مرتبط بازگشت داده شد.' })
  @ApiResponse({ status: 404, description: 'مقاله‌ای با اسلاگ ارسالی پیدا نشد.' })
  findOne(@Param('slug') slug: string) {
    return this.articlesService.findBySlug(slug);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'ایجاد مقاله جدید (فقط برای مدیران سیستم)' })
  @ApiResponse({ status: 201, description: 'مقاله با موفقیت ایجاد گردید.' })
  @ApiResponse({ status: 400, description: 'داده‌های ارسالی معتبر نیستند.' })
  @ApiResponse({ status: 401, description: 'عدم احراز هویت یا نبود توکن معتبر.' })
  @ApiResponse({ status: 403, description: 'عدم داشتن دسترسی ادمین.' })
  @ApiResponse({ status: 409, description: 'اسلاگ وارد شده تکراری است.' })
  create(@Body() createArticleDto: CreateArticleDto) {
    return this.articlesService.create(createArticleDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'ویرایش مقاله موجود بر اساس ID (فقط برای مدیران سیستم)' })
  @ApiParam({ name: 'id', required: true, description: 'شناسه منحصر به فرد (UUID) مقاله' })
  @ApiResponse({ status: 200, description: 'مقاله با موفقیت بروزرسانی شد.' })
  @ApiResponse({ status: 404, description: 'مقاله با شناسه مذکور پیدا نشد.' })
  @ApiResponse({ status: 401, description: 'احراز هویت ناموفق.' })
  @ApiResponse({ status: 403, description: 'عدم دسترسی کافی.' })
  update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto) {
    return this.articlesService.update(id, updateArticleDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'حذف کامل مقاله بر اساس ID (فقط برای مدیران سیستم)' })
  @ApiParam({ name: 'id', required: true, description: 'شناسه منحصر به فرد (UUID) مقاله جهت حذف' })
  @ApiResponse({ status: 24, description: 'مقاله با موفقیت حذف شد.' })
  @ApiResponse({ status: 404, description: 'مقاله مورد نظر یافت نشد.' })
  @ApiResponse({ status: 401, description: 'احراز هویت ناموفق.' })
  @ApiResponse({ status: 403, description: 'عدم دسترسی کافی.' })
  remove(@Param('id') id: string) {
    return this.articlesService.remove(id);
  }
}
