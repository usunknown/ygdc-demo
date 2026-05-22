import { Drawer, Typography, Tag, Divider } from 'antd'
import { CalendarOutlined, UserOutlined } from '@ant-design/icons'
import type { NewsItem } from '@/types'

interface Props {
  open: boolean
  news: NewsItem | null
  onClose: () => void
}

const categoryColors: Record<string, string> = {
  news: 'blue',
  academic: 'green',
  notice: 'orange',
}

const categoryLabels: Record<string, string> = {
  news: '新闻动态',
  academic: '学术活动',
  notice: '通知公告',
}

export default function NewsDetailDrawer({ open, news, onClose }: Props) {
  if (!news) return null

  return (
    <Drawer
      title="新闻详情"
      open={open}
      onClose={onClose}
      width={640}
    >
      <Typography.Title level={4}>{news.title}</Typography.Title>

      <div style={{ display: 'flex', gap: 16, marginBottom: 16, fontSize: 13, color: '#999' }}>
        <Tag color={categoryColors[news.category]}>{categoryLabels[news.category]}</Tag>
        <span><CalendarOutlined style={{ marginRight: 4 }} />{news.publishDate}</span>
        <span><UserOutlined style={{ marginRight: 4 }} />{news.source}</span>
      </div>

      <Divider />

      <Typography.Paragraph style={{ lineHeight: 2, fontSize: 15, color: '#333', whiteSpace: 'pre-wrap' }}>
        {news.content}
      </Typography.Paragraph>
    </Drawer>
  )
}
