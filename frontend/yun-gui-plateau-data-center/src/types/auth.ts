export interface User {
  id: string
  username: string
  email: string
  institution: string
  role: string
}

export interface LoginForm {
  username: string
  password: string
  remember?: boolean
}

export interface RegisterForm {
  username: string
  email: string
  password: string
  confirmPassword: string
  institution: string
}

export interface LoginResponse {
  token: string
  user: User
}
