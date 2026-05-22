export interface DataProduct {
  id: string
  title: string
  abstract: string
  category: string
  tags: string[]
  author: string
  doi: string
  publishDate: string
  fileSize: string
  fileFormat: string
  downloads: number
  spatialCoverage: string
  temporalCoverage: string
}

export interface Category {
  id: string
  name: string
  icon: string
  description: string
  count: number
}
