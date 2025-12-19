import { Request, Response, NextFunction } from 'express';
import { ClinicService } from '../services/clinic.service';
import {
  CreateClinicDto,
  GetClinicsQueryDto,
} from '../modules/dto/clinic.dto';
import {
  ClinicResponse,
  ClinicsResponse,
  ClinicCreateResponse,
} from '../modules/dto/clinic-response.dto';

const clinicService = new ClinicService();

export class ClinicController {
  create = async (
    req: Request<{}, {}, CreateClinicDto>,
    res: Response<ClinicCreateResponse>,
    next: NextFunction,
  ) => {
    try {
      const clinic = await clinicService.createClinic(req.body.name.trim());

      res.status(201).json({
        id: clinic.id,
        name: clinic.name,
      });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (
    req: Request<{}, {}, {}, GetClinicsQueryDto>,
    res: Response<ClinicsResponse>,
    next: NextFunction,
  ) => {
    try {
      const clinics = await clinicService.getClinics({
        search: req.query.search,
        doctorId: req.query.doctorId,
        serviceId: req.query.serviceId,
        sortBy: req.query.sort ?? 'name',
        order: req.query.order ?? 'asc',
      });

      res.json(clinics);
    } catch (error) {
      next(error);
    }
  };
}

