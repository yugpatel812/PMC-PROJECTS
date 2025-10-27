import { IsNotEmpty, IsDateString, IsNumber, Min, IsUUID, IsOptional, ValidateIf } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTimesheetDto {
  @IsNotEmpty()
  @IsDateString()
  date: string;

  @IsNotEmpty()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.5)
  @Type(() => Number) 
  hours: number;
}

export class TimesheetFilterDto {
    @IsOptional()
    @ValidateIf(o => o.internId !== undefined)
    @IsUUID('4')
    internId?: string;
  
    @IsOptional()
    @ValidateIf(o => o.date !== undefined)
    @IsDateString()
    date?: string;
}