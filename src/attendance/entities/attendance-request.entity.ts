import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Worker } from './worker.entity';
import { Job } from './job.entity';

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  OFF = 'OFF',
}

registerEnumType(AttendanceStatus, { name: 'AttendanceStatus' });

@ObjectType()
@Entity({ name: 'attendance_requests' })
export class AttendanceRequest {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  request_id: string;

  @Field(() => Worker)
  @ManyToOne(() => Worker, (worker) => worker.attendanceRequests, { eager: true, onDelete: 'CASCADE' })
  worker: Worker;

  @Field(() => Job)
  @ManyToOne(() => Job, (job) => job.attendanceRequests, { eager: true, onDelete: 'CASCADE' })
  job: Job;

  @Field()
  @Column({ type: 'date' })
  date: string;

  @Field(() => AttendanceStatus)
  @Column({ type: 'enum', enum: AttendanceStatus, default: AttendanceStatus.OFF })
  status: AttendanceStatus;
}
