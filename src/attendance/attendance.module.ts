import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttendanceResolver } from './resolver/attendance.resolver';
import { AttendanceService } from './service/attendance.service';
import { Worker } from './entities/worker.entity';
import { Manager } from './entities/manager.entity';
import { Location } from './entities/location.entity';
import { Job } from './entities/job.entity';
import { AttendanceRequest } from './entities/attendance-request.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Worker, Manager, Location, Job, AttendanceRequest]),
  ],
  providers: [AttendanceService, AttendanceResolver],
  exports: [AttendanceService],
})
export class AttendanceModule {}
