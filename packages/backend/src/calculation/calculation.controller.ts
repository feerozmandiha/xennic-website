import { Controller, Post, Body, Get, Req, UseGuards } from '@nestjs/common';
import { CalculationService } from './calculation.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Engineering Calculations')
@Controller('calculation')
export class CalculationController {
  constructor(private readonly calcService: CalculationService) {}

  @Post('voltage-drop')
  @ApiOperation({ summary: 'محاسبه افت ولتاژ بر اساس استاندارد IEC 60364' })
  async getVoltageDrop(@Body() dto: any, @Req() req: any) {
    return this.calcService.calculateVoltageDrop(dto, req.user?.id);
  }

  @Post('short-circuit')
  @ApiOperation({ summary: 'محاسبه جریان اتصال کوتاه (روش MVA)' })
  async getShortCircuit(@Body() dto: any, @Req() req: any) {
    return this.calcService.calculateShortCircuit(dto, req.user?.id);
  }

  @Post('power-ac')
  @ApiOperation({ summary: 'محاسبه توان در سیستم‌های AC' })
  async calculatePower(@Body() dto: any) {
    // منطق مشابه در سرویس پیاده‌سازی شده
  }

  @Get('history')
  @ApiOperation({ summary: 'دریافت تاریخچه محاسبات کاربر' })
  async getHistory(@Req() req: any) {
    // بازیابی از دیتابیس بر اساس req.user.id
  }
}
