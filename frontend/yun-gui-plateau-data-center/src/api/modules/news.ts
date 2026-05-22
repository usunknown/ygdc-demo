import type { NewsItem, ApiResponse, PaginatedData, QueryParams } from '@/types'

export interface NewsApi {
  getList(params: QueryParams & { category?: string }): Promise<ApiResponse<PaginatedData<NewsItem>>>
  getDetail(id: string): Promise<ApiResponse<NewsItem>>
}
