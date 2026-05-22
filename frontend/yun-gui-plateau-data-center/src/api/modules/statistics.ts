import type { ApiResponse } from '@/types'

export interface StatisticsData {
  datasets: number
  downloads: string
  users: number
  partners: number
}

export interface StatisticsApi {
  getOverview(): Promise<ApiResponse<StatisticsData>>
}
