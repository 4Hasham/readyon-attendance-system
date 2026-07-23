import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CreateWorkerInput } from '../dto/create-worker.input';
import { CreateManagerInput } from '../dto/create-manager.input';
import { CreateLocationInput } from '../dto/create-location.input';
import { CreateJobInput } from '../dto/create-job.input';
import { CreateAttendanceRequestInput } from '../dto/create-attendance-request.input';
import { ApproveAttendanceInput } from '../dto/approve-attendance.input';
import { ThirdPartyAccessInput } from '../dto/third-party-access.input';
import { AttendanceService } from '../service/attendance.service';
import { Worker } from '../entities/worker.entity';
import { Manager } from '../entities/manager.entity';
import { Location } from '../entities/location.entity';
import { Job } from '../entities/job.entity';
import { AttendanceRequest } from '../entities/attendance-request.entity';

@Resolver()
export class AttendanceResolver {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Query(() => [Worker], { name: 'workers' })
  getWorkers(): Promise<Worker[]> {
    return this.attendanceService.getWorkers();
  }

  @Query(() => [Manager], { name: 'managers' })
  getManagers(): Promise<Manager[]> {
    return this.attendanceService.getManagers();
  }

  @Query(() => [Location], { name: 'locations' })
  getLocations(): Promise<Location[]> {
    return this.attendanceService.getLocations();
  }

  @Query(() => [Job], { name: 'jobs' })
  getJobs(): Promise<Job[]> {
    return this.attendanceService.getJobs();
  }

  @Query(() => [AttendanceRequest], { name: 'attendanceRequests' })
  getAttendanceRequests(): Promise<AttendanceRequest[]> {
    return this.attendanceService.getAttendanceRequests();
  }

  @Query(() => [AttendanceRequest], { name: 'attendanceStatusByWorker' })
  getAttendanceStatusByWorker(@Args('workerId', { type: () => ID }) workerId: string): Promise<AttendanceRequest[]> {
    return this.attendanceService.getAttendanceStatusByWorker(workerId);
  }

  @Query(() => [AttendanceRequest], { name: 'thirdPartyAttendanceStatus' })
  thirdPartyAttendanceStatus(@Args('input') input: ThirdPartyAccessInput): Promise<AttendanceRequest[]> {
    return this.attendanceService.getAttendanceStatusByWorker(input.worker_id);
  }

  @Mutation(() => Worker, { name: 'createWorker' })
  createWorker(@Args('input') input: CreateWorkerInput): Promise<Worker> {
    return this.attendanceService.createWorker(input);
  }

  @Mutation(() => Manager, { name: 'createManager' })
  createManager(@Args('input') input: CreateManagerInput): Promise<Manager> {
    return this.attendanceService.createManager(input);
  }

  @Mutation(() => Location, { name: 'createLocation' })
  createLocation(@Args('input') input: CreateLocationInput): Promise<Location> {
    return this.attendanceService.createLocation(input);
  }

  @Mutation(() => Job, { name: 'createJob' })
  createJob(@Args('input') input: CreateJobInput): Promise<Job> {
    return this.attendanceService.createJob(input);
  }

  @Mutation(() => AttendanceRequest, { name: 'createAttendanceRequest' })
  createAttendanceRequest(@Args('input') input: CreateAttendanceRequestInput): Promise<AttendanceRequest> {
    return this.attendanceService.createAttendanceRequest(input);
  }

  @Mutation(() => AttendanceRequest, { name: 'approveAttendance' })
  approveAttendance(@Args('input') input: ApproveAttendanceInput): Promise<AttendanceRequest> {
    return this.attendanceService.approveAttendance(input);
  }
}
