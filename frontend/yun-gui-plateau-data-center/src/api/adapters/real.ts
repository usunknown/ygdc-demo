import client from '@/api/client'
import type { DataProductsApi } from '@/api/modules/dataProducts'
import type { NewsApi } from '@/api/modules/news'
import type { AuthApi } from '@/api/modules/auth'
import type { SubmissionApi } from '@/api/modules/submission'
import type { StatisticsApi } from '@/api/modules/statistics'

const realDataProductsApi: DataProductsApi = {
  async getList(params) {
    const { data } = await client.get('/data-products', { params })
    return data
  },
  async getDetail(id) {
    const { data } = await client.get(`/data-products/detail/${id}`)
    return data
  },
  async getCategories() {
    const { data } = await client.get('/categories')
    return data
  },
  async search(keyword, params) {
    const { data } = await client.get('/data-products/search', { params: { keyword, ...params } })
    return data
  },
}

const realNewsApi: NewsApi = {
  async getList(params) {
    const { data } = await client.get('/news', { params })
    return data
  },
  async getDetail(id) {
    const { data } = await client.get(`/news/detail/${id}`)
    return data
  },
}

const realAuthApi: AuthApi = {
  async login(loginData) {
    const { data } = await client.post('/auth/login', loginData)
    return data
  },
  async register(registerData) {
    const { data } = await client.post('/auth/register', registerData)
    return data
  },
}

const realSubmissionApi: SubmissionApi = {
  async submit(submissionData) {
    const formData = new FormData()
    Object.entries(submissionData).forEach(([key, value]) => {
      if (key === 'files') {
        ;(value as File[]).forEach((f) => formData.append('files', f))
      } else {
        formData.append(key, String(value))
      }
    })
    const { data } = await client.post('/submissions', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },
}

const realStatisticsApi: StatisticsApi = {
  async getOverview() {
    const { data } = await client.get('/statistics/overview')
    return data
  },
}

const realAdminApi = {
  dataProducts: {
    async create(d: Record<string, unknown>) { const { data } = await client.post('/admin/data-products', d); return data },
    async update(id: number | string, d: Record<string, unknown>) { const { data } = await client.put(`/admin/data-products/${id}`, d); return data },
    async remove(id: number | string) { const { data } = await client.delete(`/admin/data-products/${id}`); return data },
  },
  news: {
    async create(d: Record<string, unknown>) { const { data } = await client.post('/admin/news', d); return data },
    async update(id: number | string, d: Record<string, unknown>) { const { data } = await client.put(`/admin/news/${id}`, d); return data },
    async remove(id: number | string) { const { data } = await client.delete(`/admin/news/${id}`); return data },
  },
  categories: {
    async create(d: Record<string, unknown>) { const { data } = await client.post('/admin/categories', d); return data },
    async update(id: number | string, d: Record<string, unknown>) { const { data } = await client.put(`/admin/categories/${id}`, d); return data },
    async remove(id: number | string) { const { data } = await client.delete(`/admin/categories/${id}`); return data },
  },
  users: {
    async list() { const { data } = await client.get('/admin/users'); return data },
    async update(id: number | string, d: Record<string, unknown>) { const { data } = await client.put(`/admin/users/${id}`, d); return data },
  },
  submissions: {
    async list(status?: string) { const { data } = await client.get('/admin/submissions', { params: status ? { status } : {} }); return data },
    async updateStatus(id: number | string, status: string) { const { data } = await client.put(`/admin/submissions/${id}/status`, { status }); return data },
  },
}

export const realAdapter = {
  dataProducts: realDataProductsApi,
  news: realNewsApi,
  auth: realAuthApi,
  submission: realSubmissionApi,
  statistics: realStatisticsApi,
  admin: realAdminApi,
}
