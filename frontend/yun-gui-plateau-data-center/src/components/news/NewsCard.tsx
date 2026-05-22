import { CalendarOutlined, UserOutlined } from '@ant-design/icons'
import type { NewsItem } from '@/types'

interface Props {
  news: NewsItem
  onClick: () => void
}

export default function NewsCard({ news, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      style={{
        background: '#fff',
        borderRadius: 8,
        padding: '20px 24px',
        cursor: 'pointer',
        border: '1px solid #f0f0f0',
        transition: 'box-shadow 0.2s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
    >
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#333', lineHeight: 1.5 }}>
        {news.title}
      </h3>
      <p style={{ fontSize: 14, color: '#666', marginBottom: 12, lineHeight: 1.6 }}>
        {news.summary}
      </p>
      <div style={{ fontSize: 12, color: '#999', display: 'flex', gap: 16 }}>
        <span><CalendarOutlined style={{ marginRight: 4 }} />{news.publishDate}</span>
        <span><UserOutlined style={{ marginRight: 4 }} />{news.source}</span>
      </div>
    </div>
  )
}
