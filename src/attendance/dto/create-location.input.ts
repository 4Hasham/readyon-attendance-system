import { Field, ID, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, IsUUID } from 'class-validator';

@InputType()
export class CreateLocationInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  location_name: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  location_address: string;

  @Field(() => ID)
  @IsUUID()
  @IsNotEmpty()
  manager_id: string;
}
