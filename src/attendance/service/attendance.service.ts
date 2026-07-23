import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Worker } from '../entities/worker.entity';
import { Manager } from '../entities/manager.entity';
import { Location } from '../entities/location.entity';
import { Job } from '../entities/job.entity';
import { AttendanceRequest, AttendanceStatus } from '../entities/attendance-request.entity';
import { CreateWorkerInput } from '../dto/create-worker.input';
import { CreateManagerInput } from '../dto/create-manager.input';
import { CreateLocationInput } from '../dto/create-location.input';
import { CreateJobInput } from '../dto/create-job.input';
import { CreateAttendanceRequestInput } from '../dto/create-attendance-request.input';
import { ApproveAttendanceInput } from '../dto/approve-attendance.input';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Worker) private readonly workerRepository: Repository<Worker>,
    @InjectRepository(Manager) private readonly managerRepository: Repository<Manager>,
    @InjectRepository(Location) private readonly locationRepository: Repository<Location>,
    @InjectRepository(Job) private readonly jobRepository: Repository<Job>,
    @InjectRepository(AttendanceRequest) private readonly attendanceRequestRepository: Repository<AttendanceRequest>,
  ) {}

  async getWorkers(): Promise<Worker[]> {
    return this.workerRepository.find({ relations: ['jobs', 'jobs.location'] });
  }

  async getManagers(): Promise<Manager[]> {
    return this.managerRepository.find({ relations: ['locations'] });
  }

  async getLocations(): Promise<Location[]> {
    return this.locationRepository.find({ relations: ['manager', 'jobs'] });
  }

  async getJobs(): Promise<Job[]> {
    return this.jobRepository.find({ relations: ['location', 'workers'] });
  }

  async getAttendanceRequests(): Promise<AttendanceRequest[]> {
    return this.attendanceRequestRepository.find({ relations: ['worker', 'job', 'job.location'] });
  }

  async getAttendanceStatusByWorker(workerId: string): Promise<AttendanceRequest[]> {
    const worker = await this.workerRepository.findOne({ where: { worker_id: workerId } });
    if (!worker) throw new NotFoundException('Worker not found');

    return this.attendanceRequestRepository.find({
      where: { worker: { worker_id: workerId } },
      relations: ['job', 'job.location'],
    });
  }

  async createWorker(input: CreateWorkerInput): Promise<Worker> {
    const worker = this.workerRepository.create({ worker_name: input.worker_name });
    return this.workerRepository.save(worker);
  }

  async createManager(input: CreateManagerInput): Promise<Manager> {
    const manager = this.managerRepository.create({ manager_name: input.manager_name });
    return this.managerRepository.save(manager);
  }

  async createLocation(input: CreateLocationInput): Promise<Location> {
    const manager = await this.managerRepository.findOne({ where: { manager_id: input.manager_id } });
    if (!manager) throw new NotFoundException('Manager not found');

    const location = this.locationRepository.create({
      location_name: input.location_name,
      location_address: input.location_address,
      manager,
    });

    return this.locationRepository.save(location);
  }

  async createJob(input: CreateJobInput): Promise<Job> {
    const location = await this.locationRepository.findOne({ where: { location_id: input.location_id } });
    if (!location) throw new NotFoundException('Location not found');

    const job = this.jobRepository.create({
      job_location_id: input.job_location_id,
      location,
    });

    return this.jobRepository.save(job);
  }

  async createAttendanceRequest(input: CreateAttendanceRequestInput): Promise<AttendanceRequest> {
    const worker = await this.workerRepository.findOne({ where: { worker_id: input.worker_id } });
    if (!worker) throw new NotFoundException('Worker not found');

    const job = await this.jobRepository.findOne({ where: { job_id: input.job_id }, relations: ['location'] });
    if (!job) throw new NotFoundException('Job not found');

    const exists = await this.attendanceRequestRepository.findOne({
      where: { worker: { worker_id: input.worker_id }, job: { job_id: input.job_id }, date: input.date },
    });
    if (exists) throw new BadRequestException('Attendance request already exists for this worker, job, and date');

    const request = this.attendanceRequestRepository.create({
      worker,
      job,
      date: input.date,
      status: input.status ?? AttendanceStatus.OFF,
    });

    return this.attendanceRequestRepository.save(request);
  }

  async approveAttendance(input: ApproveAttendanceInput): Promise<AttendanceRequest> {
    const manager = await this.managerRepository.findOne({ where: { manager_id: input.manager_id } });
    if (!manager) throw new NotFoundException('Manager not found');

    const request = await this.attendanceRequestRepository.findOne({
      where: { request_id: input.request_id },
      relations: ['job', 'job.location', 'job.location.manager'],
    });
    if (!request) throw new NotFoundException('Attendance request not found');

    if (request.job.location.manager.manager_id !== manager.manager_id) {
      throw new ForbiddenException('Manager cannot approve attendance for a location they do not manage');
    }

    request.status = AttendanceStatus.PRESENT;
    return this.attendanceRequestRepository.save(request);
  }
}
