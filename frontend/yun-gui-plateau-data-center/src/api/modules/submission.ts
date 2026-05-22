import type { ApiResponse } from '@/types'

export interface SubmissionForm {
  title: string
  category: string
  abstract: string
  keywords: string[]
  spatialCoverage: string
  temporalStart: string
  temporalEnd: string
  contactName: string
  contactEmail: string
  files: File[]
}

export interface SubmissionApi {
  submit(data: SubmissionForm): Promise<ApiResponse<null>>
}
