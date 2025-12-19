import bcrypt from 'bcrypt';
import { prisma } from '../utils/prisma';
import { ApiError } from '../utils/api-error';
import { TokenType } from '../enum/token-type.enum';
import { generateToken, verifyToken } from '../utils/jwt';
import { sendMail } from '../utils/mailer';
import { env } from '../config/env';

export class AuthService {
  async register(email: string, password: string) {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) {
      throw ApiError.badRequest('User already exists');
    }

    const hash = await bcrypt.hash(password, 10);

    return prisma.user.create({
      data: { email, password: hash },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
  }

  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw ApiError.badRequest('Invalid credentials');
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw ApiError.badRequest('Invalid credentials');
    }

    const accessToken = generateToken(
      { userId: user.id, email: user.email, role: user.role },
      TokenType.ACCESS,
      env.ACCESS_TOKEN_EXPIRES_IN
    );

    const refreshToken = generateToken(
      { userId: user.id },
      TokenType.REFRESH,
      env.REFRESH_TOKEN_EXPIRES_IN
    );

    await prisma.token.create({
      data: {
        token: refreshToken,
        type: TokenType.REFRESH,
        userId: user.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    return { accessToken, refreshToken };
  }

  async refresh(refreshToken: string) {
    const stored = await prisma.token.findUnique({
      where: { token: refreshToken },
    });

    if (!stored || stored.expiresAt < new Date()) {
      throw ApiError.unauthorized();
    }

    const payload = verifyToken(refreshToken);
    if (payload.type !== TokenType.REFRESH) {
      throw ApiError.unauthorized();
    }

    const user = await prisma.user.findUnique({
      where: { id: stored.userId },
    });

    if (!user) {
      throw ApiError.unauthorized();
    }

    const accessToken = generateToken(
      { userId: user.id, email: user.email, role: user.role },
      TokenType.ACCESS,
      env.ACCESS_TOKEN_EXPIRES_IN
    );

    return { accessToken };
  }

  async logout(refreshToken: string) {
    await prisma.token.deleteMany({
      where: { token: refreshToken },
    });
  }

  async requestPasswordReset(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return;

    const token = generateToken(
      { userId: user.id },
      TokenType.PASSWORD_RESET,
      env.RESET_TOKEN_EXPIRES_IN
    );

    await prisma.token.create({
      data: {
        token,
        type: TokenType.PASSWORD_RESET,
        userId: user.id,
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      },
    });

    await sendMail(
      email,
      'Password reset',
      `Reset link: http://localhost:3000/reset-password?token=${token}`
    );
  }

  async resetPassword(token: string, newPassword: string) {
    const record = await prisma.token.findUnique({ where: { token } });

    if (!record || record.expiresAt < new Date()) {
      throw ApiError.badRequest('Invalid or expired token');
    }

    const hash = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id: record.userId },
      data: { password: hash },
    });

    await prisma.token.delete({
      where: { token },
    });
  }
}
