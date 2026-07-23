import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Location } from './location.entity';

@ObjectType()
@Entity({ name: 'managers' })
export class Manager {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  manager_id: string;

  @Field()
  @Column({ type: 'varchar', length: 255 })
  manager_name: string;

  @Field(() => [Location], { nullable: true })
  @OneToMany(() => Location, (location) => location.manager)
  locations: Location[];
}
