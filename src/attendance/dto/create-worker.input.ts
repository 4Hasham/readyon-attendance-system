import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateWorkerInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  worker_name!: string;
}
