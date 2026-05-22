export interface NewsItem {
  id: string
  title: string
  summary: string
  content: string
  category: 'news' | 'academic' | 'notice'
  publishDate: string
  source: string
  coverImage?: string
}
