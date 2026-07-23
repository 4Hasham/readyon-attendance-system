import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateManagerInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  manager_name: string;
}
