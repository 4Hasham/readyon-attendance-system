import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Job } from './job.entity';
import { AttendanceRequest } from './attendance-request.entity';

@ObjectType()
@Entity({ name: 'workers' })
export class Worker {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  worker_id: string;

  @Field()
  @Column({ type: 'varchar', length: 255 })
  worker_name: string;

  @Field(() => [Job], { nullable: true })
  @ManyToMany(() => Job, (job) => job.workers, { cascade: true })
  @JoinTable({
    name: 'worker_jobs',
    joinColumn: { name: 'worker_id', referencedColumnName: 'worker_id' },
    inverseJoinColumn: { name: 'job_id', referencedColumnName: 'job_id' },
  })
  jobs: Job[];

  @Field(() => [AttendanceRequest], { nullable: true })
  @OneToMany(() => AttendanceRequest, (attendance) => attendance.worker)
  attendanceRequests: AttendanceRequest[];
}
