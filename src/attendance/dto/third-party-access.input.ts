import { Field, ID, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID } from 'class-validator';

@InputType()
export class ThirdPartyAccessInput {
  @Field(() => ID)
  @IsUUID()
  @IsNotEmpty()
  worker_id: string;
}
