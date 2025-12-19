import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';

import {
  RegisterDto,
  LoginDto,
  RefreshDto,
  RequestResetDto,
  ResetPasswordDto,
} from '../modules/dto/auth.dto';

import {
  AuthTokensResponse,
  AccessTokenResponse,
  MessageResponse,
} from '../modules/dto/auth-response.dto';

const service = new AuthService();

export class AuthController {
  register = async (
    req: Request<{}, {}, RegisterDto>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const user = await service.register(req.body.email, req.body.password);
      res.status(201).json(user);
    } catch (e) {
      next(e);
    }
  };

  login = async (
    req: Request<{}, {}, LoginDto>,
    res: Response<AuthTokensResponse>,
    next: NextFunction,
  ) => {
    try {
      const tokens = await service.login(req.body.email, req.body.password);
      res.json(tokens);
    } catch (e) {
      next(e);
    }
  };

  refresh = async (
    req: Request<{}, {}, RefreshDto>,
    res: Response<AccessTokenResponse>,
    next: NextFunction,
  ) => {
    try {
      const token = await service.refresh(req.body.refreshToken);
      res.json(token);
    } catch (e) {
      next(e);
    }
  };

  logout = async (
    req: Request<{}, {}, RefreshDto>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      await service.logout(req.body.refreshToken);
      res.status(204).send();
    } catch (e) {
      next(e);
    }
  };

  requestReset = async (
    req: Request<{}, {}, RequestResetDto>,
    res: Response<MessageResponse>,
    next: NextFunction,
  ) => {
    try {
      await service.requestPasswordReset(req.body.email);
      res.json({ message: 'If email exists, reset link sent' });
    } catch (e) {
      next(e);
    }
  };

  resetPassword = async (
    req: Request<{}, {}, ResetPasswordDto>,
    res: Response<MessageResponse>,
    next: NextFunction,
  ) => {
    try {
      await service.resetPassword(req.body.token, req.body.newPassword);
      res.json({ message: 'Password updated' });
    } catch (e) {
      next(e);
    }
  };
}

