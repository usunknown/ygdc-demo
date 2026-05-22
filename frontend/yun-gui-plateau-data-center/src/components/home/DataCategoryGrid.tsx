import { useEffect, useState } from 'react'
import { Row, Col, Card } from 'antd'
import * as Icons from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { api } from '@/api'
import { useTranslation } from 'react-i18next'
import type { Category } from '@/types'

const iconMap: Record<string, React.ReactNode> = {
  CloudOutlined: <Icons.CloudOutlined style={{ fontSize: 36 }} />,
  ThunderboltOutlined: <Icons.ThunderboltOutlined style={{ fontSize: 36 }} />,
  EnvironmentOutlined: <Icons.EnvironmentOutlined style={{ fontSize: 36 }} />,
  GlobalOutlined: <Icons.GlobalOutlined style={{ fontSize: 36 }} />,
  CameraOutlined: <Icons.CameraOutlined style={{ fontSize: 36 }} />,
  HistoryOutlined: <Icons.HistoryOutlined style={{ fontSize: 36 }} />,
}

export default function DataCategoryGrid() {
  const { t } = useTranslation()
  const [categories, setCategories] = useState<Category[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    api.dataProducts.getCategories().then((res) => setCategories(res.data))
  }, [])

  return (
    <div style={{ padding: '64px 24px', maxWidth: 1200, margin: '0 auto' }}>
      <h2 className="section-title">{t('home.categories')}</h2>
      <Row gutter={[24, 24]}>
        {categories.map((cat) => (
          <Col key={cat.id} xs={24} sm={12} md={8}>
            <Card
              hoverable
              onClick={() => navigate(`/data-products?category=${encodeURIComponent(cat.name)}`)}
              style={{ height: '100%', borderRadius: 8 }}
            >
              <div style={{ textAlign: 'center', marginBottom: 16, color: '#1a5f8a' }}>
                {iconMap[cat.icon] || <Icons.DatabaseOutlined style={{ fontSize: 36 }} />}
              </div>
              <Card.Meta
                title={cat.name}
                description={
                  <>
                    <div style={{ marginBottom: 8, color: '#666' }}>{cat.description}</div>
                    <span style={{ color: '#1a5f8a', fontWeight: 500 }}>{cat.count} 个数据集</span>
                  </>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}
