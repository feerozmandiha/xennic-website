import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('calculation_history')
export class CalculationHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  userId: string; // null برای کاربران مهمان

  @Column()
  toolName: string;

  @Column({ type: 'jsonb' })
  inputs: any;

  @Column({ type: 'jsonb' })
  result: any;

  @Column({ type: 'text' })
  formulaUsed: string; // LaTeX format

  @Column()
  standardReference: string;

  @CreateDateColumn()
  createdAt: Date;
}
