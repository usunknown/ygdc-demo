import type { DataProduct, Category, ApiResponse, PaginatedData, QueryParams } from '@/types'

export interface DataProductsApi {
  getList(params: QueryParams): Promise<ApiResponse<PaginatedData<DataProduct>>>
  getDetail(id: string): Promise<ApiResponse<DataProduct>>
  getCategories(): Promise<ApiResponse<Category[]>>
  search(keyword: string, params?: QueryParams): Promise<ApiResponse<PaginatedData<DataProduct>>>
}
