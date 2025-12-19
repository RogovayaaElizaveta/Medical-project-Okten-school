import { Request, Response, NextFunction } from 'express';
import { DoctorService } from '../services/doctor.service';

import {
  CreateDoctorDto,
  GetDoctorsQueryDto,
} from '../modules/dto/doctor.dto';

import {
  DoctorResponse,
  DoctorsResponse,
} from '../modules/dto/doctor-response.dto';

const doctorService = new DoctorService();

export class DoctorController {
  /**
   * Create doctor (ADMIN)
   */
  create = async (
    req: Request<{}, {}, CreateDoctorDto>,
    res: Response<DoctorResponse>,
    next: NextFunction,
  ) => {
    try {
      const doctor = await doctorService.createDoctor({
        firstName: req.body.firstName.trim(),
        lastName: req.body.lastName.trim(),
        phone: req.body.phone.trim(),
        email: req.body.email.toLowerCase().trim(),
        clinicIds: req.body.clinicIds ?? [],
        serviceIds: req.body.serviceIds ?? [],
      });

      res.status(201).json(doctor);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get doctors with filters
   */
  getAll = async (
    req: Request<{}, {}, {}, GetDoctorsQueryDto>,
    res: Response<DoctorsResponse>,
    next: NextFunction,
  ) => {
    try {
      const doctors = await doctorService.getDoctors({
        search: req.query.search,
        clinicId: req.query.clinicId,
        serviceId: req.query.serviceId,
        sortBy: req.query.sort ?? 'firstName',
        order: req.query.order ?? 'asc',
      });

      res.json(doctors);
    } catch (error) {
      next(error);
    }
  };
}
