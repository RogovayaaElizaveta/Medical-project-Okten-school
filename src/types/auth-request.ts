import { Request } from 'express';
import { Role } from '../enum/role.enum';

export interface AuthUser {
  id: string;
  email: string;
  role: Role;
}

export interface AuthRequest extends Request {
  user?: AuthUser;
}
