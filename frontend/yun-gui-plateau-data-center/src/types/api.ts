export interface ApiResponse<T> {
  code: number
  data: T
  message: string
}

export interface PaginatedData<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

export interface QueryParams {
  page?: number
  pageSize?: number
  keyword?: string
  category?: string
  sortBy?: string
}
