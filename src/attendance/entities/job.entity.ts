import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Worker } from './worker.entity';
import { Location } from './location.entity';
import { AttendanceRequest } from './attendance-request.entity';

@ObjectType()
@Entity({ name: 'jobs' })
export class Job {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  job_id: string;

  @Field()
  @Column({ type: 'varchar', length: 255 })
  job_location_id: string;

  @Field(() => [Worker], { nullable: true })
  @ManyToMany(() => Worker, (worker) => worker.jobs)
  workers: Worker[];

  @Field(() => Location)
  @ManyToOne(() => Location, (location) => location.jobs, { eager: true, onDelete: 'CASCADE' })
  location: Location;

  @Field(() => [AttendanceRequest], { nullable: true })
  @OneToMany(() => AttendanceRequest, (attendance) => attendance.job)
  attendanceRequests: AttendanceRequest[];
}
