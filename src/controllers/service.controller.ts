import { Request, Response, NextFunction } from 'express';
import { MedicalServiceService } from '../services/service.service';

import {
  CreateServiceDto,
  GetServicesQueryDto,
} from '../modules/dto/service.dto';

import {
  ServiceResponse,
  ServicesResponse,
} from '../modules/dto/service-response.dto';

const medicalServiceService = new MedicalServiceService();

export class MedicalServiceController {
  /**
   * Create medical service (ADMIN)
   */
  create = async (
    req: Request<{}, {}, CreateServiceDto>,
    res: Response<ServiceResponse>,
    next: NextFunction,
  ) => {
    try {
      const service = await medicalServiceService.createService(
        req.body.name.trim()
      );

      const response: ServiceResponse = {
        id: service.id,
        name: service.name,
      };

      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get services
   * search – part of name
   * order  – asc | desc
   */
  getAll = async (
    req: Request<{}, {}, {}, GetServicesQueryDto>,
    res: Response<ServicesResponse>,
    next: NextFunction,
  ) => {
    try {
      const services = await medicalServiceService.getServices({
        search: req.query.search,
        sortBy: req.query.sort ?? 'name',
        order: req.query.order ?? 'asc',
      });

      const response: ServicesResponse = services.map((s) => ({
        id: s.id,
        name: s.name,
      }));

      res.json(response);
    } catch (error) {
      next(error);
    }
  };
}
