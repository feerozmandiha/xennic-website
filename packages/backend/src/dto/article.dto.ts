import { IsString, IsNotEmpty, IsOptional, IsArray, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateArticleDto {
  @ApiProperty() @IsString() @IsNotEmpty() title: string;
  @ApiProperty() @IsString() @IsNotEmpty() slug: string;
  @ApiProperty() @IsString() @IsNotEmpty() content: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() excerpt?: string;
  @ApiProperty({ enum: ['standard', 'tutorial', 'article'] }) 
  @IsEnum(['standard', 'tutorial', 'article']) type: 'standard' | 'tutorial' | 'article';
}

export class UpdateArticleDto extends CreateArticleDto {}
