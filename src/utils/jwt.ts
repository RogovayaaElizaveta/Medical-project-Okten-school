import jwt, { SignOptions } from 'jsonwebtoken';
import { TokenType } from '../enum/token-type.enum';
import { Role } from '../enum/role.enum';
import { env } from '../config/env';

export interface JwtPayload {
  type: TokenType;
  userId?: string;
  email?: string;
  role?: Role;
  [key: string]: unknown;
}

function getSecret(type: TokenType): string {
  switch (type) {
    case TokenType.ACCESS:
      return env.JWT_ACCESS_SECRET;
    case TokenType.REFRESH:
      return env.JWT_REFRESH_SECRET;
    case TokenType.PASSWORD_RESET:
      return env.JWT_RESET_SECRET;
    default:
      throw new Error('Invalid token type');
  }
}

export function generateToken<T extends Omit<JwtPayload, 'type'>>(
  payload: T,
  type: TokenType,
  expiresIn: string
): string {
  const options: SignOptions = {
    expiresIn: expiresIn as SignOptions['expiresIn'],
  };

  return jwt.sign(
    { ...payload, type },
    getSecret(type),
    options
  );
}

export function verifyToken(token: string): JwtPayload {
  const decoded = jwt.decode(token) as JwtPayload | null;

  if (!decoded || !decoded.type) {
    throw new Error('Invalid token');
  }

  return jwt.verify(
    token,
    getSecret(decoded.type)
  ) as JwtPayload;
}
