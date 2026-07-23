import { Field, ID, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID } from 'class-validator';

@InputType()
export class ApproveAttendanceInput {
  @Field(() => ID)
  @IsUUID()
  @IsNotEmpty()
  request_id: string;

  @Field(() => ID)
  @IsUUID()
  @IsNotEmpty()
  manager_id: string;
}
