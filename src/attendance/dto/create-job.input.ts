import { Field, ID, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';

@InputType()
export class CreateJobInput {
  @Field(() => ID)
  @IsUUID()
  @IsNotEmpty()
  location_id: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  job_location_id: string;
}
