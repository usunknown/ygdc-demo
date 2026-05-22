import type { LoginForm, RegisterForm, LoginResponse, ApiResponse } from '@/types'

export interface AuthApi {
  login(data: LoginForm): Promise<ApiResponse<LoginResponse>>
  register(data: RegisterForm): Promise<ApiResponse<null>>
}
