import type { DataProductsApi } from '@/api/modules/dataProducts'
import type { NewsApi } from '@/api/modules/news'
import type { AuthApi } from '@/api/modules/auth'
import type { SubmissionApi } from '@/api/modules/submission'
import type { StatisticsApi } from '@/api/modules/statistics'
import { mockDataProducts, mockCategories, mockStatistics, mockNews } from '@/mock/data'
import type { DataProduct, NewsItem, Category } from '@/types'
import type { ApiResponse, PaginatedData, QueryParams } from '@/types/api'
import type { LoginResponse } from '@/types/auth'
import type { StatisticsData } from '@/api/modules/statistics'

function delay(min = 200, max = 600): Promise<void> {
  const ms = Math.floor(Math.random() * (max - min)) + min
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function paginate<T>(list: T[], page = 1, pageSize = 12): PaginatedData<T> {
  const start = (page - 1) * pageSize
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
    page,
    pageSize,
  }
}

function wrap<T>(data: T): ApiResponse<T> {
  return { code: 200, data, message: 'ok' }
}

const mockDataProductsApi: DataProductsApi = {
  async getList(params: QueryParams) {
    await delay()
    let result = [...mockDataProducts]
    if (params.keyword) {
      const kw = params.keyword.toLowerCase()
      result = result.filter(
        (d) =>
          d.title.toLowerCase().includes(kw) ||
          d.tags.some((t) => t.toLowerCase().includes(kw)) ||
          d.abstract.toLowerCase().includes(kw),
      )
    }
    if (params.category) {
      result = result.filter((d) => d.category === params.category)
    }
    if (params.sortBy === 'downloads') {
      result.sort((a, b) => b.downloads - a.downloads)
    } else {
      result.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    }
    return wrap(paginate(result, params.page, params.pageSize))
  },

  async getDetail(id: string) {
    await delay()
    const item = mockDataProducts.find((d) => d.id === id) as DataProduct
    return wrap(item)
  },

  async getCategories() {
    await delay(100, 300)
    return wrap(mockCategories as Category[])
  },

  async search(keyword: string, params?: QueryParams) {
    await delay()
    let result = mockDataProducts.filter(
      (d) =>
        d.title.toLowerCase().includes(keyword.toLowerCase()) ||
        d.tags.some((t) => t.toLowerCase().includes(keyword.toLowerCase())) ||
        d.abstract.toLowerCase().includes(keyword.toLowerCase()),
    )
    return wrap(paginate(result, params?.page, params?.pageSize))
  },
}

const mockNewsApi: NewsApi = {
  async getList(params: QueryParams & { category?: string }) {
    await delay()
    let result = [...mockNews]
    if (params.category && params.category !== 'all') {
      result = result.filter((n) => n.category === params.category)
    }
    if (params.keyword) {
      const kw = params.keyword.toLowerCase()
      result = result.filter((n) => n.title.toLowerCase().includes(kw))
    }
    result.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    return wrap(paginate(result, params.page, params.pageSize))
  },

  async getDetail(id: string) {
    await delay()
    const item = mockNews.find((n) => n.id === id) as NewsItem
    return wrap(item)
  },
}

const mockAuthApi: AuthApi = {
  async login(data) {
    await delay(500, 1000)
    if (data.username && data.password) {
      return wrap({
        token: 'mock_token_' + Date.now(),
        user: {
          id: '1',
          username: data.username,
          email: data.username + '@example.com',
          institution: '云南大学',
        },
      } as LoginResponse)
    }
    throw new Error('用户名或密码错误')
  },

  async register(data) {
    await delay(500, 1000)
    if (data.username && data.password && data.email) {
      return wrap(null)
    }
    throw new Error('注册信息不完整')
  },
}

const mockSubmissionApi: SubmissionApi = {
  async submit(_data) {
    await delay(800, 1500)
    return wrap(null)
  },
}

const mockStatisticsApi: StatisticsApi = {
  async getOverview() {
    await delay(100, 300)
    return wrap(mockStatistics as StatisticsData)
  },
}

const mockAdminApi = {
  dataProducts: {
    async create(d: Record<string, unknown>) { await delay(); return wrap(d) },
    async update(_id: number | string, d: Record<string, unknown>) { await delay(); return wrap(d) },
    async remove(_id: number | string) { await delay(); return wrap(null) },
  },
  news: {
    async create(d: Record<string, unknown>) { await delay(); return wrap(d) },
    async update(_id: number | string, d: Record<string, unknown>) { await delay(); return wrap(d) },
    async remove(_id: number | string) { await delay(); return wrap(null) },
  },
  categories: {
    async create(d: Record<string, unknown>) { await delay(); return wrap(d) },
    async update(_id: number | string, d: Record<string, unknown>) { await delay(); return wrap(d) },
    async remove(_id: number | string) { await delay(); return wrap(null) },
  },
  users: {
    async list() { await delay(); return wrap([{ id: '1', username: 'admin', email: 'a@b.com', institution: 'YGDC', role: 'ADMIN', enabled: true }]) },
    async update(_id: number | string, d: Record<string, unknown>) { await delay(); return wrap(d) },
  },
  submissions: {
    async list(_status?: string) { await delay(); return wrap([]) },
    async updateStatus(_id: number | string, status: string) { await delay(); return wrap({ status }) },
  },
}

export const mockAdapter = {
  dataProducts: mockDataProductsApi,
  news: mockNewsApi,
  auth: mockAuthApi,
  submission: mockSubmissionApi,
  statistics: mockStatisticsApi,
  admin: mockAdminApi,
}
