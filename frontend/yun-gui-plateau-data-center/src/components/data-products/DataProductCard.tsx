import { Card, Tag, Space, Tooltip } from 'antd'
import { CloudDownloadOutlined, CalendarOutlined, FileOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import { formatNumber } from '@/utils'
import type { DataProduct } from '@/types'

interface Props {
  product: DataProduct
  onClick: () => void
}

export default function DataProductCard({ product, onClick }: Props) {
  const { t } = useTranslation()

  return (
    <Card
      hoverable
      onClick={onClick}
      style={{ height: '100%', borderRadius: 8 }}
      cover={
        <div
          style={{
            height: 140,
            background: `linear-gradient(135deg, ${getCategoryColor(product.category)})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FileOutlined style={{ fontSize: 48, color: 'rgba(255,255,255,0.6)' }} />
        </div>
      }
    >
      <Card.Meta
        title={
          <Tooltip title={product.title}>
            <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4, maxHeight: 42, overflow: 'hidden' }}>
              {product.title}
            </div>
          </Tooltip>
        }
        description={
          <div>
            <div style={{ marginBottom: 8, color: '#666', lineHeight: 1.5, maxHeight: 44, overflow: 'hidden' }}>
              {product.abstract}
            </div>
            <Space size={[4, 4]} wrap style={{ marginBottom: 8 }}>
              {getTags(product.tags).slice(0, 3).map((tag) => (
                <Tag key={tag} color="blue" style={{ fontSize: 11 }}>{tag}</Tag>
              ))}
            </Space>
            <div style={{ fontSize: 12, color: '#999', display: 'flex', justifyContent: 'space-between' }}>
              <span><CalendarOutlined style={{ marginRight: 4 }} />{product.publishDate}</span>
              <span><CloudDownloadOutlined style={{ marginRight: 4 }} />{formatNumber(product.downloads)}</span>
            </div>
          </div>
        }
      />
    </Card>
  )
}

function getTags(tags: string | string[]): string[] {
  if (Array.isArray(tags)) return tags
  if (typeof tags === 'string') return tags.split(',').map((t) => t.trim()).filter(Boolean)
  return []
}

function getCategoryColor(category: string): string {
  const map: Record<string, string> = {
    '气象气候': '#1677ff, #69b1ff',
    '水文水资源': '#13c2c2, #5cdbd3',
    '生态环境': '#52c41a, #95de64',
    '地质地貌': '#fa8c16, #ffc069',
    '遥感观测': '#722ed1, #b37feb',
    '古气候与湖泊': '#eb2f96, #ff85c0',
  }
  return map[category] || '#667788, #aabbcc'
}
