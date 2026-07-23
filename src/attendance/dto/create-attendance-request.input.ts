import { Field, ID, InputType } from '@nestjs/graphql';
import { IsDateString, IsEnum, IsNotEmpty, IsUUID } from 'class-validator';
import { AttendanceStatus } from '../entities/attendance-request.entity';

@InputType()
export class CreateAttendanceRequestInput {
  @Field(() => ID)
  @IsUUID()
  @IsNotEmpty()
  worker_id: string;

  @Field(() => ID)
  @IsUUID()
  @IsNotEmpty()
  job_id: string;

  @Field()
  @IsDateString()
  @IsNotEmpty()
  date: string;

  @Field(() => String, { nullable: true })
  @IsEnum(AttendanceStatus)
  @IsNotEmpty()
  status?: AttendanceStatus;
}
