export interface AdminApi {
  dataProducts: {
    create(data: Record<string, unknown>): Promise<{ code: number; data: unknown; message: string }>
    update(id: number | string, data: Record<string, unknown>): Promise<{ code: number; data: unknown; message: string }>
    remove(id: number | string): Promise<{ code: number; data: null; message: string }>
  }
  news: {
    create(data: Record<string, unknown>): Promise<{ code: number; data: unknown; message: string }>
    update(id: number | string, data: Record<string, unknown>): Promise<{ code: number; data: unknown; message: string }>
    remove(id: number | string): Promise<{ code: number; data: null; message: string }>
  }
  categories: {
    create(data: Record<string, unknown>): Promise<{ code: number; data: unknown; message: string }>
    update(id: number | string, data: Record<string, unknown>): Promise<{ code: number; data: unknown; message: string }>
    remove(id: number | string): Promise<{ code: number; data: null; message: string }>
  }
  users: {
    list(): Promise<{ code: number; data: unknown[]; message: string }>
    update(id: number | string, data: Record<string, unknown>): Promise<{ code: number; data: unknown; message: string }>
  }
  submissions: {
    list(status?: string): Promise<{ code: number; data: unknown[]; message: string }>
    updateStatus(id: number | string, status: string): Promise<{ code: number; data: unknown; message: string }>
  }
}
