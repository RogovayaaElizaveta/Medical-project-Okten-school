export interface RegisterDto {
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RefreshDto {
  refreshToken: string;
}

export interface RequestResetDto {
  email: string;
}

export interface ResetPasswordDto {
  token: string;
  newPassword: string;
}
