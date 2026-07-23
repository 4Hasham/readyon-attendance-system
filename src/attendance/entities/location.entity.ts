import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Manager } from './manager.entity';
import { Job } from './job.entity';

@ObjectType()
@Entity({ name: 'locations' })
export class Location {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  location_id: string;

  @Field()
  @Column({ type: 'varchar', length: 255 })
  location_name: string;

  @Field()
  @Column({ type: 'varchar', length: 500 })
  location_address: string;

  @Field(() => Manager)
  @ManyToOne(() => Manager, (manager) => manager.locations, { eager: true, onDelete: 'CASCADE' })
  manager: Manager;

  @Field(() => [Job], { nullable: true })
  @OneToMany(() => Job, (job) => job.location)
  jobs: Job[];
}
