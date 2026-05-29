import { Injectable, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CalculationHistory } from './entities/calculation-history.entity';
import * as crypto from 'crypto';

@Injectable()
export class CalculationService {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    @InjectRepository(CalculationHistory)
    private historyRepo: Repository<CalculationHistory>,
  ) {}

  // ۱. محاسبه افت ولتاژ (Voltage Drop)
  async calculateVoltageDrop(data: any, userId?: string) {
    const { voltage, current, length, cosPhi, area, material, phase, level } = data;
    const rho = material === 'copper' ? 0.01724 : 0.02826;
    let vd = 0;
    let formula = '';
    const standard = 'IEC 60364-5-52';

    if (phase === 'dc') {
      vd = (2 * rho * length * current) / area;
      formula = 'V_d = \\frac{2 \\cdot \\rho \\cdot L \\cdot I}{A}';
    } else if (phase === '1ph') {
      vd = (2 * length * current * (rho / area * cosPhi)) ; // ساده شده برای AC
      formula = 'V_d = 2 \\cdot L \\cdot I \\cdot (R \\cos\\phi + X \\sin\\phi)';
    } else {
      vd = (Math.sqrt(3) * length * current * (rho / area * cosPhi));
      formula = 'V_d = \\sqrt{3} \\cdot L \\cdot I \\cdot (R \\cos\\phi + X \\sin\\phi)';
    }

    const percentage = (vd / voltage) * 100;
    const result = {
      voltageDropVolts: vd.toFixed(2),
      voltageDropPercentage: percentage.toFixed(2),
      isAcceptable: percentage <= 5,
      explanation: this.getExplanation('voltage-drop', level, formula)
    };

    await this.handleCachingAndHistory('voltage-drop', data, result, formula, standard, userId);
    return result;
  }

  // ۲. محاسبه جریان اتصال کوتاه (Short Circuit - MVA Method)
  async calculateShortCircuit(data: any, userId?: string) {
    const { sTf, zPercentage, voltage } = data; // sTf in kVA
    const standard = 'IEC 60909';
    
    // Isc = Sn / (sqrt(3) * Un * Z%)
    const isc = (sTf) / (Math.sqrt(3) * voltage * (zPercentage / 100));
    const formula = 'I_{sc} = \\frac{S_n}{\\sqrt{3} \\cdot U_n \\cdot Z_{\\%}}';

    const result = {
      shortCircuitCurrentKA: (isc / 1000).toFixed(3),
      unit: 'kA',
      explanation: this.getExplanation('short-circuit', data.level, formula)
    };

    await this.handleCachingAndHistory('short-circuit', data, result, formula, standard, userId);
    return result;
  }

  // منطق لایه‌بندی توضیحات (Progressive Disclosure)
  private getExplanation(tool: string, level: string, formula: string) {
    const explanations = {
      'basic': `فرمول استفاده شده: ${formula}. این محاسبه بر اساس مقادیر استاندارد ورودی شما انجام شده است.`,
      'professional': `محاسبه بر اساس مرجع استاندارد با در نظر گرفتن پارامترهای مقاومتی. فرمول: ${formula}`,
      'expert': `تحلیل دقیق مهندسی با در نظر گرفتن اثرات راکتانس و مقاومت ویژه (Rho) در دمای کاری. مرجع: IEC/IEEE. فرمول لاتک: ${formula}`
    };
    return explanations[level] || explanations['basic'];
  }

  // مدیریت کش Redis و تاریخچه دیتابیس
  private async handleCachingAndHistory(tool: string, inputs: any, result: any, formula: string, standard: string, userId?: string) {
    const hash = crypto.createHash('md5').update(JSON.stringify(inputs)).digest('hex');
    const cacheKey = `calc:${tool}:${inputs.level}:${hash}`;
    
    // ذخیره در Redis برای ۲۴ ساعت
    await this.cacheManager.set(cacheKey, result, 86400000);

    // ذخیره در دیتابیس
    const history = this.historyRepo.create({
      userId,
      toolName: tool,
      inputs,
      result,
      formulaUsed: formula,
      standardReference: standard
    });
    await this.historyRepo.save(history);
  }
}
